---
title: Stripe Webhook Booking States Deliverables & Execution Plan
status: active
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Stripe Webhook Booking States Deliverables & Implementation Plan

Issue `fox-passport-republic-api#362`. Branch `fix/stripe-webhook-booking-states` in `fox-passport-republic-api`.

---

## 1. Deliverables Breakdown

1. **Failed payments recorded:** `payment_intent.payment_failed` marks the payment `failed`; a later success on the same PaymentIntent still confirms the booking.
2. **Partial refunds recorded:** `partially_refunded` vs `refunded` for direct bookings, from both refund events.
3. **Repeats ignored:** the three remaining booking events go through the idempotency log.
4. **Specs** for each case, and a **test report** (Stripe CLI against the sandbox; dev testing is QA's) posted on the issue.
5. **Found on the way:** the expiry sweep also cancels stale `failed` payments; citizen cancellation and admin refund paths use the same amount rule.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Contracts & data** — no schema change (`failed`, `partially_refunded` exist). Owner decisions recorded in [architecture.md](architecture.md) §2.

- [x] **Phase 2: API (`fox-passport-republic-api`)**
  - [x] `payment_intent.payment_failed` → mark the payment `failed`, booking stays `pending`.
  - [x] `settleSucceededIntent` settles `failed` as well as `pending`.
  - [x] `charge.refunded` handles partial refunds; full refund on a live booking logs `[PAYMENT-ATTENTION]`.
  - [x] `refund.updated` (succeeded) sets `partially_refunded` or `refunded` by amount.
  - [x] Controller: wrap `payment_intent.payment_failed`, `charge.refunded`, `refund.updated` in `processEventWithIdempotency`.
  - [x] `docs/PAYMENTS.md`: the handled events and statuses.

- [x] **Phase 3: Frontend** — none.

- [x] **Phase 4: Verification**
  - [x] Specs: failed, failed-then-succeeded, partial refund, full refund, repeated delivery.
  - [x] `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`; mirror `ci.yml`.
  - [x] Stripe CLI locally against the sandbox (dev is QA's): paid, failed (`4000 0000 0000 0002`), expired, partial and full refund, resend an event.

- [x] **Phase 5: Delivery**
  - [x] PR to `staging` with `Closes #362`; never merged by us.
  - [x] CI green, then the ticket goes to `Dev - Done`; results posted on the issue.

---

## 3. Acceptance Criteria

- [x] AC-1 Paid: the payment is `paid` and the booking `confirmed`.
- [x] AC-2 Failed: the payment is `failed`, the booking stays `pending`; a retry that succeeds confirms it.
- [x] AC-3 Expired: the Checkout is `expired`, the Invoice stays open (Event / Sponsorship only).
- [x] AC-4 Refunded: a partial refund gives `partially_refunded`, a full one `refunded`; booking status unchanged.
- [x] AC-5 A repeated event changes nothing and sends no second email or notification.
- [x] AC-6 All required checks pass, or are reported as failed, pre-existing or blocked.
