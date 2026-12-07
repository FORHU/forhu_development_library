---
title: A booking's payment follows its server total (drafted)
status: done
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# A booking's payment follows its server total (drafted)

## Status and resume point

- **State:** done (merged into `staging` in api#561, 2026-12-02)
- **Done so far:**
  - Decided by eyyannnn (2026-12-02): currency of the event's country; a listing priced in another currency can't be paid (no exchange rates); a gear or service booking on its own uses the listing's country
  - Issue api#559; reproduced in a new HTTP spec on the test database (15 of 16 failed before the change: strangers and any amount could start a payment, a 50-peso webhook payment confirmed a 100-peso booking, pesos accepted for USD gear, yen read divided by 100) (eyyannnn, 2026-12-02)
  - Built: `utils/currency.ts` (country to currency, zero-decimal amounts), `PayableRepo`, `createPaymentIntent` checks owner, open, due amount and currency with an idempotency key; coverage check on the client confirm and the webhook (short payments kept, flagged, not confirmed); `verifyItemPayment` expects the country's currency; match passes no amount (eyyannnn, 2026-12-02)
  - validate, validate:rbac, lint (0 errors), build, tsc pass; new spec 18 tests; full suite passed in CI after fixing `booking.status-rules` fixtures; PR [api#561](https://github.com/FORHU/fox-passport-republic-api/pull/561) → `staging`, `Closes #559` (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Try web and mobile checkout against it (web keeps its own total; in the web handoff).
  2. Reprice USD gear and services in the Philippines (separate).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/booking-payment-total` (worktree `active_workspace/fox-passport-republic-api-payment-total`, `ab4ca79`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#559` (https://github.com/FORHU/fox-passport-republic-api/issues/559), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** not tried with a real Stripe payment or in the apps. Web checkout may send a total that differs from the booking's (now refused with the amount to pay). A short payment followed by a top-up leaves the original pending payment at the full amount. Venues have no currency field. The test database on 5433 was migrated to `staging` for the run.
- **Last verified:** 2026-12-02

## Objective

The server decides what a booking's payment is for and how much it is, for event, venue, gear and service bookings.

## Drafted acceptance criteria

- A payment can be started only by the citizen who made the booking, for a booking that is open and has something left to pay.
- Amount and currency come from the server: the total minus what is paid. A different amount is refused with a clear message.
- An event or venue booking is confirmed only when its payments cover its total, both when the app reports the payment and when Stripe does.
- A payment that doesn't cover the total is recorded and flagged for a person; the booking is not confirmed.
- Starting a payment again reuses the open one. Suppliers' lines are approved only when the booking is confirmed.
- Waiting rules, event checkout, invoices, price differences and refunds work as now.
- Web and mobile flows checked; HTTP and webhook tests for each rule and kind of booking.

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-mobile`: only if the currency rule changes what it sends (Pending)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-booking-payment-total/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-booking-payment-total/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-booking-payment-total/diagrams.md)
