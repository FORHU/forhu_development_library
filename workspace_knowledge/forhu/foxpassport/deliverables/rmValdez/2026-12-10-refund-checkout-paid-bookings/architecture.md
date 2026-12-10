---
title: Pay Now bookings refund on cancel (api#663) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: Pay Now bookings refund on cancel (api#663)

## Before

A booking can be paid two ways, and they write different invoices:

- the booking payment (`POST /bookings`, confirm-payment): an invoice with one `booking` item (`PaymentRepo.resolveInvoiceId`);
- Pay Now, the event checkout (`POST /v1/events/:eventId/checkout`): an invoice whose items bill the booking's venue, gear and service lines (`event_venue_transaction`, `event_asset_transaction`, `event_service_transaction`).

`PaymentRepo.getBookingPayments` found only the first (`findInvoiceIdForBooking`, `booking` item). For a Pay Now booking it returned nothing, so `BookingSvc.cancelWithRefunds` took the unpaid path: ₱0.00 refunded, "No payment was collected". Refund eligibility, `EventEditSvc.refundDifference`, booking edit requests, host decline, the admin manual refund and the webhook's fallback all call it.

## After

`getBookingPayments`, and `getAllPayments({ bookingId })`, read payments on every invoice from `PayableRepo.invoiceIdsForBooking`: the `booking` invoice plus any invoice billing the booking's lines. That is the "one ledger" lookup the balance code already used. No caller changes.

Unchanged: creating and reusing a booking's own invoice (`resolveInvoiceId` still uses `findInvoiceIdForBooking`).

## Out of scope

INT-03 (Gear/Service webhook settlement), INT-04 (currency default), INT-05 (refund lock and idempotency).
