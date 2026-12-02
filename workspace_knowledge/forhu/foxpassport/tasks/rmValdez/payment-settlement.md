---
title: One payment-settlement rule (api#562, api#563)
status: active     # active until State is done, then archived
updated: 2026-12-02
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# One payment-settlement rule (api#562, api#563)

## Status and resume point

- **State:** planned
- **Done so far:**
  - Bugs found and confirmed with throwaway integration tests (real handlers, Stripe mocked; deleted after): the central event checkout (`POST /v1/events/:eventId/checkout`, the web's `EventPaymentPanel`) charges but never confirms the booking (`WebhookSvc.handlePaymentSuccess` has no booking step), so no check-in and no stamp; legacy `/v1/matches` payments confirm the booking but leave its lines `pending`. Filed api#562 and api#563 (rmValdez, 2026-12-02).
  - Double charge confirmed: after a booking is paid by PaymentIntent, the event checkout still opens a full-amount payment (`PAYABLE_STATUSES` counts `approved` lines as payable; it checks only its own invoices), and completing it records a second paid payment; the reverse order too (event checkout paid, booking still `pending`, PaymentIntent still allowed). Already safe: repeated and concurrent checkouts reuse one invoice (advisory lock); a redelivered webhook adds no payment. #562 retitled "[api] Event checkout payment can double-charge and fails to confirm bookings" and extended (rmValdez, 2026-12-02).
  - eyyannnn's api#561 (merged to `staging` 2026-12-02) added `PayableRepo` (what a booking still owes, from every payment path) and server-computed PaymentIntent amounts: the base for this fix (rmValdez, 2026-12-02).
- **Next steps:**
  1. `/start-task fix/payment-settlement` (api only), linking api#562 and api#563; scaffold the deliverables package.
  2. One settlement step used by every way of paying (PaymentIntent, event checkout, legacy match): confirms the booking when its payments cover the total, approves its included lines idempotently, never for a cancelled or refunded booking.
  3. Both checkouts refuse (or reuse) when the booking is paid or a payment is in progress, from any path (`PayableRepo`).
  4. Tests: both double-charge orders; event checkout → booking confirmed, lines approved → check-in → stamp; legacy match lines approved; redelivery changes nothing.
  5. Correct #562's description to what the test showed (offered).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: none yet (`fix/payment-settlement` planned from `staging`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#562` (https://github.com/FORHU/fox-passport-republic-api/issues/562), board `To-Do`; `fox-passport-republic-api#563` (https://github.com/FORHU/fox-passport-republic-api/issues/563), board `To-Do`. Both assigned rmValdez, priority High.
- **Blockers and open questions:** none. Guest Management (api#568, eyyannnn) depends on this.
- **Last verified:** 2026-12-02

## Objective

Every successful payment, whichever way it was made, leaves the booking confirmed, its lines approved and its payment records correct, and no booking can be paid twice.

## Affected repositories

- `fox-passport-republic-api`: the settlement step, both checkouts, tests.

## Deliverables & Architecture Reference

Scaffolded at `/start-task` as `deliverables/rmValdez/YYYY-MM-DD-payment-settlement/`.
