---
title: Night out redesign M6a — Bookings tab
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M6a — Bookings tab

## Status and resume point

- **State:** done (PR merged into `staging`, issue closed)
- **Done so far:**
  - Issue [mobile#608](https://github.com/FORHU/fox-passport-republic-mobile/issues/608) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: Upcoming | Requests | History tabs, Next up card, Later rows, history by month; new citizen `BookingDetailPage` with five numbered sections; cancel sheet restyle; shared `_Pill` label ellipsizes (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `a3fd3cc` pushed; [PR mobile#614](https://github.com/FORHU/fox-passport-republic-mobile/pull/614) to `staging` (`Closes #608`); CI pass.
- **Next steps:** none. PR mobile#614 merged into `staging`; #608 closed; worktree removed, branch kept (Justieean, 2026-12-10).
- **Notes for review:** Requests tab kept (board shows only Upcoming | History). Directions still opens the external map until M6b. Cancel button lost its in-button spinner; both buttons disabled while cancelling.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m6a-bookings`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m6a-bookings`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#608` (https://github.com/FORHU/fox-passport-republic-mobile/issues/608), board status `Dev - Done`, closed (merged to staging).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Restyle the Bookings tab, one booking and the cancel sheet as HANDOFF Phase 6.

## Affected repositories

- `fox-passport-republic-mobile`: `tickets_page.dart`, `booked_event_page.dart`, the cancel sheet, l10n (`bookings*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Upcoming | History tabs, Next up hero, Later rows, history by month, five numbered booking sections, cancel sheet.
- **Out of scope:** In-app directions (M6b, M6c); no ride-hailing.

## Acceptance criteria

See [mobile#608](https://github.com/FORHU/fox-passport-republic-mobile/issues/608).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M0a (#598), M0b (#600) and M1 (#601), all merged into `staging`.
