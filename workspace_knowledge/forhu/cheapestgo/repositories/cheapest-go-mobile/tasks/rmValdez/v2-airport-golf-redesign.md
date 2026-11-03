---
title: Mobile v2 redesign — airport hubs, golf, hotels and flights on mock data (paired with app_v2, light/dark)
status: done
updated: 2026-11-03
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Mobile v2 redesign — airport hubs, golf and hotel booking on mock data

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/v2-airport-golf-redesign.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Evaluated the mobile design against the product scope (arrival airport → stays and golf) and against v1 `cheapest-go-app` as a workflow and styling guide; v1 has no golf and uses airports only as flight fields (rmValdez, 2026-11-02)
  - Designed 7 screens + a theme-tokens board on a design canvas from v1 `globals.css`, approved by the user: https://claude.ai/artifact/9wGWFbVEkPuutxjXq5sT25 (private; source in the git-ignored `active_workspace/_design/`) (rmValdez, 2026-11-02)
  - Created issue `cheapest-go-mobile#12` on board 17 (`In progress`, Size L) and branch `feat/v2-airport-golf-redesign` from `origin/staging` (rmValdez, 2026-11-02)
  - Implemented the redesign: v1 light + dark tokens, shared mock catalogue and stores, new `home` / `airports` / `golf` features, rewritten `hotels` / `trips`, new 5-slot nav; removed `explore`, `flights`, the hotels API layer, live-FX currency service, and Profile hardware diagnostics (rmValdez, 2026-11-02)
  - Checks: `flutter analyze` 0 issues; `validate_architecture` 0 violations; `flutter test` 37/37 passed (rmValdez, 2026-11-02)
  - Android debug build passed; ran on the Pixel 7 API 36 emulator (rmValdez, 2026-11-02)
  - Flights brought back on the user's request: one-way search, results, mock checkout, flight bookings in Trips (rmValdez, 2026-11-02)
  - Mapbox token wired from a git-ignored `.env` (`MAPBOX_PUBLIC_TOKEN`, `.env.example` committed); run with `--dart-define-from-file=.env` (rmValdez, 2026-11-02)
  - Captured the real `cheapestgo-app-v2` mobile screens (v2.cheapestgo.com in Chrome on the emulator) onto the canvas page "v2 actual"; user chose to keep the app's layout and pair it with v2's style (rmValdez, 2026-11-02)
  - Paired with app_v2: Plus Jakarta Sans, v2 slate / alabaster / obsidian palette, blue→cyan gradient pill for Pay / Book / Select, "/ person · Includes taxes & fees" flight prices (rmValdez, 2026-11-02)
  - Nav per the user: Home · Stay & Play (hotels + golf, Hotels | Golf switch) · Map globe · Flights · Trips; Profile from the Home header (rmValdez, 2026-11-02)
  - Mock data: 10 arrival airports, ~64 hotels, 26 golf courses, 11 departure cities, 5 flights per route, past trips seeded; demo user Juan Dela Cruz (`juan.delacruz@cheapestgo.dev` / `cheapestgo123`) signed in by default via `MOCK_AUTH`; 62 Unsplash photos bundled in `assets/images` (rmValdez, 2026-11-02)
  - Checks after the last change: `flutter analyze` 0 issues, `validate_architecture` 0 violations, `flutter test` 49/49 passed (rmValdez, 2026-11-02)
  - User reviewed the app on the Realme C21Y (RMX3231), light and dark, and signed off (rmValdez, 2026-11-03)
  - Re-ran checks: `flutter analyze` no issues, `validate_architecture` 0 violations, `flutter test` 49/49 passed (rmValdez, 2026-11-03)
  - Fixed issue #12's body (backticks had been turned into control characters) and opened [PR #13](https://github.com/FORHU/cheapest-go-mobile/pull/13) to `staging` with `Closes #12`; CI `Validate` passed (rmValdez, 2026-11-03)
- **Next steps:**
  1. A reviewer merges [PR #13](https://github.com/FORHU/cheapest-go-mobile/pull/13) into `staging` (manual); then close #12 at the next `/resume` or checkpoint if GitHub hasn't.
  2. Follow-up (not this task): implement `TravelCatalog` against `cheapestgo-api-v2` and decide the golf API shape.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace` ([PR #75](https://github.com/FORHU/forhu_development_library/pull/75) merged into `staging`, CI N/A (no CI configured)); `cheapest-go-mobile`: `feat/v2-airport-golf-redesign` (pushed, HEAD `2396a2d`), working tree clean, PR #13 open (awaiting review), CI passed
- **Issues:** `cheapest-go-mobile#12` (https://github.com/FORHU/cheapest-go-mobile/issues/12), board status `Done`; closes when PR #13 merges
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-03

## Objective

Bring the mobile app back to the product (stays and golf near the traveler's arrival airport) and to the v1 visual language, with dark mode, on mock data so the UI can ship before the v2 API is wired in.

## Affected repositories

- `cheapest-go-mobile`: all UI, theme, mock data, and tests.

## Requirements

- **In scope:** theme paired with app_v2 (light + dark); shared mock catalogue behind `TravelCatalog` with bundled photos; Home, Airport hub, Stay & Play (hotels + golf), Hotel detail, Checkout (mock pay), Flights (search, results, mock checkout), Trips (upcoming / past / saved); nav Home · Stay & Play · Map · Flights · Trips; demo user in mock auth.
- **Out of scope:** API calls (none from hotels, golf, flights, trips, or auth in the mock build); changes to the Mapbox map feature.

## Acceptance criteria

See issue #12: all 7 screens in light and dark; booking a stay or tee time adds it to Trips; no network calls from hotels / golf / trips; analyzer, architecture check, and tests pass.

## Testing requirements

`flutter analyze`, `dart run tools/validate_architecture.dart`, `flutter test`, Android debug build; on-device check when a device is available.

## Dependencies and open questions

- Real hotel and golf data will come from `cheapestgo-api-v2`; implement `TravelCatalog` against it, then delete `MockTravelCatalog`.
- Golf does not exist in v1 or the v2 API yet; its API shape is still to be decided.

## Implementation notes

- Tokens: `lib/shared/theme/tokens/app_colors.dart` (`AppColors.light` / `.dark`, paired with `cheapestgo-app-v2/src/shared/lib/palette.ts`) and `kBrandGradient`; themes in `lib/app/theme/app_theme.dart` (Plus Jakarta Sans). Theme mode already switchable in Profile (system / light / dark).
- Data: `lib/shared/catalog/travel_catalog.dart` (interface + mock data; airports are real, hotels/courses/prices invented). Shared state: `lib/shared/stores/` (`trip_search_store`, `bookings_store` in-memory, `saved_store` on-device).
- The map's airport sheet links to `/flights` (the Flights tab) and `/hotels` (the hotels page); the map feature itself is unchanged.
- Reference screens: canvas page "v2 actual: real screens" holds 13 real screenshots of v2.cheapestgo.com; screenshots also in the git-ignored `active_workspace/_design/ref/`.

## QA outcomes

- `flutter analyze`: passed (no issues).
- `dart run tools/validate_architecture.dart`: passed (0 violations).
- `flutter test`: passed, 49/49 (end-to-end stay, tee-time and flight bookings, Stay & Play switch, filters, saved stays in dark mode, demo user, catalogue + bundled-photo checks).
- Android debug build: passed (`app-debug.apk`).
- Emulator run (Pixel 7 API 36): passed for Home, flight results, map with Mapbox token; the latest nav, data and photo changes await the user's restart.
- On-device check (Realme C21Y, RMX3231): passed, signed off by the user in light and dark (2026-11-03).
- CI on PR #13 (`Validate`: architecture, analyze, tests): passed (2026-11-03).

## Known limitations

- Bookings are in memory and reset on restart; payment is a mock.
- Photos are placeholders.

## Permanent documentation updated

- `cheapest-go-mobile/README.md` architecture tree (on the task branch).
- [Repository README](../../README.md) current state (this checkpoint).
