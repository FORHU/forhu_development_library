---
title: Venue price unit is consistent; single-photo gallery fills its space
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Venue price unit is consistent; single-photo gallery fills its space

## Status and resume point

- **State:** done (merged into `staging`: `library#119` (2026-11-09), `app#254` (2026-11-09), `app#119` (2026-10-20); archived by rmValdez, 2026-12-10)
- **Done so far:** issue #253 created and set to In progress; branch created from `origin/staging` (As3l, 2026-11-09); `venueRateUnit` helper used on the map list/detail card, booking widget, both mobile bars and booking page; gallery cells sized by photo count; tests added; checks pass; verified in the running app (As3l, 2026-11-09)
- **Next steps:** owner review of app PR #254; if #252 merges first, merge `staging` into this branch and resolve the small conflict in `BookingWidget.tsx` / `VenueDetailClient.tsx`
- **Working branches:** library: `docs/As3l-foxpassport-workspace` ([PR #119](https://github.com/FORHU/forhu_development_library/pull/119), merged into `staging`); `fox-passport-republic-app`: `fix/venue-price-unit-gallery` (pushed, working tree clean; [PR #254](https://github.com/FORHU/fox-passport-republic-app/pull/254), Open (awaiting review), CI "Lint, Build & Test" pass)
- **Issues:** `fox-passport-republic-app#253` (https://github.com/FORHU/fox-passport-republic-app/issues/253), board status `Dev - Done`
- **Blockers and open questions:** `fix/venue-rating-new-badge` (unmerged) also edits `BookingWidget.tsx` and `VenueDetailClient.tsx`; expect a small merge conflict in whichever lands second.
- **Last verified:** 2026-12-10

## Objective

Two Low QA fails: (1) `/venues/map` shows "/night" but the venue page shows "/ day" for the same venue; (2) a venue with one photo leaves empty dark space in the gallery.

## Affected repositories

- `fox-passport-republic-app`: venue map cards, venue detail page, booking page, gallery grid

## Requirements

- **In scope:** one unit for a venue everywhere, read from its `billingRate` (`hourly`→hr, `nightly`→night, `weekly`→week, `monthly`→month, else day); gallery cells sized by photo count (1–4), 5+ unchanged.
- **Out of scope:** wishlist "/night" suffix; unused `MobileVenueDetail.tsx`.

## Acceptance criteria

- Map list, map detail card, booking widget, both mobile bars and the booking page show the same unit.
- One photo fills the whole gallery area; 2–4 photos leave no empty cells; 5+ unchanged.
- type-check, lint and tests pass.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm test` (localized change; validate/build skipped with reason).

## Implementation notes

- Unit helper: `src/features/venue/helpers/rateUnit.ts`.
- Map venues are raw API objects; detail venues go through `normalizeVenue` (`src/shared/lib/server/data.ts`), which spreads `...v`, so `billingRate` reaches both.

## QA outcomes

- `pnpm type-check`: passed.
- `pnpm exec eslint src/features/venue src/app/booking/_components/VenueBookingClient.tsx`: passed (0 errors; 9 existing warnings in untouched venue-builder files).
- `pnpm validate`: passed.
- `pnpm test`: passed (108 files, 759 tests), including new `rateUnit.test.ts` (6) and `VenueGalleryGrid.test.tsx` (4).
- `pnpm build`: skipped (localized component change).
- Running app (localhost:6001, local API): Partner Tagaytay Villa is `daily` with 1 photo. `/venues/map` renders "/day" (no "/night"); `/venues/seed-venue-partner-villa-tagaytay` renders "day" in the booking widget and both mobile bars, and one gallery cell spanning `col-span-4 row-span-2`. Checked from server-rendered HTML, not a screenshot.

## Known limitations

- `VenueBookingClient` charges a venue with an unknown or `nightly` rate once, not once per day (existing behaviour; every current venue is `daily`, and the app schema has no `nightly` option).
- Wishlist cards still say "/night" for non-hourly venues (separate page, out of scope).
- `fix/venue-rating-new-badge` also edits `BookingWidget.tsx` and `VenueDetailClient.tsx`; expect a small conflict in whichever PR merges second.

## Permanent documentation updated

None yet.
