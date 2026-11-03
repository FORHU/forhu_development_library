---
title: Map zoom-adaptive markers and spiderfying for overlapping places
status: done
updated: 2026-11-03
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Map zoom-adaptive markers and spiderfying for overlapping places

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapest-go-mobile/tasks/rmValdez/map-spiderfy-and-zoom-markers.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Evaluated Mapbox clustering vs individual markers and spiderfying; aligned on zoom-adaptive pin sizing and radial spiderfying on collision tap (rmValdez, 2026-11-03)
  - Created GitHub issue [cheapest-go-mobile#28](https://github.com/FORHU/cheapest-go-mobile/issues/28) on Project Board 17 (rmValdez, 2026-11-03)
  - Created task branch `feat/map-spiderfy-and-zoom-markers` from `origin/staging` in `active_workspace/cheapest-go-mobile` (rmValdez, 2026-11-03)
  - Implemented pure Dart trigonometry spiderfying model and collision detection in `lib/features/map/models/map_models.dart` (`SpiderGroup`, `SpiderfiedPlace`, `findOverlappingPlaces`, `createSpiderGroup`) keeping underlying catalog coordinates strictly pure (rmValdez, 2026-11-03)
  - Implemented zoom-adaptive hierarchy and on-tap spiderfying in `lib/features/map/views/map_view.dart`:
    - Far zoom / globe (0–5.5): subtle mini-dots (`circleRadius: 3.5`, `strokeWidth: 0.8`) and clean IATA airport pill badges; no oversized cluster bubbles.
    - Regional / hub zoom (6–10.5): individual category pins (hotels blue, golf green, flights orange) with uniform 24dp sizing.
    - On-tap collision fan-out: overlapping pins (< 2.5 km) fan out radially with thin connecting hairline legs and anchor dot, allowing individual place selection without camera jumps.
    - Close zoom / selected place: scaled-up pin (`circleRadius: 11`, 3dp glow stroke) with price badge.
  - Updated `_MapCanvasPainter` in `map_view.dart` to support test canvas rendering of spider legs, anchors, and places (rmValdez, 2026-11-03)
  - Added unit and widget tests in `test/features/map/map_feature_test.dart` verifying overlap detection, radial distribution, coordinate preservation, and spider fan interaction (rmValdez, 2026-11-03)
  - Built debug APK and verified live on Realme RMX3231 physical phone (rmValdez, 2026-11-03)
  - Verified: `validate_architecture.dart` (0 violations), `flutter analyze` (0 issues), `flutter test` (all 77 tests pass) (rmValdez, 2026-11-03)
  - Opened [PR #29](https://github.com/FORHU/cheapest-go-mobile/pull/29) (`Closes #28`), CI `Validate` passed (rmValdez, 2026-11-03)
  - Updated issue #28 to `Done` on Project Board 17 (rmValdez, 2026-11-03)
- **Next steps:** Review and merge [PR #29](https://github.com/FORHU/cheapest-go-mobile/pull/29) on GitHub into `staging`.
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace` (integrated into `staging` via PR #90); `cheapest-go-mobile`: `feat/map-spiderfy-and-zoom-markers` ([PR #29](https://github.com/FORHU/cheapest-go-mobile/pull/29))
- **Issues:** `cheapest-go-mobile#28` (https://github.com/FORHU/cheapest-go-mobile/issues/28), board status `Done`
- **Blockers and open questions:** None
- **Last verified:** 2026-11-03

## Objective

Enhance the interactive Mapbox map in `cheapest-go-mobile` with a zoom-adaptive marker hierarchy and on-tap spiderfying for overlapping places, eliminating oversized cluster bubbles when zoomed out and allowing travelers to cleanly select individual hotels, golf courses, and airport hubs without violent camera jumps.

## Affected repositories

- `cheapest-go-mobile`: map feature UI, models, annotation clustering/spiderfying logic, tests.

## Requirements

- **In scope:**
  - Zoom-adaptive marker hierarchy:
    - *Far Zoom (Globe 0–5.5):* Subtle mini-dots and clean 3-letter IATA airport badges; zero oversized cluster bubbles dominating the globe.
    - *Mid Zoom (Regional 6–10.5):* Individual category markers with uniform 24dp sizing (hotels blue, golf green, flights orange).
    - *Close Zoom (11–14.5):* Full pins with price tags and selected pin scaling (1.2× glow ring).
  - Spiderfying for overlapping places:
    - If 2+ pins overlap (< 2.5 km distance) and the user taps them, fan them out radially in a circular fan with hairline connecting legs to the center point.
    - Selecting a fanned-out place highlights it, opens its preview card/sheet, and updates bottom sheet synchronization.
    - Tapping outside or clearing selection collapses the spiderfied fan.
  - Coordinate integrity:
    - Visual offsets apply strictly to the rendering annotation layer; underlying catalog latitude/longitude coordinates remain pure.
- **Out of scope:**
  - Modifying mock catalog data or booking checkout logic.

## Acceptance criteria

- [x] At far zoom (globe), no large cluster bubbles; subtle dots and airport codes only.
- [x] At medium/close zoom, distinct category pins render cleanly.
- [x] Tapping overlapping pins fans them out radially with connecting lines and allows tapping individual places.
- [x] Tapping outside or clearing collapses the spiderfied fan.
- [x] `validate_architecture.dart`: 0 violations
- [x] `flutter analyze`: 0 issues
- [x] `flutter test`: all tests pass

## Testing requirements

- `dart run tools/validate_architecture.dart`
- `flutter analyze`
- `flutter test`
