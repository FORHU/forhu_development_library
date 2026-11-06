#!/usr/bin/env bash
# Copies FORHU's workspace_knowledge/forhu/ from origin/staging into
# rmValdez/development_library's staging branch.
#
# Guarantees:
# 1. Only files from FORHU's origin/staging (workspace_knowledge/forhu/) are copied.
# 2. Files deleted in FORHU are deleted from rmValdez/development_library's copy.
# 3. Files in rmValdez/development_library outside workspace_knowledge/forhu/ are never touched.
# 4. Any failure exits non-zero so the workflow fails visibly.
set -euo pipefail

CHILD_FOLDER="workspace_knowledge/forhu"
MAIN_REPO="${MAIN_LIBRARY_REPO:-git@github.com:rmValdez/development_library.git}"
MAIN_BRANCH="${MAIN_LIBRARY_BRANCH:-staging}"
SOURCE_REF="${SOURCE_STAGING_REF:-origin/staging}"

if [ -z "${MAIN_LIBRARY_DEPLOY_KEY:-}" ]; then
  echo "::error::MAIN_LIBRARY_DEPLOY_KEY is not set; cannot copy ${CHILD_FOLDER}/ to rmValdez/development_library"
  exit 1
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

KEY_FILE="$TMP_DIR/deploy_key"
printf '%s\n' "$MAIN_LIBRARY_DEPLOY_KEY" > "$KEY_FILE"
chmod 600 "$KEY_FILE"

export GIT_SSH_COMMAND="ssh -i \"$KEY_FILE\" -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new"

# 1. Extract workspace_knowledge/forhu/ from FORHU's staging branch
SOURCE_DIR="$TMP_DIR/source"
mkdir -p "$SOURCE_DIR"
git archive "$SOURCE_REF" "$CHILD_FOLDER" | tar -x -C "$SOURCE_DIR"

if [ ! -d "$SOURCE_DIR/$CHILD_FOLDER" ] || [ -z "$(ls -A "$SOURCE_DIR/$CHILD_FOLDER")" ]; then
  echo "::error::Refusing to sync empty or missing ${CHILD_FOLDER}/ from ${SOURCE_REF}"
  exit 1
fi

SOURCE_SHA="$(git rev-parse --short "$SOURCE_REF")"

# 2. Clone rmValdez/development_library (staging), sync only workspace_knowledge/forhu/, and push
for attempt in 1 2 3; do
  TARGET_DIR="$TMP_DIR/target-$attempt"
  git clone -q --branch "$MAIN_BRANCH" --single-branch --depth 1 "$MAIN_REPO" "$TARGET_DIR"

  rm -rf "$TARGET_DIR/$CHILD_FOLDER"
  mkdir -p "$(dirname "$TARGET_DIR/$CHILD_FOLDER")"
  cp -a "$SOURCE_DIR/$CHILD_FOLDER" "$TARGET_DIR/$CHILD_FOLDER"

  git -C "$TARGET_DIR" add -A -- "$CHILD_FOLDER"

  STAGED="$(git -C "$TARGET_DIR" diff --cached --name-only)"
  if [ -z "$STAGED" ]; then
    echo "${CHILD_FOLDER}/ in rmValdez/development_library (${MAIN_BRANCH}) is already up to date with FORHU staging (${SOURCE_SHA})."
    exit 0
  fi

  # Safety check: verify no file outside workspace_knowledge/forhu/ is staged
  if printf '%s\n' "$STAGED" | grep -qv "^${CHILD_FOLDER}/"; then
    echo "::error::Safety check failed: files outside ${CHILD_FOLDER}/ were staged"
    exit 1
  fi

  git -C "$TARGET_DIR" config user.name "github-actions[bot]"
  git -C "$TARGET_DIR" config user.email "41898282+github-actions[bot]@users.noreply.github.com"
  git -C "$TARGET_DIR" commit -q -m "docs(forhu): sync ${CHILD_FOLDER} from FORHU/forhu_development_library@${SOURCE_SHA}"

  if git -C "$TARGET_DIR" push -q origin "$MAIN_BRANCH"; then
    echo "Synced ${CHILD_FOLDER}/ from FORHU@${SOURCE_SHA} to rmValdez/development_library (${MAIN_BRANCH})."
    exit 0
  fi

  echo "::warning::Push attempt ${attempt} to rmValdez/development_library (${MAIN_BRANCH}) failed; retrying..."
  sleep 2
done

echo "::error::Failed to push ${CHILD_FOLDER}/ to rmValdez/development_library (${MAIN_BRANCH}) after 3 attempts"
exit 1
