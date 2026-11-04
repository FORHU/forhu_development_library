#!/usr/bin/env bash
# Merges developer workspace branches into staging, then staging into main,
# but only when every change is an add or edit inside workspace_knowledge/.
# Anything else, including deletions and conflicts, is left for a person.
set -euo pipefail

KNOWLEDGE_PREFIX="workspace_knowledge/"
problems=0

# True when <base>...<head> only adds or edits files in the knowledge folder.
is_knowledge_only() {
  local range="$1...$2"
  [ -n "$(git diff --no-renames --name-only "$range")" ] || return 1
  [ -z "$(git diff --no-renames --name-only --diff-filter=D "$range")" ] || return 1
  ! git diff --no-renames --name-only "$range" | grep -qv "^${KNOWLEDGE_PREFIX}"
}

# Merges <source> into <target> and pushes it. Fails cleanly on a conflict.
merge_and_push() {
  local source="$1" target="$2"
  git checkout -q -B "$target" "origin/$target"
  if ! git merge -q --no-ff --no-edit -m "Sync ${source#origin/} into $target" "$source"; then
    git merge --abort
    return 1
  fi
  git push -q origin "$target"
  git fetch -q origin "$target"
}

if [ -n "${SYNC_BRANCH:-}" ]; then
  branches="origin/$SYNC_BRANCH"
else
  branches="$(git for-each-ref --format='%(refname:short)' 'refs/remotes/origin/docs/*-workspace')"
fi

for branch in $branches; do
  if [ "$(git rev-list --count "origin/staging..$branch")" = "0" ]; then
    continue
  fi
  if ! is_knowledge_only origin/staging "$branch"; then
    echo "::notice::Skipped ${branch#origin/}: it needs a pull request"
    continue
  fi
  if merge_and_push "$branch" staging; then
    echo "Merged ${branch#origin/} into staging"
  else
    echo "::warning::${branch#origin/} conflicts with staging and needs a pull request"
    problems=1
  fi
done

if [ "$(git rev-list --count origin/main..origin/staging)" != "0" ]; then
  if ! is_knowledge_only origin/main origin/staging; then
    echo "::notice::Skipped main: staging has changes that need a manual delivery"
  elif merge_and_push origin/staging main; then
    echo "Merged staging into main"
  else
    echo "::warning::staging conflicts with main and needs a manual delivery"
    problems=1
  fi
fi

# A scheduled run retries every hour, so only a developer's push reports failure
if [ "$problems" = "1" ] && [ -n "${SYNC_BRANCH:-}" ]; then
  exit 1
fi
