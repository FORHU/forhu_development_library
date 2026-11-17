---
title: Wishlists page uses the default header — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Wishlists page uses the default header — architecture

Task: [wishlists-default-header](../../../tasks/As3l/wishlists-default-header.md) · Issue: fox-passport-republic-app#310

## Cause

`src/app/wishlists/page.tsx` renders `MobileWishlistView` below `lg` and `WishlistsClient` from `lg` up. Neither one renders the shared `LandingHeader`:

- `WishlistsClient.tsx` has its own fixed `<header>` (BackButton + "Saved").
- `MobileWishlistView.tsx` has its own fixed bar at `top: 62` (logo, BackButton, "Saved"). The 62px offset is left over from a removed global mobile bar. Because `LandingHeader` is missing, the page also has no `MobileBottomNav`.

## Design

- `page.tsx` renders `<LandingHeader />` once, above both views, wrapped in `min-h-screen bg-canvas font-body`, the same as `src/app/booking/page.tsx`.
  - It is imported from `@/shared/components/layout/LandingHeader`, where #337 moved it.
  - `LandingHeader` takes no props here, so the page stays a server component.
- Each view drops its own header and starts with an `h1` "Wishlists" in the `/booking` heading style (`font-landing-display text-5xl leading-[0.9]`, plus `sm:text-6xl lg:text-7xl` on desktop).
- The content clears the fixed header (56px mobile / 104px desktop):
  - desktop `pt-24 sm:pt-36`, matching `BookingListClient`;
  - mobile `paddingTop: 96`.
  - The mobile grid keeps 112px of bottom padding for the bottom nav.
- Copy:
  - empty state: "Your wishlist is empty" / "Tap the heart on a venue or event to add it to your wishlist.";
  - heart button label: "Remove from wishlist";
  - card with no name: "Untitled".

## Collision analysis

- Stacked on `fix/default-header-notifications-booking` (#337 → #336). Those PRs don't touch the wishlist files. This change relies on #337's move of `LandingHeader` to `shared/components/layout`.
- The architecture validator allows `app/` and `features/wishlist` to import from `shared/` (`pnpm validate` passes).
- The `requireAuth` guard in `layout.tsx` is unchanged. No caching, API, or auth impact: favorites are still fetched on the client by `useFavorites`.
