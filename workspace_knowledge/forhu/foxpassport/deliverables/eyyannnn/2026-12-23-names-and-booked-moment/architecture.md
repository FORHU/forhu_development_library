---
title: Names and booked moment, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

- **Names:** text only, in `lib/l10n/app_en.arb`. Where one screen serves both a package and a venue booking (`booking_flow_page.dart`, `booking_result_views.dart`), a `...Host` variant is picked when `selection.package?.hostId` is set. Foxer-side strings (spaces, roles, public requests) keep Supplier, Event Foxer and Mayor, as in `roles-and-relationships.md`.
- **Booked moment:** `BookedCheck` (shared widget) paints the circle, the tick (path drawn by progress) and a fading ring from one 900 ms controller; `HapticFeedback.lightImpact` fires once when the tick starts. `MediaQuery.disableAnimationsOf` shows it finished. Used by `BookingConfirmedView`, `ItemBookedView` and `showPaymentSuccessDialog`.
- **Collisions:** `item_booking_page.dart` is also changed by #769 (the booked screen buttons) and `itemPassSupplierCancelled` by #770 (same new text); whichever merges second merges `staging` in.
