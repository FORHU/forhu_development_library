---
title: Night out redesign M3b — Comments and share
status: active
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M3b — Comments and share

## Status and resume point

- **State:** in progress. Built and verified once, but Justieean closed [PR mobile#623](https://github.com/FORHU/fox-passport-republic-mobile/pull/623) unmerged on 2026-12-10 to pause the work; to continue on 2026-12-11.
- **Done so far:**
  - Issue [mobile#619](https://github.com/FORHU/fox-passport-republic-mobile/issues/619) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: TikTok-style comments sheet (Creator chip, collapsed replies, likes, long-press menu with send/copy/edit/delete) and the sectioned share sheet (send in Messages, repost with Undo, save, plan one like this, copy link, text, email) (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `4ea6bd2` pushed; [PR mobile#623](https://github.com/FORHU/fox-passport-republic-mobile/pull/623) to `staging` (`Closes #619`); CI pending at time of writing.
- **Next steps:**
  1. Re-run the full checks in the worktree (`flutter gen-l10n`, `dart format --set-exit-if-changed .`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`), then commit the merge.
  2. Ask Justieean whether to reopen PR mobile#623 (`gh pr reopen 623`) or keep working first; then push the branch.
  3. When reopened and verified, move #619 to `Dev - Done`. After a human merge into `staging`, close #619 and remove the worktree (keep the branch).
- **Notes for review:** No comment pin or report (no API), no Liked-by-creator data, no More apps (no share_plus), no reposted-state icon (no isRepostedByMe). Repost is instant with an empty caption.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m3b-comments-share`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m3b-comments-share`; working tree: merge of `origin/staging` in progress and NOT committed: conflict in `post_actions.dart` resolved (kept staging's Foxer-only repost rule, api#644, with the new share sheet); post-merge checks were stopped before finishing.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#619` (https://github.com/FORHU/fox-passport-republic-mobile/issues/619), board status `In progress` (moved back 2026-12-10 after the PR was closed).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Restyle comments into the TikTok model and rebuild the share sheet as HANDOFF Phase 3.

## Affected repositories

- `fox-passport-republic-mobile`: `comments_sheet.dart`, `share_sheets.dart`, l10n (`comments*`, `share*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Comment rows, replies, optimistic likes, long-press menu, share sheet sections, send to chats, repost toast with Undo.
- **Out of scope:** Comment pins (no API: hidden, listed as a gap).

## Acceptance criteria

See [mobile#619](https://github.com/FORHU/fox-passport-republic-mobile/issues/619).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M0b (#600), merged into `staging`.
