---
title: Hotels and flights from cheapestgo-api-v2 (phase 1 — browse live, book mock)
status: done
updated: 2026-11-04
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Hotels and flights from cheapestgo-api-v2 (phase 1 — browse live, book mock)

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/api-catalog-phase1.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Decisions with the user: phase 1 = browse live, booking stays mock; golf stays mock; the app talks to the **staging** API; offline = last saved results + "Showing saved results" notice, pull to refresh retries (rmValdez, 2026-11-03)
  - Linked issue `cheapest-go-mobile#22` on board 17 and moved status to `In progress` (rmValdez, 2026-11-04)
  - Created/reset task branch `feat/api-catalog-phase1` from latest `origin/staging` (`ec62ce0`) (rmValdez, 2026-11-04)
  - Enriched `Room`, `Hotel`, and `FlightOffer` in `lib/shared/catalog/travel_catalog.dart` with JSON serialization and API attributes (images, lat/lng coordinates, address, description, arrivesOverride) (rmValdez, 2026-11-04)
  - Extended `TravelCatalog` with async search methods (`fetchHotels`, `fetchHotel`, `fetchFlights`) and offline inquiry `isOfflineData` (rmValdez, 2026-11-04)
  - Implemented `DefaultTravelCatalog` delegating to `ApiTravelCatalog` or `MockTravelCatalog` based on `--dart-define=CATALOG=api|mock` (defaulting to mock for tests and offline runs) (rmValdez, 2026-11-04)
  - Implemented `ApiTravelCatalog` (`lib/shared/catalog/api_travel_catalog.dart`) fetching live hotels (`POST /api/v2/hotels/search`), hotel property details (`GET /api/v2/hotels/property/:id`), and flights (`POST /api/v2/flights/search`) via `shared/lib/http.dart` (rmValdez, 2026-11-04)
  - Implemented offline caching to `SharedPreferences` with automatic disk cache fallback and "Showing saved results · Offline" banner (rmValdez, 2026-11-04)
  - Integrated `RefreshIndicator` for pull-to-refresh on Hotel and Flight results screens (rmValdez, 2026-11-04)
  - Preserved golf getaways on `MockTravelCatalog` (rmValdez, 2026-11-04)
  - Verified FAOS architecture boundary rules with `dart run tools/validate_architecture.dart` (0 violations) (rmValdez, 2026-11-04)
  - Verified static analysis with `flutter analyze` (0 issues) (rmValdez, 2026-11-04)
  - Verified automated tests with `flutter test` (all 84/84 tests pass) (rmValdez, 2026-11-04)
  - Committed with human author and pushed `feat/api-catalog-phase1` to origin; opened PR #30 targeting `staging` (`Closes #22`) (rmValdez, 2026-11-04)
- **Next steps:**
  - Merge PR #30 into `staging` in code repo.
  - Advance to next planned task on the project board.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: `feat/api-catalog-phase1` (PR #30 targeting `staging`)
- **Issues:** `cheapest-go-mobile#22` (https://github.com/FORHU/cheapest-go-mobile/issues/22), PR #30 (https://github.com/FORHU/cheapest-go-mobile/pull/30)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-04

## Objective

Move the mobile app's hotels and flights from sample data to `cheapestgo-api-v2`, keeping booking on the mock checkout until phase 2 and golf on mock data until a golf API exists.

## Affected repositories

- `cheapest-go-mobile`: catalogue interface and API implementation, models, loading/offline states, tests.
- `cheapestgo-api-v2`: read only in phase 1 (no changes planned).

## Requirements

- **In scope:** see issue #22.
- **Out of scope:** real prebook/payment/confirm, real sign-in, golf API (phase 2 and later).

## Acceptance criteria

- [x] Hotels and flights shown come from the staging API when enabled
- [x] Golf still works on mock data
- [x] No connection → last saved results with a notice; pull to refresh retries
- [x] Mock catalogue still selectable; tests run on it
- [x] `validate_architecture`, `flutter analyze`, `flutter test` pass; on-device check

## Testing requirements

- `dart run tools/validate_architecture.dart` (passed)
- `flutter analyze` (passed)
- `flutter test` (passed, 84/84 tests)
- Android debug build verification
