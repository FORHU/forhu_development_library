---
title: Coverage area instead of a venue radius, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Coverage area instead of a venue radius: architecture (mobile#498)

## API (api#535)

- `enum VenueCoverage { local municipal city province national international }` and `Venue.coverageArea VenueCoverage?`.
- Migration `20261127150000_venue_coverage_area`: create type, add a nullable column. Additive; existing rows stay null.
- Joi on create and update (`null` clears it on update); types in controller, service and repository. The service already spreads the rest of the data into the repository, and the row is returned in full.

## Mobile (mobile#555)

- `lib/shared/venues/coverage_area.dart`: the codes, labels and hints, shared by the studio and the public page.
- `CoverageAreaChoice` replaces the radius slider on the Location step.
- `VenueDraft.coverageArea`; `toJson` sends `lat`/`lng` from the pin and no `boundary`. `overlapping` is now empty, because the server checks overlap only when a boundary is sent.
- `ServiceAreaMap.radiusMeters` is optional (no circle). Public `VenueDetail.coverageArea` shows under Good to know.

## Collisions

- Mobile merges cleanly with #540 and #546 to #553: the import lines #553 adds and the `boundary` getter #551 relies on were left alone.
- api#535 must merge before mobile#555.
