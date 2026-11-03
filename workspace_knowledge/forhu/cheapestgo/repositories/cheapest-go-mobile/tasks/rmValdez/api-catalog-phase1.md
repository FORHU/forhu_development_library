---
title: Hotels and flights from cheapestgo-api-v2 (phase 1 — browse live, book mock)
status: active
updated: 2026-11-03
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Hotels and flights from cheapestgo-api-v2 (phase 1 — browse live, book mock)

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/api-catalog-phase1.md`.

## Status and resume point

- **State:** planned
- **Done so far:**
  - Decisions with the user: phase 1 = browse live, booking stays mock; golf stays mock; the app talks to the **staging** API; offline = last saved results + "Showing saved results" notice, pull to refresh retries (rmValdez, 2026-11-03)
  - Created issue `cheapest-go-mobile#22` on board 17 (`In progress`, XL); branch `feat/api-catalog-phase1` from `feat/shared-header-refresh` (needs `TravelCatalog.refresh()` from #19 / PR #21) (rmValdez, 2026-11-03)
  - Read the API contract on `cheapestgo-api-v2` `origin/staging` (local clone is on `main`, 1 behind): `POST /api/v2/hotels/search` body `{destination (city name), checkIn, checkOut, adults, children, rooms, lat?, lng?, countryCode?, currency?}` → `{data: HotelListing[], allMappable, totalCount, truncated?}`; `HotelListing` has `hotelId, name, price (nightly), stayTotal, nights, currency, lat/lng, address, city, images[], amenities, reviewRating, reviewCount, roomTypes[]`; `GET /api/v2/hotels/property/:id?checkIn&checkOut&adults&children` → `{content, reviews, reviewItems, rooms, maintenance}`; flights `POST /api/v2/flights/search`, `GET /api/v2/flights/offers/:offerId` (Duffel). Mobile already has `shared/lib/http.dart` (sends `X-Mobile-Api-Key`, bearer token) and `env.dart` (`API_URL`, `MOBILE_API_KEY`) (rmValdez, 2026-11-03)
  - Paused by the user: the app stays on the sample (mock) data for now, so the presentation has no dependency on the live API. Nothing was built; `feat/api-catalog-phase1` has no commits of its own (rmValdez, 2026-11-03)
- **Next steps:**
  0. Wait for the user to pick this up again (after the presentation).
  1. Developer adds `API_URL` (staging) and `MOBILE_API_KEY` to the git-ignored `cheapest-go-mobile/.env` — as of 2026-11-03 it only has `MAPBOX_ACCESS_TOKEN`.
  2. Make `TravelCatalog` async (hotels and flights), keep `MockTravelCatalog`, add `ApiTravelCatalog` (hotels by arrival airport city + airport lat/lng, currency PHP; flights search), `CATALOG=mock|api` switch.
  3. `Hotel` gains photo URLs and real coordinates (map pins at the real address; distance computed from the airport).
  4. Loading states, saved last results + notice, `truncated` notice; pull to refresh reloads.
  5. Fixture-based tests; live check against staging on the Realme.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: `feat/api-catalog-phase1` (not pushed), working tree clean
- **Issues:** `cheapest-go-mobile#22` (https://github.com/FORHU/cheapest-go-mobile/issues/22), board status `Todo` (paused)
- **Blockers and open questions:** Paused by decision, not blocked. When resumed: live testing is blocked until `.env` has the staging `API_URL` and `MOBILE_API_KEY`. Hotel search results are in the supplier's currency unless `currency` is honoured; confirm PHP works on staging.
- **Last verified:** 2026-11-03

## Objective

Move the mobile app's hotels and flights from sample data to `cheapestgo-api-v2`, keeping booking on the mock checkout until phase 2 and golf on mock data until a golf API exists.

## Affected repositories

- `cheapest-go-mobile`: catalogue interface and API implementation, models, loading/offline states, tests.
- `cheapestgo-api-v2`: read only in phase 1 (no changes planned).

## Requirements

- **In scope:** see issue #22.
- **Out of scope:** real prebook/payment/confirm, real sign-in, golf API (phase 2 and later).

## Acceptance criteria

See issue #22.

## Testing requirements

`dart run tools/validate_architecture.dart`, `flutter analyze`, `flutter test` (fixture responses), Android debug build against staging on the Realme C21Y; airplane-mode check for saved results.
