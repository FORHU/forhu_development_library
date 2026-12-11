---
title: Night out redesign M6C — Turn-by-turn navigation
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M6C — Turn-by-turn navigation

## Status and resume point

- **State:** done (PR #638 merged into `staging` 2026-12-11).
- **Done so far:**
  - Issue [mobile#636](https://github.com/FORHU/fox-passport-republic-mobile/issues/636) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 4c915a7 (Justieean, 2026-12-11).
  - Built: RouteStep and Mapbox steps parsing, pure navProgress (25 m reach, two-step look-ahead), navigating view on DirectionsPage: heading-up map, arrow marker, instruction InkCard with Then strip, street chip, Re-center, time left bar, Route overview, End.
  - Checks: gen-l10n, `dart format --set-exit-if-changed`, `flutter analyze`, feature isolation, `flutter test` pass (2,395). No device or Chrome visual check.
  - Commit 6932b50 pushed; [PR #638](https://github.com/FORHU/fox-passport-republic-mobile/pull/638) to `staging` with `Closes #636`. CI: pass.
  - Merged into the local preview worktree `fox-passport-republic-mobile.worktrees/preview` (branch `local/night-out-preview`, not pushed).
- **Next steps:**
  1. None. PR #638 merged into `staging`; #636 closed; worktree removed (branch kept).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m6c-turn-by-turn`, merged; worktree removed.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#636` (https://github.com/FORHU/fox-passport-republic-mobile/issues/636), closed (merged to staging).
- **Blockers and open questions:** no voice, no traffic chip, English-only instructions, no rerouting, time left is scaled not live.
- **Last verified:** 2026-12-11

## Objective

Add turn-by-turn navigation (`FlowNavigating`) after the M6b route preview: step progression from position updates, instruction card, End; no voice.

## Affected repositories

- `fox-passport-republic-mobile`: `features/directions` (navigating page, step tracking), route, l10n (`directionsNav*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Menu sheet, Rewards and Saved restyle (M8b); role variants (M9a).

## Acceptance criteria

See [mobile#630](https://github.com/FORHU/fox-passport-republic-mobile/issues/630).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.
