---
title: Booking polish Deliverables & Execution Plan
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Booking polish: deliverables and plan

1. Strings: fix `bookBookedSub`; add `bookSeeInBookings`, `bookInviteGuests`, `bookSecuredByStripe`, `bookSeeBreakdown`, `bookCardOnly`.
2. Waiting for Suppliers: primary button reads "See it in Bookings".
3. You're booked: "Invite guests" button opening the booking's guest list (not for sample bookings).
4. Pay step: badge, breakdown link, card-only line.
5. Widget tests for each; `dart format`, `flutter analyze`, isolation check, full `flutter test` (Flutter 3.47.7, as CI).
6. Commit on `feat/booking-polish`, PR to `staging` with `Closes #693`, CI green.
