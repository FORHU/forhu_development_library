---
title: Cancelling a Pay Now event booking refunds nothing (api#663, audit INT-02)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Cancelling a Pay Now event booking refunds nothing (api#663)

## Status and resume point

- **State:** done (PR api#664 merged to `staging` 2026-12-10 08:55 UTC; deploys to dev with the next `staging` → `main` release)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Second fix of the payments group, after INT-01; the owner said to proceed (2026-12-10). Issue api#663, board `In progress`. Worktree `_wt-api-int02`, branch `fix/refund-checkout-paid-bookings` from `staging` `93c758b` (rmValdez, 2026-12-10).
  - Fix: `PaymentRepo.getBookingPayments`, and the `bookingId` filter of `getAllPayments`, read every invoice that bills the booking through `PayableRepo.invoiceIdsForBooking` (its own `booking` invoice and the event checkout's `event_*_transaction` one). Before, a Pay Now payment was missed, so a cancel refunded ₱0.00; refund eligibility, a change's difference, edit requests, host decline, admin refund and the webhook fallback used the same lookup. No caller changed (rmValdez, 2026-12-10).
  - New `tests/payment.booking-payments-checkout.spec.ts` (6); 4 fail on old `staging`. validate, rbac, lint (0 errors), tsc, build passed; 206 related specs passed. DB integration specs fail locally only because the local test DB has migrations not yet applied (`users.personalCode` missing). Committed, pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/664 (`Closes #663`) (rmValdez, 2026-12-10).
- **Next steps:**
  1. CI on api#664 passed (Lint, Build & Test failed once on an unrelated favorites race test, `favorite.integration.test.ts`, and passed on rerun; Vercel passed). The owner reviews and merges it. Then close api#663 and move it to Dev - Done.
  2. After the next release to dev: pay an event with Pay Now (Stripe test card), cancel it, and check a Stripe refund is created by the policy.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/refund-checkout-paid-bookings` (worktree `_wt-api-int02`, committed and pushed; PR api#664).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#663` (https://github.com/FORHU/fox-passport-republic-api/issues/663), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), INT-02.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

A citizen who paid an event with Pay Now and cancels gets the refund the cancellation policy gives, like one who paid the other way.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/payment/payment.repository.ts`, new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-refund-checkout-paid-bookings/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-refund-checkout-paid-bookings/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-refund-checkout-paid-bookings/diagrams.md)
