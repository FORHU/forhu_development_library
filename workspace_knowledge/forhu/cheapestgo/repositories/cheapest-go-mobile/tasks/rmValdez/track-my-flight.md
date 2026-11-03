---
title: Track my flight — live position of your booked flight, offline in the air (mock data)
status: active
updated: 2026-11-03
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Track my flight — live position of your booked flight, offline in the air (mock data)

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/track-my-flight.md`.

## Status and resume point

- **State:** planned
- **Done so far:**
  - Scoped with the user: production-quality feature on mock data; GPS + schedule estimate for position; auto-download the route's offline map; debug-only flight simulator; separate issue and PR after map v2 (rmValdez, 2026-11-03)
  - Created issue `cheapest-go-mobile#16` on board 17 (`Todo`, Size XL, `enhancement`) (rmValdez, 2026-11-03)
- **Next steps:**
  1. Run `/start-task` for `feat/track-my-flight`, branched from `feat/map-v2` (or `staging` once PR #15 is merged); move #16 to `In progress`.
  2. Bookings: flight bookings keep the offer (number, route, departure with time zone); persist bookings on the device.
  3. `FlightStatusService` interface + mock (real-time status and position from the schedule).
  4. Live flights follows booked flights; GPS (location permission, Mapbox puck) with schedule fallback; offline route tiles (TileStore); debug-only simulator; Trips flight card status.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: none yet
- **Issues:** `cheapest-go-mobile#16` (https://github.com/FORHU/cheapest-go-mobile/issues/16), board status `Todo`
- **Blockers and open questions:** The mock catalogue has ICN only as an origin, not an arrival airport, so "stays & golf near ICN" won't exist after landing; decide whether to add it. Route-line legend question carried over from [map v2](map-v2.md).
- **Last verified:** 2026-11-03

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

A traveler on a booked flight sees where they are on the map, also with no internet on board, then lands into stays and golf at the arrival airport. Data stays mocked behind an interface the real flight-data provider (through `cheapestgo-api-v2`) replaces later.

## Affected repositories

- `cheapest-go-mobile`: bookings model and persistence, flight status service, map tracker, Trips, permissions, offline tiles, tests.

## Requirements

- **In scope:** see issue #16.
- **Out of scope:** a real flight-data provider and its API endpoint (later task).

## Acceptance criteria

See issue #16.

## Testing requirements

`dart run tools/validate_architecture.dart`, `flutter analyze`, `flutter test`, Android debug build; on-device check on the Realme C21Y in light and dark, including airplane mode and denied location permission.
