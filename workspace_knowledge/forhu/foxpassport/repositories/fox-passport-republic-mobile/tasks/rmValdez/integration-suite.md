---
title: Mobile integration test suite for every Foxer space (mobile#582)
status: active     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Mobile integration test suite for every Foxer space (mobile#582)

## Status and resume point

- **State:** in progress (suite saved and run on a phone; no PR yet)
- **Done so far:**
  - Found the suite uncommitted from 2026-12-03 in this machine's mobile clone (`test/e2e-integration-suite`, with an old copy of the mobile#581 fix); saved only the suite to `test/integration-suite-582` from `staging` and pushed (`1303841`). `flutter analyze` and `dart format` clean (rmValdez, 2026-12-09).
  - Android SDK, emulator and AVDs (Pixel_7, Pixel_8_Pro) were already installed; the 2026-12-08 "no emulator" blocker was wrong (rmValdez, 2026-12-09).
  - On a phone (Realme RMX3231): `staging` 5/8, tests 06–08 failed with duplicate `tour-tab-*` GlobalKeys (mobile#581); with mobile#591 merged in, 8/8 (rmValdez, 2026-12-09).
- **Next steps:**
  1. Merge current `staging` (now with mobile#591) into the branch and re-run on the phone: expect 8/8.
  2. Test 08 opens the Organizer space, retired on 2026-12-04: keep, or replace before the PR.
  3. Open the PR to `staging` (`Closes #582`).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `test/integration-suite-582` (worktree `active_workspace/fox-passport-republic-mobile-582`), pushed, clean. The main clone stays on `test/e2e-integration-suite` with the old uncommitted files, untouched.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#582` (https://github.com/FORHU/fox-passport-republic-mobile/issues/582), board status `In progress`.
- **Blockers and open questions:** test 08 (Organizer space).
- **Last verified:** 2026-12-09

## Objective

One command that drives the real app on a device through every Foxer space and fails on any crash, so regressions such as mobile#581 are caught before release.

## Affected repositories

- `fox-passport-republic-mobile`: `integration_test/`, `test_driver/`, `pubspec.yaml`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-09-integration-suite/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-09-integration-suite/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-09-integration-suite/diagrams.md)

## Requirements

- **In scope:** the suite, its driver and dependency; running it on a device.
- **Out of scope:** running it in CI (needs a device or emulator runner).
