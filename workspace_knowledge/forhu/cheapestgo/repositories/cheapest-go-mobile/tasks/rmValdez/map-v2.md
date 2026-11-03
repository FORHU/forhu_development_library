---
title: Map v2 — app_v2 look, stays & golf pins, airport → hub, map bug fixes
status: done
updated: 2026-11-03
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Map v2 — app_v2 look, stays & golf pins, airport → hub, map bug fixes

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/map-v2.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Created issue `cheapest-go-mobile#14` on board 17 (`In progress`, Size L, `enhancement`) and branch `feat/map-v2` from `origin/staging` (`2c6c2df`) (rmValdez, 2026-11-03)
  - Ran `staging` on the Realme C21Y and read `lib/features/map/`. Bugs found: (1) flight tracker frozen (HUD reads `_flightProgressController.value` in `build` with nothing rebuilding on tick; no plane on the map); (2) "Explore Hotels & Golf at <SIN>" only moves the camera, never opens the hub; (3) the hub sheet and the tracker HUD cover the pin the camera centres on; (4) hub sheet sits `bottom: 84` inside a Scaffold body that already ends above the nav, leaving a dead gap; (5) map stays dark when the app is light (own `mapThemeMode` setting in Profile); (6) the map has its own 8-hub dataset (`kGlobalDestinationHubs`, incl. HND/DXB/LHR/JFK) that doesn't match `TravelCatalog`'s airports; (7) CRK and MNL pins and labels overlap; (8) three animation controllers repeat forever though only the headless test painter uses them (rmValdez, 2026-11-03)
  - User chose: fix all 8; map follows the app theme (Profile's map theme setting removed); map uses the catalogue's 10 arrival airports (rmValdez, 2026-11-03)
  - Rebuilt the map on `TravelCatalog`: `Airport.latitude/longitude` added; `map_models.dart` now places stays/courses around their airport (mock bearing from the id, distance from `distanceKm` / drive time), builds tracked flights from catalogue non-stop offers into arrival airports, and `flightsInto()` for the sheet; old 8-hub dataset, `MapThemeMode`, `MapTierToggle` and the three always-on animation controllers removed (rmValdez, 2026-11-03)
  - Map view: light/dark Mapbox styles from the app theme; airport pins on top; sheet tabs Overview / Stays / Golf / Flights in drive the pins and camera (camera padding keeps the selected pin above the sheet; zoom fits the places); place preview → hotel detail or golf tee times; airport hub button; flights in → flight checkout; tracker clock runs only while tracking (60× time-lapse, plane moves every 500 ms), panel at the bottom, "Stays & golf near X" switches to that airport; annotation updates serialized; Mapbox logo/attribution moved top-left; airport hub photo sets the airport before opening the map (rmValdez, 2026-11-03)
  - Checks: `flutter analyze` no issues, `validate_architecture` 0 violations, `flutter test` 51/51 passed (new map tests: models, sheet, tracker, map tab booking and tracker hand-over) (rmValdez, 2026-11-03)
  - Realme C21Y, light and dark: overview, Stays tab, place preview, live tracker moving, hand-over to MNL checked by screenshots (rmValdez, 2026-11-03)
  - Per the user, flights, hotels and golf show on the map at every level: zoomed out, every airport's stay/golf pins, the two cheapest routes from abroad into each, and a swipeable card per airport (stays, golf, lowest rate); the airport Overview tab also draws its routes in. Sample Live flights hidden in release builds (`SHOW_DEMO_FLIGHTS`) (rmValdez, 2026-11-03)
  - User signed off on the Realme C21Y. Final checks: `flutter analyze` no issues, `validate_architecture` 0 violations, `flutter test` 52/52 passed. Committed `4ea22d8`, pushed, opened [PR #15](https://github.com/FORHU/cheapest-go-mobile/pull/15) to `staging` with `Closes #14`; CI `Validate` passed (rmValdez, 2026-11-03)
- **Next steps:**
  1. A reviewer merges [PR #15](https://github.com/FORHU/cheapest-go-mobile/pull/15) (manual); confirm #14 closes.
  2. Open question from the user: the route lines have no legend. Add a "Flights in" legend, or draw routes only on the Flights in tab (decide in the follow-up).
  3. Follow-up: [Track my flight](track-my-flight.md) (`cheapest-go-mobile#16`).
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapest-go-mobile`: `feat/map-v2` (pushed, HEAD `4ea22d8`), working tree clean, PR #15 open (awaiting review), CI passed
- **Issues:** `cheapest-go-mobile#14` (https://github.com/FORHU/cheapest-go-mobile/issues/14), board status `Done`; closes when PR #15 merges
- **Blockers and open questions:** None. Known limits: stay/golf pins sit on a mock bearing, so some land in water until the catalogue has real coordinates; Mapbox fonts have no ₱ glyph, so the selected pin's label shows the bare number.
- **Last verified:** 2026-11-03

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

The Map tab was left out of the v2 redesign ([v2 redesign task](v2-airport-golf-redesign.md)). Bring it in line with the rest of the app and make it a way into stays and golf.

## Affected repositories

- `cheapest-go-mobile`: map feature UI, theme use, catalogue pins, routing to the airport hub, tests.

## Requirements

- **In scope:** v2 light/dark look for the map; hotel and golf pins from the mock catalogue near arrival airports with a booking sheet; airport tap → airport hub; confirmed map bug fixes.
- **Out of scope:** live API data (the catalogue stays mock); changes to other tabs beyond the links the map needs.

## Acceptance criteria

See issue #14: map matches app_v2 in light and dark; hotel and golf pins near arrival airports, booking from the map adds to Trips; airport tap opens the hub; confirmed bugs fixed and tested where possible; checks pass.

## Testing requirements

`dart run tools/validate_architecture.dart`, `flutter analyze`, `flutter test`, Android debug build; on-device check on the Realme C21Y in light and dark.
