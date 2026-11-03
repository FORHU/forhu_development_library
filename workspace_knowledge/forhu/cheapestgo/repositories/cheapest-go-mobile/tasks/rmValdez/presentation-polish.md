---
title: Presentation polish — release map crash, pickers, pins on land, demo tools
status: done
updated: 2026-11-03
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Presentation polish — release map crash, pickers, pins on land, demo tools

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/presentation-polish.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - User decided to stay on sample data for the presentation (API work #22 paused) and picked: picker sheets, pins in the water, demo setup, full walkthrough; presentation from a release build with a demo flag (rmValdez, 2026-11-03)
  - Issue `cheapest-go-mobile#23` (M); branch `feat/presentation-polish` from `origin/staging` (`d21897f`) (rmValdez, 2026-11-03)
  - Walkthrough on the Realme (light and dark) found: sheets under the bottom bar, unreadable status bar over the hotel photo, "PASSE/NGERS" wrapping, an unused currency picker (KRW) on Profile, Log out looking filled in dark mode, pins off the coast at KLO, PPS, BKK (rmValdez, 2026-11-03)
  - **Release-build crash found and fixed:** the 32-bit ARM release build crashed (SIGSEGV) about 1 s after opening the Map; symbolized with `--split-debug-info` + NDK `llvm-addr2line` to `MapView._syncAnnotations` (airport loop). Fix: no closure over the nullable tracked flight in that async method; label placement computed once (`_labelsAbove`). Debug builds never showed it (rmValdez, 2026-11-03)
  - Fixed: sheets on the root navigator; hotel photo scrim + light status bar; Passengers label; Profile without currency, "Map" title; Log out outline; pins within per-airport land directions (`_landBearings`); demo tools `kDemoTools` (debug or `DEMO=true`): simulator and Profile › Reset demo data; README presentation build command (rmValdez, 2026-11-03)
  - Checks: `flutter analyze` no issues, `validate_architecture` 0 violations, `flutter test` 73/73. Realme **release `DEMO=true`** build: no crash across all 11 airports, overview, Stays/Golf, full simulated MNL→ICN flight to landing and ICN hand-over, Reset dialog. Committed `9c33dac`, [PR #24](https://github.com/FORHU/cheapest-go-mobile/pull/24) to `staging` with `Closes #23`; CI passed; #23 `Done` on board 17 (rmValdez, 2026-11-03)
- **Next steps:**
  1. A reviewer merges [PR #24](https://github.com/FORHU/cheapest-go-mobile/pull/24) (manual); confirm #23 closes.
  2. Before presenting: install the `DEMO=true` release APK, run Profile › Reset demo data, book a flight and use "Simulate this flight (demo)"; open the map once on good Wi-Fi.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: `feat/presentation-polish` (pushed, HEAD `9c33dac`), working tree clean, PR #24 open (awaiting review), CI passed. The phone has the release `DEMO=true` build installed (built from this branch).
- **Issues:** `cheapest-go-mobile#23` (https://github.com/FORHU/cheapest-go-mobile/issues/23), board status `Done`; closes when PR #24 merges
- **Blockers and open questions:** None. Profile footer says "(development)" because `APP_ENV` isn't set in the build; harmless.
- **Last verified:** 2026-11-03

## Objective

Make the app safe to present on sample data: no crashes in the build that will be shown, nothing hidden or misplaced on screen, and an easy way to reset and demo a flight.

## Affected repositories

- `cheapest-go-mobile`: map, sheets, Profile, hotel detail, flights, stores, tests, README.

## Testing requirements

`flutter analyze`, `dart run tools/validate_architecture.dart`, `flutter test`; release `DEMO=true` APK on the Realme C21Y (32-bit).
