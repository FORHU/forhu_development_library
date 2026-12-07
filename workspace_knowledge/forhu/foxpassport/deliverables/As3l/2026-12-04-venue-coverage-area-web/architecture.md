---
title: Venue coverage area on the web Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Venue coverage area on the web Feature Architecture

Feature in `fox-passport-republic-app` on branch `feat/venue-coverage-area-web`, created from `origin/staging` at `40f09cb7`. No issue is linked; the developer chose not to create one. This brings the web up to mobile, which shipped the feature in mobile#498 (closed 2026-12-01). The API side is api#535, merged 2026-11-27.

## 1. Overview and objective

Venue create and edit offer six coverage areas. The owner picks one at most, and can leave it empty. The public venue page shows the choice. On mobile this choice replaced the drawn area. On the web, shape drawing was already removed (`a6938e67`, 2026-11-23).

| `coverageArea` | Label | Hint |
|---|---|---|
| `local` | Local | Within the immediate locality or barangay. |
| `municipal` | Municipal | Within the municipality or town. |
| `city` | City-wide | Throughout the city. |
| `province` | Province-wide | Across the entire province. |
| `national` | National | Throughout the country. |
| `international` | International | Across more than one country. |

The labels and hints match mobile's `app_en.arb` word for word.

## 2. Existing state (verified 2026-12-04 on `origin/staging`)

- **API, no change needed:**
  - Migration `20261127150000_venue_coverage_area` adds the `VenueCoverage` enum and a `venues.coverageArea` column that can be null.
  - `POST /venues/create` and `PUT /venues/:id` check `coverageArea` with Joi: one of the six values, `null` to clear it, or left out. `boundary` is still accepted.
  - `findVenueById` and the full venue list (`fetchVenuesByHostId`) use Prisma `include`, so they return `coverageArea`. The lightweight map list does not return it.
  - Covered by `tests/venue.coverage-area.spec.ts`.
- **Web, missing:** `coverageArea` appears nowhere in the code. `VenuePolygonMapPicker.tsx` is no longer imported anywhere. `boundary` is still loaded, sent back unchanged on save, and drawn on the maps.

## 3. Design

- `features/venue/data/venueBuilderData.ts`: `VENUE_COVERAGE_AREAS`, the `CoverageArea` type, `COVERAGE_AREA_LABELS` and `COVERAGE_AREA_HINTS`.
- `features/venue/components/venue-builder/CoverageAreaPicker.tsx` (new):
  - A grid of option cards: 2 columns on small screens, 3 on wider ones.
  - It is a `radiogroup`: arrow keys move the choice, and Tab reaches only one card at a time (roving tabindex).
  - Once a choice is made, a Clear button sets it back to `null`.
- `useVenueBuilderStore`: holds `coverageArea` (default `null`) and has a `setCoverageArea` setter.
- `VenueDetailsForm` renders the picker under the location map preview. `VenueCreationClient` and `VenueEditClient` pass it the store's value and setter.
- Saving:
  - **Create:** `useVenueBuilder` adds `coverageArea` to the draft and publish payloads only when one is set.
  - **Edit:** `useHostVenueEdit` fills the store with the saved value on load and always sends `coverageArea`, so a cleared choice is saved as `null`.
- **Public page:** `VenueDetailClient` adds a highlights row "Serves: {label}" with the hint underneath. The row is hidden when no area is set.

## 4. Collision analysis

- `boundary` is unchanged everywhere: in state, in payloads, and on `LocationMap`, `VenuesMap`, the admin maps and `fetchVenuesNear`.
- The form props grow by two optional props. Every caller of `VenueDetailsForm` is updated.
- No routing, caching or auth change. The public venue page already reads the API through `normalizeVenue`, which keeps every field.

## 5. Known limits

- Deleting the unused `VenuePolygonMapPicker.tsx` and `fetchReferenceBoundaries` is left for a separate cleanup.
- Search and maps do not filter by coverage area yet. Mobile doesn't either.
