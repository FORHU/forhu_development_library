---
title: Track my flight — live position of your booked flight, offline in the air (mock data)
status: done
updated: 2026-11-03
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Track my flight — live position of your booked flight, offline in the air (mock data)

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/track-my-flight.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Scoped with the user: production-quality feature on mock data; GPS + schedule estimate for position; auto-download the route's offline map; debug-only flight simulator; separate issue and PR after map v2 (rmValdez, 2026-11-03)
  - Created issue `cheapest-go-mobile#16` on board 17 (Size XL, `enhancement`), moved to `In progress`; PR #15 (map v2) was already merged, so branched `feat/track-my-flight` from `origin/staging` (`63e634d`) (rmValdez, 2026-11-03)
  - Defaults taken (user said proceed): ICN added as an arrival airport (4 stays, 2 courses, Unsplash photo `places/icn.jpg`); a "Flights in" legend for route lines (rmValdez, 2026-11-03)
  - Built: time zones per airport and `FlightOffer.departureUtcOn` / local `arrives` (`-1` marker); `BookedFlight` kept on flight bookings, bookings saved on the device (`cheapestgo_bookings_v1`), demo history only seeds an empty store; `shared/flights/flight_status.dart` (`FlightStatusService` + schedule mock, debug `FlightSimulator` at 60×, `flightToTrack`); `shared/flights/offline_route_maps.dart` (style packs + zoom 0–5 tile region per flight via Mapbox TileStore; on booking, on start and on resume for flights within 36 h; removed after the trip); geo helpers moved to `shared/utils/geo.dart`; map "My flights" follows booked flights with phase-specific panel, GPS (`geolocator`, asked at boarding) else schedule, offline status, hand-over after landing, route fit to the visible box (Mapbox 512 px world); Trips flight card shows status, offline map and Track; Android + iOS location permission text (rmValdez, 2026-11-03)
  - Checks: `flutter analyze` no issues, `validate_architecture` 0 violations, `flutter test` 62/62 passed (rmValdez, 2026-11-03)
  - Realme C21Y: booked MNL→ICN; Trips "Scheduled", offline map saved (32 MB) and kept after restart; Track opens it; simulator: boarding → location prompt → in the air (plane moves, time left falls) → landed 11:11 AM local → hand-over to ICN stays/golf; denied location shows the schedule fallback; GPS stops when leaving the tracker (rmValdez, 2026-11-03)
  - Per the user, removed the route lines between airports (and the "Flights in" legend); only the tracked flight's route is drawn. Flights tab keeps its list and the stay/golf pins; the zoomed-out view now frames every arrival airport incl. ICN above the airport cards. Checks 62/62, analyze clean; checked on the Realme (rmValdez, 2026-11-03)
  - User signed off on the Realme. Final checks: `flutter analyze` no issues, `validate_architecture` 0 violations, `flutter test` 62/62. Committed `f00b178`, pushed, opened [PR #17](https://github.com/FORHU/cheapest-go-mobile/pull/17) to `staging` with `Closes #16`; CI `Validate` passed; #16 moved to `Done` on board 17 (rmValdez, 2026-11-03)
- **Next steps:**
  1. A reviewer merges [PR #17](https://github.com/FORHU/cheapest-go-mobile/pull/17) (manual); confirm #16 closes.
  2. Follow-up ideas (not this task): a real flight-data provider through `cheapestgo-api-v2`; stop GPS when the Map tab is hidden.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: `feat/track-my-flight` (pushed, HEAD `f00b178`), working tree clean, PR #17 open (awaiting review), CI passed
- **Issues:** `cheapest-go-mobile#16` (https://github.com/FORHU/cheapest-go-mobile/issues/16), board status `Done`; closes when PR #17 merges
- **Blockers and open questions:** None. Known limits: status comes from the schedule (no delays) until a real provider exists; in a debug replay GPS is ignored on purpose; GPS keeps running while the tracker is open even on another tab.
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
