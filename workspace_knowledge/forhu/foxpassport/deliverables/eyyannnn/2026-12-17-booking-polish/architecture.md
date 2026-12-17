---
title: Booking polish Architecture
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Booking polish: architecture

Small presentation changes in `fox-passport-republic-mobile` (mobile#693), from a check of the
"Events booking" page of the design canvas "FoxPassport: Home with reels (Copy)" against the app.

## Scope

All in `lib/features/booking/presentation/` and `lib/l10n/app_en.arb`. No API, model or route changes.

| Change | Where |
|---|---|
| "You're booked" points to the Bookings tab (was "Tickets tab") | `bookBookedSub` string |
| "Waiting for Suppliers": main button "See it in Bookings" (no ticket exists yet) | `BookingAwaitingSuppliersView` |
| "You're booked": "Invite guests" opens `BookingGuestsPage(bookingId)` from `lib/shared/guests` | `BookingConfirmedView`, `BookingFlowPage` |
| Pay step: "Secured by Stripe" badge, "See the breakdown" (back to Review), "Card only for now." | `_Pay` in `booking_flow_page.dart` |

## Collision analysis

- Feature isolation: `booking` already imports `lib/shared/guests`; nothing new across features.
- PR #690 (auth) touches other files; no overlap.

## Checked and left out

Need API data (separate issue): start times, Supplier availability, fee lines, per-Supplier
status, the "Needs you" card, waitlist position, friends going, the package reel.
Not true in the app today: "You can change this later" (no way to change who can come after
booking) and "guests, including you" (the count does not include the person booking).
The step counter ("n of 4") and the notes box already exist.
