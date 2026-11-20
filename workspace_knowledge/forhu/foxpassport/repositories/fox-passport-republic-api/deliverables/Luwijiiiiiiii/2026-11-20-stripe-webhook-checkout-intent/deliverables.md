---
title: Stripe webhook acknowledges Checkout payment intents (api#413), execution plan
status: active
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
---

# Execution plan (api#413)

## Deliverables

- Guard in `settleSucceededIntent`: no `metadata.bookingId` → log and return.
- Tests in `tests/payment/settle-succeeded-intent.spec.ts`.

## Steps

1. **Contracts and schema:** none.
2. **Server logic:** early return in `PaymentSvc.settleSucceededIntent` (branch `fix/stripe-webhook-checkout-intent`).
3. **Client/UI:** none.
4. **Verification:** spec cases for missing and empty metadata (no repository call made) and for `handleStripeEvent` resolving; the five repo checks (`validate`, `validate:rbac`, `lint`, `test`, `build`).
5. **Staging review:** PR to `staging` (`Closes #413`). Dev deploys from `main`, so the Stripe Dashboard check (a Checkout payment's `payment_intent.succeeded` delivery shows 200) waits until the fix reaches `main`.

## Acceptance criteria

- [ ] An intent with no `metadata.bookingId` is acknowledged and changes nothing (test).
- [ ] `pnpm test` passes.
- [ ] A Checkout payment on dev shows its `payment_intent.succeeded` delivery as 200 (after delivery to `main`).
