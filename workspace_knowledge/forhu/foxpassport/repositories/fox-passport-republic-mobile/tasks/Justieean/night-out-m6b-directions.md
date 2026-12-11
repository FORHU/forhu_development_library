---
title: Night out redesign M6b — In-app directions
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Night out redesign M6b — In-app directions

## Status and resume point

- **State:** done (PR mobile#624 merged into `staging` 2026-12-11; issue #620 closed; worktree removed, branch kept)
- **Done so far:**
  - Issue [mobile#620](https://github.com/FORHU/fox-passport-republic-mobile/issues/620) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: features/directions (Mapbox Directions repo + straight-line fake), route preview with Drive/Walk, ETA, Start that follows position and the Arrived sheet; reopened 2026-12-11 after a clean staging merge (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `0b656ee` pushed; [PR mobile#624](https://github.com/FORHU/fox-passport-republic-mobile/pull/624) to `staging` (`Closes #620`); CI `build_and_test` passed.
- **Next steps:** none.
- **Notes for review:** Mapbox token scope for Directions API unconfirmed; Commute hidden (no transit); entrance/parking and Message venue hidden (no data); turn-by-turn is M6c.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m6b-directions`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m6b-directions`; working tree: clean; branch pushed at `c29de8c`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#620` (https://github.com/FORHU/fox-passport-republic-mobile/issues/620), board status `Dev - Done`; closed (merged to staging).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Add in-app route preview and the Arrived sheet as HANDOFF Phase 6, using Mapbox Directions.

## Affected repositories

- `fox-passport-republic-mobile`: new `features/directions`, `ticket_card.dart` (Getting there), l10n (`directions*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** DirectionsRepository with Mapbox and fake implementations, route preview (Drive/Walk), Arrived sheet.
- **Out of scope:** Turn-by-turn (M6c); Commute (no transit in Mapbox).

## Acceptance criteria

See [mobile#620](https://github.com/FORHU/fox-passport-republic-mobile/issues/620).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M6a (#608), merged into `staging`.
