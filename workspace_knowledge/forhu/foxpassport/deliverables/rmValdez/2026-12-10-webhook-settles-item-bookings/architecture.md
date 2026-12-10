---
title: Stripe's payment success confirms Gear and Service bookings (api#666) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: Stripe's payment success confirms Gear and Service bookings (api#666)

## Before

`settleSucceededIntent` treated every `metadata.bookingId` as an event booking. A gear or service booking id was not found, `createPayment` threw "Booking not found", logged `[PAYMENT-ATTENTION]`, answered 200. Only the success page (`POST /asset/bookings/:id/confirm`, service likewise) confirmed those bookings.

## After

`settleSucceededIntent` branches on `PayableRepo.find(id).kind`: `asset` and `service` call `AssetBookingSvc.confirmPayment` / `ServiceBookingSvc.confirmPayment` with `requesterId: null` (Stripe check, payment upsert by `providerReference`, conditional confirm, voucher, email). The success page and the webhook racing is safe: the upsert and the conditional confirm make the second a no-op. Event bookings unchanged.
