---
title: Night out redesign M7b — Chat
status: active
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M7b — Chat

## Status and resume point

- **State:** in progress. Built and verified once, but Justieean closed [PR mobile#626](https://github.com/FORHU/fox-passport-republic-mobile/pull/626) unmerged on 2026-12-10 to pause the work; to continue on 2026-12-11.
- **Done so far:**
  - Issue [mobile#621](https://github.com/FORHU/fox-passport-republic-mobile/issues/621) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: Chat restyle split into widgets/chat/ (top bar, booking InkCard, bubbles, quotes, reactions, photo grid, shared-post card, typing bubble, hold overlay with ReactionPicker + menu, reply/edit and photo strips, popover menu, request intro and bar); staging's voice chat (#616) ported (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `174931f` pushed; [PR mobile#626](https://github.com/FORHU/fox-passport-republic-mobile/pull/626) to `staging` (`Closes #621`); CI pending at time of writing.
- **Next steps:**
  1. `git merge origin/staging` in the worktree if staging moved, and re-run the full checks.
  2. Ask Justieean whether to reopen PR mobile#626 (`gh pr reopen 626`) or keep working first; then push the branch.
  3. When reopened and verified, move #621 to `Dev - Done`. After a human merge into `staging`, close #621 and remove the worktree (keep the branch).
- **Notes for review:** No follower line on request intro (no data); no blur on hold; photo add tile not dashed.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m7b-chat`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m7b-chat`; working tree: clean; branch pushed at `174931f` (includes the merge of `origin/staging` with #616's voice chat ported into `widgets/chat/`).
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#621` (https://github.com/FORHU/fox-passport-republic-mobile/issues/621), board status `In progress` (moved back 2026-12-10 after the PR was closed).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Restyle the chat screen as HANDOFF Phase 7 and split `messages_chat_page.dart` into widgets.

## Affected repositories

- `fox-passport-republic-mobile`: `messages_chat_page.dart` and new widgets in `features/messages/presentation/widgets`, l10n (`chat*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Top bar, booking banner, bubbles, hold-message mode, reply/photo strips, ⋯ popover, message request bar.
- **Out of scope:** Inbox (done in M7a).

## Acceptance criteria

See [mobile#621](https://github.com/FORHU/fox-passport-republic-mobile/issues/621).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M0b (#600), merged into `staging`.
