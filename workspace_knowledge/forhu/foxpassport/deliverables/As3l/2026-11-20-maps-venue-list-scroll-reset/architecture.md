---
title: Maps page venue list stops jumping to the top (app#363) — architecture
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Maps page venue list stops jumping to the top (app#363) — architecture

## How it works today

`VenuesMapPageClient.tsx` shows the list (12 per page) next to `VenuesMap.tsx` (mapbox-gl 3). Four things reset the list:

1. **Auto-pagination:** an IntersectionObserver on a sentinel at the bottom of the list calls `handlePageChange(page + 1)`. That replaces the list with the next page and calls `scrollTo({ top: 0 })`. So just reaching the bottom jumps you back to the top.
2. **Selection moves the camera:** selecting a card or pin sets `selectedVenueId`, and `VenuesMap` flies to that venue (zoom 15). Deselecting flies back to the start. Each move ends in `moveend` → `emitBounds` → `onViewportChange` → `handleViewportChange`, which refetches page 1 for the new bounds and scrolls to the top.
3. **Resize:** mapbox's `resize()` (window resize, or the map showing up after the mobile toggle) also fires `moveend`, with the same result.
4. **Mobile toggle:** the list is hidden with `display:none` while the map is showing, so the browser drops its scroll position.

Two pagination bugs:

- **Near me:** `fetchVenuesNear` returns every match. All of them go into the list, but `totalCount` still enables Previous/Next, and those fetch *viewport* venues.
- **Searched location:** page 1 is fetched with the location's bounds, but Previous/Next use the live `currentBounds`.

## Change (app only)

- **`VenuesMap.tsx`:**
  - `onViewportChange(bounds, { reason })`, where `reason` is `"user" | "selection" | "resize"`.
  - `flyToVenue` / `flyToInitial` tag their camera moves with mapbox event data `{ fpReason: "selection" }`.
  - A `resize` listener marks the next `moveend` as `"resize"`.
  - Cluster and building zooms stay `"user"`.
- **`VenuesMapPageClient.tsx`:**
  - Remove the sentinel and its observer. Previous/Next are the only way to change pages.
  - Ignore moves that aren't `"user"`.
  - `listBoundsRef` remembers the bounds page 1 was fetched with (the location's or the viewport's), and Previous/Next use them.
  - A page response that arrives after a newer viewport fetch is discarded.
  - Near me pages on the client from the stored result (12 per page) and doesn't fetch.
  - The list's `scrollTop` is kept in a ref and restored when switching back to the list on mobile.

## Collisions and integration

- No open app PR touches `VenuesMap.tsx` or `VenuesMapPageClient.tsx` (checked 2026-11-20).
- `onViewportChange` has one consumer (this page). The new argument is optional.
- **Caching and auth:** no change. The client-side fetches are the same calls.

```mermaid
flowchart LR
  P[User pans/zooms] -->|reason: user| H[handleViewportChange: page 1 + scroll top]
  S[Venue selected / closed] -->|reason: selection| X[ignored]
  R[Map resized] -->|reason: resize| X
  N[Prev / Next click] --> G[handlePageChange with listBoundsRef or near-me slice]
```
