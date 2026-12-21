---
created_by: eyyannnn
updated_by: []
updated: 2026-12-21
---

# Unpaid booking expiry: architecture

**Issue:** api#863 · **PR:** api#864 · **Repo:** fox-passport-republic-api

## Before
`PaymentSvc.sweepExpiredPayments` cancels bookings whose payment is stale and whose time to pay is over (`PaymentRepo.cancelExpiredPayments`, held back by `heldBookingIds`), and `BookingRepo.cancelUnpaid` releases their lines. It ran only inside booking and payment reads, so nothing cancelled a lapsed booking until someone read one.

## After
- `src/jobs/unpaid-booking-sweep.job.ts`: runs the sweep every 5 minutes; registered in `src/server.ts` after the socket server, like the other sweeps.
- `PaymentSvc.sweepExpiredPayments`: for each booking it closed, a `BOOKING_AUTO_CANCELLED` notification to the booker (`bookingLink`, `bookingId` in metadata), then the guests as before.
- `PaymentRepo.cancelExpiredPayments`: also selects `userId`.

## Collision analysis
- Every instance runs the cron; `cancelUnpaid` only cancels a booking still `pending`, so two instances can't both close one, and only the closer notifies.
- A payment succeeding during the sweep: `cancelUnpaid` and the payment update both guard on status, unchanged.
- No schema change, no new notification type, no app change (the app already shows `BOOKING_AUTO_CANCELLED`).
