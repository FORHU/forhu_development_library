---
title: Interactive 2D/3D Map with Airport Hubs and In-Flight Tracker
status: completed
updated: 2026-10-29
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Interactive 2D/3D Map with Airport Hubs and In-Flight Tracker

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/map-hub-and-flight-tracker.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Registered and created GitHub issue #8 on Project board 17 (cheapestgo) with status `In progress` (rmValdez, 2026-10-29)
  - Created task branch `feat/map-hub-and-flight-tracker` from `origin/staging` in `active_workspace/cheapest-go-mobile` (rmValdez, 2026-10-29)
  - Implemented 2D Lite (`MapTier.lite`) vs 3D Standard Globe (`MapTier.standard`) map projection with `MapTierToggle` (rmValdez, 2026-10-29)
  - Built comprehensive travel hub dataset `kGlobalDestinationHubs` with airport hotels, direct flight pairs, and championship golf getaways (rmValdez, 2026-10-29)
  - Implemented `AirportHubSheet` with segmented tabs for Overview, Airport Hotels, Direct Flights, and Golf Getaways with direct booking navigation (rmValdez, 2026-10-29)
  - Implemented Live In-Flight Tracking mode with geodesic flight corridor rendering, animated plane icon, pulsing radar ripple ("blue thing" location beacon), and `FlightTelemetryHud` (rmValdez, 2026-10-29)
  - Validated FAOS architecture boundaries (0 violations), static analysis (0 issues), and full test suite (13 passing tests) (rmValdez, 2026-10-29)
  - Committed, pushed `feat/map-hub-and-flight-tracker`, and opened PR #9 targeting `staging` (rmValdez, 2026-10-29)
  - Resolved RenderFlex horizontal overflows on device in `AirportHubSheet`, `FlightTelemetryHud`, and `explore_view.dart` by adding `Flexible`/`Expanded` constraints with `TextOverflow.ellipsis`, verified on physical Realme device (rmValdez, 2026-10-29)
  - User confirmed and merged PR #9 into `staging` on GitHub (rmValdez, 2026-10-29)
  - Closed GitHub issue #8 with reason completed and updated status on project board 17 to `Done` (rmValdez, 2026-10-29)
  - Fast-forwarded local `cheapest-go-mobile` `staging` branch to `origin/staging` (rmValdez, 2026-10-29)
- **Next steps:** None (task completed and delivered).
- **Working branches:** library: `docs/cheapestgo-workspace`; `cheapest-go-mobile`: `staging` (in sync with `origin/staging`); working tree clean
- **Issues:** `cheapest-go-mobile#8` (https://github.com/FORHU/cheapest-go-mobile/issues/8), board status `Done`
- **Blockers and open questions:** None
- **Last verified:** 2026-10-29

## Objective

Deliver an immersive travel exploration experience combining 2D and 3D globe visualization (inspired by `gate-closes-app-v2`), letting travelers explore global airport hubs with nearby airport hotels and golf getaways, as well as track active flights in real-time with an in-flight telemetry HUD.

## Affected repositories

- `cheapest-go-mobile`: Implements the 2D/3D Map, airport hub models (with hotels, flights, golf getaways), and in-flight tracking mode.

## Requirements

- **In scope:**
  - 2D / 3D map mode toggle (`MapTier.lite` vs `MapTier.standard`).
  - Airport hub pins with category filtering (`All`, `Hotels`, `Flights`, `Golf Resorts`).
  - Frosted glass (`GlassCard`) destination inspection sheet displaying hotel rates, direct flight fares, and championship golf courses with quick-action booking navigation.
  - In-flight tracker mode animating real-time aircraft position along geodesic flight corridor with radar pulse and telemetry HUD (altitude, ground speed, flight number, ETA).
  - Central 3D globe bottom nav shortcut linking directly to tracker / map view.
- **Out of scope:**
  - Physical GPS sensor hardware integrations in offline emulator environments (simulated coordinates used for flight corridors).

## Acceptance criteria

- [x] 2D Map (`lite`) and 3D Globe (`standard`) toggle seamlessly.
- [x] Airport hub pins display accurately for major hubs (MNL, CRK, DPS, SIN, HND, DXB, LHR, JFK).
- [x] Destination sheet displays airport hotels, flights, and golf courses with booking shortcuts.
- [x] In-Flight live tracker mode smoothly animates plane across route arc with telemetry HUD.
- [x] `validate_architecture.dart` reports 0 violations.
- [x] `flutter analyze` and `flutter test` pass with 0 errors.

## Testing requirements

- `dart run tools/validate_architecture.dart`
- `flutter analyze`
- `flutter test`

## QA outcomes

- `dart run tools/validate_architecture.dart`: passed (0 violations) (rmValdez, 2026-10-29)
- `flutter analyze`: passed (0 issues found) (rmValdez, 2026-10-29)
- `flutter test`: passed (13 passing tests across shared and map features) (rmValdez, 2026-10-29)
