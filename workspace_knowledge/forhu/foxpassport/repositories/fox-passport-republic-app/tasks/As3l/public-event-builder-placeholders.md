---
title: Public event page shows builder-only placeholders
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Public event page shows builder-only placeholders

## Status and resume point

- **State:** done (merged into `staging`: `app#234` (2026-11-06); archived by rmValdez, 2026-12-10)
- **Done so far:** Found the root cause, created issue #233 (board 29: In progress, Size XS), and branched `fix/public-event-builder-placeholders` from `origin/staging` (`dbf5cd65`) (As3l, 2026-11-06)
- **Done so far (2):** `EventVenueOverview` has a new `isPreview` prop and `EventDetailView` passes it in. On the public page:
  - With no coordinates, the section shows the heading and city only. With no city either, it is hidden.
  - An empty description block and an empty Event Info column are hidden.
  - `0` now counts as a coordinate, and `maxAttendees` 0 no longer renders "0".

  Sections are joined by dividers, so hiding one leaves no stray divider. Added `__tests__/EventVenueOverview.test.tsx` (7 tests). type-check, lint, validate and test (679/679) passed. `/code-reviewer`: pass, no blockers (As3l, 2026-11-06)
- **Done so far (3):** The user chose a geocoded approximate map over seed changes. Events without coordinates now show the city's area.
  - New `_hooks/useApproximateMapCenter.ts` turns the template's country name into an ISO code through the shared `["geo","countries"]` query, then calls `mapboxGeocode(city, state)` with `country=`.
  - `EventDetailView` uses exact coordinates when it has them, and this lookup otherwise.
  - `LocationMap` gets `approximate`: no pin, zoom 11.
  - The `EventVenueOverview` badge reads "Approximate area · exact location provided after booking".
  - The country filter is required. Without it, "La Union" resolved to El Salvador. With `country=ph`, all 13 seed cities land in the right city or province (checked against Mapbox with the local token).
  - validate, lint, type-check, test (686/686) and build passed (As3l, 2026-11-06)
- **Done so far (4):** `/code-reviewer`: pass, no blockers. Note: the lookup also runs on the mobile layout, which has no map; that costs one cached request. Added the approximate-map criteria to issue #233. Committed `fix(event): show the area map, not a builder hint, on public event pages`, pushed, and opened PR #234 to `staging` (https://github.com/FORHU/fox-passport-republic-app/pull/234, Closes #233). CI "Lint, Build & Test" passed (As3l, 2026-11-06)
- **Next steps:**
  1. Visual check: on dev after merge, or locally with `pnpm dev` on the PR branch:
     - The Cebu seed event shows a Cebu City map with no pin and the "Approximate area" badge.
     - An event with a venue pin shows a pinned map.
  2. Owner reviews and merges PR #234.
  3. Once it is merged into `staging` (which closes #233), mark this task done and set the board to `Dev - Done`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/public-event-builder-placeholders`, pushed, clean
- **Issues:** `fox-passport-republic-app#233` (https://github.com/FORHU/fox-passport-republic-app/issues/233), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

QA (Medium): on `dev.foxpassport.com/event/seed-template-bulk-wedding-cebu-4`, the "Where you'll be" section shows the builder hint "Set a location in the builder to show the map" to public visitors. Expected: a map, or the section hidden.

## Affected repositories

- `fox-passport-republic-app`: public event detail page (`src/app/event/[eventId]/`)

## Requirements

- **Root cause:** `useEventDetail` takes `mapLat/mapLng` from the first venue, falling back to the template's `lat/lng`. The seed template has a city but no coordinates. `EventVenueOverview` shows the builder hint in its no-coordinates branch to everyone, because it never receives `isPreview`, which `EventDetailView` already has from `?preview=1`. The same component also shows "No description added yet." and "No details set yet." to the public.
- **In scope:** this is the user's decision.
  - On the public page, a city without coordinates shows the heading and city with no box.
  - With no city and no coordinates, the section is hidden.
  - On the public page, the empty description block and the empty Event Info column are hidden.
  - Builder preview keeps all three hints.
  - Fix `mapLat && mapLng` so a `0` coordinate counts as present.
- **Out of scope:** adding coordinates to seed data (possible follow-up); geocoding a city into a map.

## Acceptance criteria

See issue #233.

## Testing requirements

Localized change: `pnpm type-check`, `pnpm lint`, and a new `EventVenueOverview` test plus `pnpm test`. Record the build as skipped, with the reason.

## QA outcomes

- `pnpm type-check`: passed
- `pnpm lint`: passed
- `pnpm validate`: passed
- `pnpm test`: passed (95 files, 686 tests, including 14 new)
- `pnpm build`: passed. It was rerun because the shared `LocationMap` changed.
- PR #234 CI "Lint, Build & Test": passed (2m57s)
- Manual browser check: pending (user)
