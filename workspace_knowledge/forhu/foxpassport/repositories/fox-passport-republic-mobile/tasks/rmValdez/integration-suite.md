---
title: Mobile integration test suite for every Foxer space (mobile#582)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Mobile integration test suite for every Foxer space (mobile#582)

## Status and resume point

- **State:** done (mobile#593 merged into `staging` 2026-12-09; mobile#582 closed, board Dev - Done)
- **Done so far:**
  - Found the suite uncommitted from 2026-12-03 in this machine's mobile clone (`test/e2e-integration-suite`, with an old copy of the mobile#581 fix); saved only the suite to `test/integration-suite-582` from `staging` and pushed (`1303841`). `flutter analyze` and `dart format` clean (rmValdez, 2026-12-09).
  - Android SDK, emulator and AVDs (Pixel_7, Pixel_8_Pro) were already installed; the 2026-12-08 "no emulator" blocker was wrong (rmValdez, 2026-12-09).
  - On a phone (Realme RMX3231): `staging` 5/8, tests 06–08 failed with duplicate `tour-tab-*` GlobalKeys (mobile#581); with mobile#591 merged in, 8/8 (rmValdez, 2026-12-09).
  - Current `staging` merged in (`768e509`): 8/8 on the phone against dev (rmValdez, 2026-12-09).
  - Test 08 kept and renamed "Event Coordinator space & clean sign-out": the Organizer space is the Coordinator space (`heldRolesProvider` in `lib/features/spaces/data/active_space.dart` lists `organizer` when the API reports an Event Coordinator), so it is reachable; an earlier note here that no account could reach it was wrong. Test 06 now also opens Team, Messages and Open packages. No app code changed. 8/8 on the phone against dev; `flutter analyze integration_test` clean. Pushed and PR mobile#593 opened (rmValdez, 2026-12-09).
  - Scope: each screen must render without an uncaught exception; business flows and who may open a space are not tested.
- **Next steps:**
  1. None. Run the suite before each release: `flutter test integration_test/app_e2e_test.dart -d <device>`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `test/integration-suite-582` (worktree `active_workspace/fox-passport-republic-mobile-582`), pushed; two generated l10n files differ only in line endings (not committed). The main clone stays on `test/e2e-integration-suite` with the old uncommitted files, untouched.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#582` (https://github.com/FORHU/fox-passport-republic-mobile/issues/582), closed (merged to staging), board `Dev - Done`.
- **Blockers and open questions:** none.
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
