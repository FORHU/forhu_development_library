---
title: Night out redesign M7a — Messages inbox
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M7a — Messages inbox

## Status and resume point

- **State:** done (PR merged into `staging`, issue closed)
- **Done so far:**
  - Issue [mobile#609](https://github.com/FORHU/fox-passport-republic-mobile/issues/609) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: inbox header (search, red compose), FoxChip filters with Requests count, requests row, PINNED and ALL CHATS sections, Requests note, three-line rows with 52 px avatars, no-results text; new message sheet on fox tokens (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `2ef6953` pushed; [PR mobile#615](https://github.com/FORHU/fox-passport-republic-mobile/pull/615) to `staging` (`Closes #609`); CI pass.
- **Next steps:** none. PR mobile#615 merged into `staging`; #609 closed; worktree removed, branch kept (Justieean, 2026-12-10).
- **Notes for review:** On All, incoming requests show only in the requests row. Chat screen colours unchanged (M7b).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m7a-inbox`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m7a-inbox`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#609` (https://github.com/FORHU/fox-passport-republic-mobile/issues/609), board status `Dev - Done`, closed (merged to staging).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Restyle the Messages inbox and the new message sheet as HANDOFF Phase 7.

## Affected repositories

- `fox-passport-republic-mobile`: `messages_page.dart`, `new_chat_sheet.dart`, l10n (`inbox*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Header, filter chips with Requests count, requests row, PINNED / ALL CHATS eyebrows, three-line rows, new message sheet, all states.
- **Out of scope:** The chat screen (M7b); create-group (the app has none).

## Acceptance criteria

See [mobile#609](https://github.com/FORHU/fox-passport-republic-mobile/issues/609).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M0a (#598), M0b (#600) and M1 (#601), all merged into `staging`.
