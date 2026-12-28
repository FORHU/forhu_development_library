---
title: Gear and service booking notifications, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

A new `src/modules/payment/item-booking-notices.ts` holds three fire-and-forget notices (`noticeItemBookingPaid`, `noticeItemBookingDisputed`, `noticeItemBookingRuled`) on top of `NotificationService.create`. They are called from the points that already announce the change live:

- `confirmPayment` in `service-booking.service.ts` and `asset-booking.service.ts`: tells the Supplier (listing owner).
- `dispute` in the same two services: tells the Supplier, with the Citizen's reason.
- `resolveAssetBookingDispute` / `resolveServiceBookingDispute` in `admin.service.ts`: tells the Citizen and the Supplier which way the admin ruled. `admin.repository.ts` selects the listing `name` for the wording.

Types: `item_booking_paid`, `item_booking_disputed`, `item_booking_dispute_settled`. Link: `/booking/fulfillment/:kind/:id`, the page the cancellation notice already uses. A failed send is logged and never undoes the payment, dispute or ruling. Admins keep the live disputes queue; there is no admin broadcast helper, so no saved admin notice (to confirm with the team).
