---
title: Default header on Notifications and booking/checkout — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Default header on Notifications and booking/checkout — architecture

Task: [default-header-notifications-booking](../../../tasks/As3l/default-header-notifications-booking.md) · Issues: fox-passport-republic-app#309, #315

## Cause

- `/notifications` and the booking/checkout flow each render a hard-coded copy of an older header (`<header className="fixed top-6 …">` with `glass-panel rounded-full px-6 h-20`). It has Explore / Bookings (/ Notifications) tabs and a bare avatar that opens the dashboard.
- The rest of the app uses `LandingHeader`, which shows `APP_NAV` tabs, `NotificationBell` and `UserMenuButton`, and renders `MobileBottomNav`.
- `LandingHeader` lives in `features/landing`. `tools/validate-architecture.mjs` blocks one feature from importing another, so `features/booking/*` and `features/notifications/*` couldn't use it, and the markup was copied instead.

## Design

- **Move** `LandingHeader.tsx` to `src/shared/components/layout/LandingHeader.tsx`, next to `UserMenuButton`, `NotificationBell` and `MobileBottomNav`. All its imports are already `@/shared/...`, so the shared-layer rule (no imports from features or app) still holds.
- **Re-export** from the old path (`features/landing/components/sections/LandingHeader.tsx`). The 27 existing importers and the tests' `vi.mock` keep working.
- **Replace** the copied `<header>` with `<LandingHeader />` in these 11 files:
  - `NotificationListClient`
  - `app/booking/_components/{Asset,Service,Venue}BookingClient`
  - `features/booking/components/{Checkout,CheckoutSuccess,ItemCheckout,ItemSuccess,VenueBookingSuccess,VenueCheckout,VenueRequestPending}Client`
- **Clearance:** `main` becomes `pt-20 sm:pt-32`, the same as `/search`. The `LandingHeader` bar sits about 56px from the top on mobile and about 104px from `sm` up. `pb-28 sm:pb-20` stays, which keeps content clear of `MobileBottomNav`.
- **Checkout:** uses the full default header. No minimal variant (the user's choice).

## Collision analysis

- `CheckoutSuccessClient` is desktop-only (`CheckoutSuccessRouter` → `hidden lg:block`). Phones get `MobileBookingSuccess`, which has its own nav bar, and that is unchanged.
- These still have the old header and are out of scope (follow-up): `FulfillmentPassClient`, `WriteReviewClient`, `MatchConfig`, `PassportStampsClient`.
- Stacked on `fix/profile-activity-media-grid` (app#336). None of these files are touched by that stack.
