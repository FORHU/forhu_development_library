---
title: Night out redesign M3b — Comments and share
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Night out redesign M3b — Comments and share

## Status and resume point

- **State:** done (PR mobile#623 merged into `staging` 2026-12-11; issue #619 closed; worktree removed, branch kept)
- **Done so far:**
  - Issue [mobile#619](https://github.com/FORHU/fox-passport-republic-mobile/issues/619) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: TikTok-style comments sheet and the sectioned share sheet; reopened 2026-12-11 after merging staging (api#644 Foxer-only repost kept; #617 voice-only rules ported; rmValdez's matching test fix merged in) (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `de3ec44` pushed; [PR mobile#623](https://github.com/FORHU/fox-passport-republic-mobile/pull/623) to `staging` (`Closes #619`); CI `build_and_test` passed.
- **Next steps:** none.
- **Notes for review:** No comment pin or report (no API), no Liked-by-creator data, no More apps (no share_plus), no reposted-state icon (no isRepostedByMe). Repost is instant with an empty caption.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m3b-comments-share`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m3b-comments-share`; working tree: merge of `origin/staging` in progress and NOT committed: conflict in `post_actions.dart` resolved (kept staging's Foxer-only repost rule, api#644, with the new share sheet); post-merge checks were stopped before finishing.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#619` (https://github.com/FORHU/fox-passport-republic-mobile/issues/619), board status `Dev - Done`; closed (merged to staging).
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
