---
title: Listing card contrast (app#376) — architecture
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Listing card contrast (app#376) — architecture

## How it works today

The app is dark-first. Light mode swaps `--color-white` and `--color-black` in `src/app/globals.css`, so every `bg-white/N`, `border-white/N` and `text-white/N` turns into ink on the light canvas.

- **Venues Map list** (`features/venue/components/VenuesMapPageClient.tsx`, `VenueListCard`): `bg-white/5` + `border-white/10`. On light that is a 5% grey wash with a 10% hairline, so the cards blend into the `#FAFAF9` canvas. On dark it is about `#17181B` on `#0B0C0F`.
- **Category badge** ("INDOOR"): raw `CATEGORY_COLORS` hex (`#C4E85A`) as text on a 12% tint of the same hue, about 1.3:1 on white.
- **"Live Viewport" pill:** `text-accent/60`. Secondary text uses `text-white/30`–`/50`.
- **Other public listing cards** each use a different surface: `/packages` `PackageCard` (`bg-surface border-white/10`), `/wishlists` (`bg-surface`), `/search` provider rows (`bg-white/3`), and `/search` Foxer cards (`glass-card`).

## Change (app only)

1. **Listing tokens** in `globals.css`, following the `--canvas`/`--surface` pattern: `--color-listing`, `--color-listing-hover`, `--color-listing-edge`, `--color-listing-edge-hover`.
   - Dark: `#1C1F26` / `#22252D`, edge white 14% / 26%.
   - Light: white cards, edge ink 16% / 30%.

   Recipe: `bg-listing border border-listing-edge shadow-sm hover:bg-listing-hover hover:border-listing-edge-hover`. The selected state uses `--accent-text`, which is dark lime on light.
2. **`categoryBadgeStyle()`** next to `CATEGORY_COLORS` in `shared/components/ui/VenuesMap.tsx`. The text mixes ink in through `--category-ink-mix` (0% dark, 62% light), the same approach as `roleTextColor()`. Tint and border are `color-mix` percentages. `CATEGORY_COLORS` stays raw hex, because Mapbox pins need literals.
3. **Map page:** recipe on cards, skeleton and empty state. Badge helper on the list and detail cards. Secondary text one step stronger. Live Viewport pill uses full `text-accent`.
4. **`/packages`, `/wishlists`, `/search`:** recipe on the card surfaces.

## Collisions and integration

- Open PR #374 (maps list scroll position, app#363) touches `VenuesMapPageClient.tsx` scroll logic, not card classes. Merge conflicts, if any, are trivial.
- `glass-card` is used elsewhere and is left unchanged; only the Foxer card stops using it.
- Out of scope: `VenueCard`/`EventCard` on `/categories` (`bg-white` is already pinned white in light mode), the landing `ListingCard`, the admin map, and the mobile wishlist photo cards.
- No API, caching or auth impact.
