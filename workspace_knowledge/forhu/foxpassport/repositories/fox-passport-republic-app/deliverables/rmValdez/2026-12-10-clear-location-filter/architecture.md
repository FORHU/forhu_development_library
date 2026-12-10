---
title: Clear location filter on search and packages (api#182) Architecture
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Clear location filter on search and packages (api#182) Architecture

Addresses [fox-passport-republic-api#182](https://github.com/FORHU/fox-passport-republic-api/issues/182): allow users to clear an applied location filter with one click without resetting unrelated filters (`q`, `category`, `specialty`, `maxPrice`, `startDate`) and update results immediately without a page reload.

## 1. Where Location Filters Live on `staging`

1. **`/search` (`src/features/search/components/SearchFilters.tsx`):** The `Location` fieldset (`country`, `city`, plus legacy URL params `label`, `lat`, `lng`) currently only has a global `"Clear search and filters"` button at the bottom that wipes every filter. Adding a `"Clear"` button inside the `Location` header (visible only when `country || city` is active) clears only the location params while preserving `q`, `category`, `specialty`, and `maxPrice`.
2. **`/` & `/packages` (`src/features/landing/journey/booking.tsx` & `PackageResults.tsx`):** `HeroSearch`'s `When` field has a `Clear` button, while `Where` (`Any city`) has none; and `PackageResults` shows `"<Kind> in <City>"` with no one-click way to clear only the city filter while preserving `category` and `startDate`.

## 2. Design

- **`SearchFilters.tsx`:** Render a `"Clear"` button (`aria-label="Clear location filter"`) next to the `Location` legend only when `country || city` is set. Clicking it calls `updateParams({ country: undefined, city: undefined, label: undefined, lat: undefined, lng: undefined })`.
- **`HeroSearch` (`booking.tsx`):** Render a clear (`×`) button (`aria-label="Clear city"`) inside the `Where` input when `where.trim()` is non-empty. Clicking it sets `where` to `""` and calls an optional `onClearCity?.()` callback.
- **`PackageResults.tsx`:** When `city` is set, display a `"Clear location"` pill button next to the search summary (and pass `onClearCity` to `HeroSearch`) that deletes `city` and `label` from `URLSearchParams` and navigates to `/packages?...` with `category` and `startDate` preserved, updating results immediately.
