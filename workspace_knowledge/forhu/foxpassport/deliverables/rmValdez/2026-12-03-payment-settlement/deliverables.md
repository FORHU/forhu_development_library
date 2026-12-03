---
title: Payment Settlement — Deliverables & Execution Plan
status: active
updated: 2026-12-03
created_by: rmValdez
updated_by: []
---

# Payment Settlement: Deliverables & Implementation Plan

Design: [architecture.md](architecture.md). Plain-language guide: [diagrams.md](diagrams.md). Issues: api#562, api#563. Branch: `fix/payment-settlement` (api).

## 1. Deliverables

1. **One ledger:** what a booking has paid counts both payment paths.
2. **One settlement step:** every paid payment confirms the booking (when covered) and approves its lines, idempotently.
3. **Checkout guards:** both paths refuse when nothing is owed and cancel the other path's unfinished attempt.
4. **Tests** for every acceptance criterion of api#562 and api#563.

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Contracts & data (no schema change expected)**
  - [ ] Confirm the event-checkout invoice items' `sourceId` → line → `bookingId` lookup.
  - [ ] Confirm storing the PaymentIntent id on the pending payment at creation is safe with Stripe's idempotency key and `settleSucceededIntent`'s lookup order.
- [ ] **Phase 2: Server logic**
  - [ ] `PayableRepo.paidForBooking`: add payments on invoices of the booking's lines.
  - [ ] `PaymentSvc.settleBooking(bookingId)`: status gate, covered check, `markConfirmed` (badge + announce on win), line approval.
  - [ ] Call it from `updatePayment`, `settleSucceededIntent`, `BookingSvc.confirmPayment`, `WebhookSvc.handlePaymentSuccess`; remove the duplicated confirm code.
  - [ ] Shared per-booking lock (`booking-pay:<bookingId>`) in both start paths.
  - [ ] Attempt lifecycle helper: Stripe state of the other path's attempt → refuse / allow / cancel-then-allow ([architecture §3.3](architecture.md#33-starting-a-payment-one-lock-one-balance-attempt-lifecycle)).
  - [ ] Event checkout guards: booking not pending / paid ≥ total / partly paid / total mismatch → 409; the booking's PaymentIntent per the table.
  - [ ] `createPaymentIntent`: charge `total − paid`; store the intent id; the booking's event-checkout session per the table.
- [ ] **Phase 3: Frontend**
  - [ ] None planned; check that `getPaymentSummary` makes the web hide **Pay Now** when nothing is owed.
- [ ] **Phase 4: Verification**
  - [ ] Integration tests (Stripe mocked):
    - [ ] PaymentIntent paid → event checkout refused.
    - [ ] Event checkout paid → PaymentIntent refused; booking confirmed, lines approved → check-in → stamp.
    - [ ] Other attempt, both directions: processing → refused; succeeded/complete → refused; cancelled/expired → allowed; opened but unpaid → cancelled/expired, then allowed; Stripe unreachable → refused.
    - [ ] Partly paid: normal payment charges only the rest; Pay Now refused.
    - [ ] Someone other than the booker (attendee, provider) → refused on both paths.
    - [ ] Concurrent starts on both paths → one attempt.
    - [ ] Legacy match booking paid (no pending payment) → lines approved → check-in → stamp at its venue.
    - [ ] Webhook redelivery and repeated settlement change nothing; cancelled/completed booking never changed.
    - [ ] Partnership/sponsorship checkout unchanged.
  - [ ] `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [ ] `/code-reviewer` on the diff.
  - [ ] Check dev data for confirmed bookings with `pending` lines (api#563 leftovers).
- [ ] **Phase 5: Delivery**
  - [ ] PR to `staging` (`Closes #562`, `Closes #563`), PR mode `auto`, never merged by the agent.
  - [ ] Correct #562's description to what the tests showed.
  - [ ] Tell eyyannnn Guest Management (api#568) is unblocked once merged.

## 3. Acceptance Criteria

- [ ] Paid by any path → booking `confirmed`, included lines `approved`, once.
- [ ] A booking can't be paid twice by either path, in either order, or at the same time.
- [ ] Redelivered webhooks and retries change nothing; no duplicate payments, approvals or payouts.
- [ ] Cancelled, completed or refunded bookings are never changed.
- [ ] Partnership and sponsorship checkouts work as before.
- [ ] All five checks pass.
