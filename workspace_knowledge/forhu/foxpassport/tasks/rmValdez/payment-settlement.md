---
title: One payment-settlement rule (api#562, api#563)
status: active     # active until State is done, then archived
updated: 2026-12-03
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# One payment-settlement rule (api#562, api#563)

## Status and resume point

- **State:** in progress (PR [api#587](https://github.com/FORHU/fox-passport-republic-api/pull/587) open to `staging`; all five checks passed locally and CI passed; waiting for rmValdez's review. Not merged, by rmValdez's instruction.)
- **Done so far:**
  - Bugs found and confirmed with throwaway integration tests (real handlers, Stripe mocked; deleted after): the central event checkout (`POST /v1/events/:eventId/checkout`, the web's `EventPaymentPanel`) charges but never confirms the booking (`WebhookSvc.handlePaymentSuccess` has no booking step), so no check-in and no stamp; legacy `/v1/matches` payments confirm the booking but leave its lines `pending`. Filed api#562 and api#563 (rmValdez, 2026-12-02).
  - Double charge confirmed: after a booking is paid by PaymentIntent, the event checkout still opens a full-amount payment (`PAYABLE_STATUSES` counts `approved` lines as payable; it checks only its own invoices), and completing it records a second paid payment; the reverse order too (event checkout paid, booking still `pending`, PaymentIntent still allowed). Already safe: repeated and concurrent checkouts reuse one invoice (advisory lock); a redelivered webhook adds no payment. #562 retitled "[api] Event checkout payment can double-charge and fails to confirm bookings" and extended (rmValdez, 2026-12-02).
  - eyyannnn's api#561 (merged to `staging` 2026-12-02) added `PayableRepo` (what a booking still owes, from every payment path) and server-computed PaymentIntent amounts: the base for this fix (rmValdez, 2026-12-02).
  - Task started: `fix/payment-settlement` from `origin/staging` (`0a27941`); api#562 and api#563 moved to `In progress`. Decided with rmValdez: both ways of paying stay, on one ledger; either path refuses once nothing is owed (only the booker can pay, already enforced); starting a payment cancels the other path's unfinished attempt, so no extra payment is ever taken; [design](../../deliverables/rmValdez/2026-12-03-payment-settlement/architecture.md) (rmValdez, 2026-12-03).
  - rmValdez's review (2026-12-03) tightened the design: one outstanding balance per booking ([requirement](../../requirements/one-outstanding-balance.md)); partly paid → only the rest; an unfinished attempt is checked at Stripe before anything is cancelled; both start paths under one per-booking lock.
  - Phase 1 done: lines carry `bookingId`; `Payment.providerReference` unique. Neither `Booking.stripePaymentId` (refunds and payouts read it) nor the pending payment (swept with its booking after 30 min) can hold an unpaid intent, so added `bookings.openPaymentIntentId` (migration `20261203100000_booking_open_payment_intent`, additive, applied to the local dev and test databases only).
  - Phase 2 written (uncommitted on `fix/payment-settlement`): `PayableRepo` ledger over both invoices, `openAttempts`, `lockForPayment`; new `PaymentAttemptSvc` (Stripe state table); `PaymentSvc.settleBooking` called from `updatePayment`, `settleSucceededIntent`, `BookingSvc.confirmPayment`, `WebhookSvc.handlePaymentSuccess`; event checkout guards; `createPaymentIntent` lock, reuse of a same-amount intent, new key after a cancelled one. `tsc` clean.
  - Tests: 4 mocked specs and `booking.payment-total.http.spec.ts` updated and passing. 9 event-checkout tests failed on fixtures whose booking totals differ from what Pay Now bills; mapped one by one with logged totals and reported.
  - rmValdez's scope decision (2026-12-03): two bug fixes, not a payment redesign; fix fixtures to match real flows; refuse vouchers on Pay Now; no migration unless proven necessary; verify the fee calculation before refusing older bookings. Done: fixtures fixed (A: DJ line raises booking/event total by 2,360; B: totals include the 5% fee, 1,050; C: venue line on the booking, 5,250, voucher refused); vouchers refused on Pay Now and its preview for every Event; fee check found the booking (venue context) and Pay Now (event context) can resolve different fee rules or promotions, so a mismatch is refused with "pay from the booking" and logged `[PAYMENT-ATTENTION]`. All 23 tests in the 4 event-checkout files pass.
  - Vitest must run from the uppercase `C:\` path (PowerShell `Set-Location`); from the lowercase `c:` cwd mocks silently break and mocked specs fail even on `staging`.
  - rmValdez approved the migration (2026-12-03) with conditions, all met: `openPaymentIntentId` is cleared only when paid or when Stripe reports it cancelled (never on a timeout), and only if it still holds that intent; both ways of paying use the booking row lock (the PaymentIntent path moved off a separate advisory lock to avoid a lock-order deadlock); webhook retries settle once (tested); the column is nullable, with no default and no backfill.
  - New `tests/payment-settlement.integration.test.ts` (22 tests). `checkout.http.spec.ts` fixture fixed the same way (totals with the 5% fee, line on the booking, session retrieve/expire mock). `/code-reviewer` found a refused Pay Now could cancel the booker's open intent at Stripe before its last checks; fixed (attempts resolved only once every other check passes) and tested. Pay Now's non-pending refusal now matches the normal payment's ("can't be paid now").
  - Checks on the final code (2026-12-03): `pnpm validate` passed, `validate:rbac` passed, `lint` passed (0 errors, 6 warnings same as `staging`), `test` passed (277 files, 3,802 tests), `build` passed. Commit `12565fa`, pushed; [PR api#587](https://github.com/FORHU/fox-passport-republic-api/pull/587) to `staging` (`Closes #562`, `Closes #563`); CI `Lint, Build & Test` passed (4m39s), Vercel preview passed.
- **Next steps** (order set by rmValdez, 2026-12-03; no more scope on api#587):
  1. rmValdez reviews and merges [api#587](https://github.com/FORHU/fox-passport-republic-api/pull/587) by hand (the migration is in it: `prisma/migrations/20261203100000_booking_open_payment_intent`, checked 2026-12-03).
  2. **Migration before code:** before the API code runs against the shared staging database, run `prisma migrate deploy` there, then verify `bookings.openPaymentIntentId` exists; only then deploy (`deploy-dev.yml` deploys `main`). The new API must never run against a database without that column.
  3. After merge: confirm #562 and #563 closed; notify eyyannnn that Guest Management (api#568) is unblocked; update #562's description to the verified behavior; test both payment paths on staging (normal Pay and the event page's Pay Now).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/payment-settlement` (pushed, PR api#587).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#562` (https://github.com/FORHU/fox-passport-republic-api/issues/562), board `In progress`; `fox-passport-republic-api#563` (https://github.com/FORHU/fox-passport-republic-api/issues/563), board `In progress`. Both assigned rmValdez, priority High.
- **Blockers and open questions:** none. Guest Management (api#568, eyyannnn) depends on this.
- **Last verified:** 2026-12-03

## Objective

Every successful payment, whichever way it was made, leaves the booking confirmed, its lines approved and its payment records correct, and no booking can be paid twice.

## Affected repositories

- `fox-passport-republic-api`: the settlement step, both checkouts, tests.

## Deliverables & Architecture Reference

[architecture.md](../../deliverables/rmValdez/2026-12-03-payment-settlement/architecture.md), [deliverables.md](../../deliverables/rmValdez/2026-12-03-payment-settlement/deliverables.md), [diagrams.md](../../deliverables/rmValdez/2026-12-03-payment-settlement/diagrams.md).
