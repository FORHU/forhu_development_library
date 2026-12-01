---
title: Bookings waiting for an answer, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Bookings waiting for an answer: architecture (api#539)

## Cause

- `PaymentRepo.cancelExpiredPayments` cancelled every pending payment older than 30 minutes and its pending booking, with no exception for one waiting for an owner or Supplier (24-hour deadline).
- It changed only the booking. Calendars follow the venue, gear and service lines, so the date stayed taken. The same for a citizen cancelling before paying.
- `PaymentSvc.updatePayment` refused any pending payment older than 30 minutes.

## Change

- A booking is kept while a line is `pending_provider_confirmation`; its own deadline ends that (cron, every 5 minutes).
- Each answer (confirm, reject, expire) sets `booking.expiresAt` to 24 hours ahead. Until then the booking is kept if something is still left to pay for. 24 hours is a choice (`ANSWERED_PAYMENT_WINDOW_MS`).
- `BookingRepo.cancelUnpaid`: cancels a pending booking and its live lines together; used by the cleanup and by cancelling before payment. Lines are locked before the booking, as an answer does.
- `updatePayment` refuses a late payment only if the cleanup cancelled it.

## Collisions

- api#426 and api#542 also touch `booking.service.ts`; api#542 also touches `booking.repository.ts`. Trial-merge before opening the PR.
- No migration. Ordinary unpaid bookings still lapse after 30 minutes.

## Not covered

- Lines already left live by bookings that lapsed or were cancelled before this fix still block their dates: a one-off data fix is needed.
- Cancelling a **paid** booking doesn't cancel its lines either (read in the code, not reproduced). Payouts read line status, so it needs its own issue.
