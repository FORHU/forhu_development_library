---
title: Night out redesign M2C — Home map
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M2C — Home map

## Status and resume point

- **State:** done (PR #632 merged into `staging` 2026-12-11).
- **Done so far:**
  - Issue [mobile#628](https://github.com/FORHU/fox-passport-republic-mobile/issues/628) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 4c915a7 (Justieean, 2026-12-11).
  - Built: Home map page: Mapbox tiles, pins from `GET /event-templates/browse` lat/lng, selected-pin card pager with Details and I'm in, List pill and count chip.
  - Checks: gen-l10n, `dart format --set-exit-if-changed`, `flutter analyze`, feature isolation, `flutter test` pass. No device or Chrome visual check.
  - Commit d15be2f pushed; [PR #632](https://github.com/FORHU/fox-passport-republic-mobile/pull/632) to `staging` with `Closes #628`. CI: pass.
- **Next steps:**
  1. None. PR #632 merged into `staging`; #628 closed; worktree removed (branch kept).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m2c-home-map`, merged; worktree removed.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#628` (https://github.com/FORHU/fox-passport-republic-mobile/issues/628), closed (merged to staging).
- **Blockers and open questions:** no video thumbnails, friends going, spots or distance on map cards; no events "near this point" query; I'm in opens the event page.
- **Last verified:** 2026-12-11

## Objective

Build the Home map (video-thumbnail pins, selected-pin event card, List and locate) as HANDOFF Phase 2.

## Affected repositories

- `fox-passport-republic-mobile`: `features/home` (map page and route), l10n (`homeMap*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Real 'events near you' geo query; distance needs device location.

## Acceptance criteria

See [mobile#628](https://github.com/FORHU/fox-passport-republic-mobile/issues/628).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.
