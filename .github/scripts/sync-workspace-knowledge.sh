#!/usr/bin/env bash
# Merges developer workspace branches into staging, then staging into main,
# but only when every change is an add or edit inside workspace_knowledge/, or a
# library update acknowledgment (an add or edit in library_updates/applied_by/, or an
# edit to an existing library_updates/ document's applied_by list).
# Anything else, including deletions, moves and conflicts, is left for a person.
set -euo pipefail

KNOWLEDGE_PREFIX="workspace_knowledge/"
problems=0

# True when <base>...<head> only adds or edits knowledge files, or acknowledges
# library updates. Any other change (a deletion, a move, a new update document, a
# rule, skill or script) needs a pull request.
is_knowledge_only() {
  local range="$1...$2" changes status path
  changes="$(git diff --no-renames --name-status "$range")"
  [ -n "$changes" ] || return 1
  while IFS=$'\t' read -r status path; do
    case "$status:$path" in
      [AM]:"$KNOWLEDGE_PREFIX"*) ;;
      [AM]:library_updates/applied_by/*.md) ;;
      M:library_updates/*.md) ;;
      *) return 1 ;;
    esac
  done <<< "$changes"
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
    if [ -n "${SYNC_BRANCH:-}" ]; then
      # A developer's push fails visibly, so a report held back here is noticed
      echo "::error::${branch#origin/} was not synced: it has changes the sync does not take (files outside workspace_knowledge/ other than library update acknowledgments, deletions or moves). Open a pull request to staging (/commit-merge-library)."
      problems=1
    else
      echo "::notice::Skipped ${branch#origin/}: it needs a pull request"
    fi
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
