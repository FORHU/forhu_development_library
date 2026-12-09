---
title: No crash switching Foxer spaces (mobile#581)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# No crash switching Foxer spaces (mobile#581)

## Status and resume point

- **State:** done (mobile#591 merged into `staging` 2026-12-09; mobile#581 closed; verified on a phone with the mobile#582 suite, 8/8)
- **Done so far:**
  - The issue described a fix that was never pushed: searched all 309 branches on `origin` by content (`heroTag`, `integration_test/`) and this clone's stashes and worktrees; not found. Redone here on `fix/space-switch-keys` from `staging` `f19eb3d`, as rmValdez asked (rmValdez, 2026-12-08).
  - Correction 2026-12-09: the original 2026-12-03 fix was in this machine's mobile clone as uncommitted changes on `test/e2e-integration-suite` (not searched on 12-08), together with the mobile#582 suite. The suite was saved to `test/integration-suite-582`; the old fix copy is left untouched there (rmValdez, 2026-12-09).
  - Tour ids scoped by space (`spaceTourId`, `TourKeys.tab(space, i)`), no tab keys for a space without a tour, unique `heroTag` on the 7 FABs. `space_tour_test` 12/12 (3 new); `dart format`, `flutter analyze` (18 infos as `staging`), feature isolation, `flutter test` 2,279 passed. Emulator check not done (stopped by rmValdez). [PR mobile#591](https://github.com/FORHU/fox-passport-republic-mobile/pull/591) (`Closes #581`) (rmValdez, 2026-12-08).
- **Next steps:**
  1. None.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/space-switch-keys`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#581` (https://github.com/FORHU/fox-passport-republic-mobile/issues/581), closed (merged to staging).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Objective

See mobile#581.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

One-component bug fix; the design is in the PR description and commit (no separate package).
