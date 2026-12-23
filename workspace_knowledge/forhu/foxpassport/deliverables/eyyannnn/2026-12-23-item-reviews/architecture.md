---
title: Item reviews, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

- **Today:** `Review.bookingId` points to `Booking` (events and direct venue bookings) and is `@@unique`. `ReviewSvc.createReview` requires `bookingId`, checks the owner, that it is finished (completed, checked in, or ended), one review per booking, and that `entityId` belongs to the booking.
- **Change:** `Review` gets `assetBookingId` and `serviceBookingId`, both optional and unique, with relations to `AssetBooking` and `ServiceBooking`. A review names exactly one of the three. For an item booking: the reviewer is its `userId`; its status is `completed`, or it ended and is not pending, cancelled or disputed; the entity is its listing (`asset` / `service`) or that listing's owner (`foxer`), defaulting to the listing.
- **Reading:** gear and service bookings carry `reviewed` (a review exists), so the app can hide "Rate it".
- **App:** the item pass (tickets feature) shows "Rate it" to the citizen when finished and not reviewed; the shared review sheet posts with the item booking id.
- **Collisions:** `item_booking_detail_page.dart` is also changed by #770 (fix/citizen-polish); whichever merges second merges `staging` in.
