---
title: D5 supplier withdrawal acceptance implementation plan
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# D5 supplier withdrawal acceptance implementation plan

Linked issue: [API #828](https://github.com/FORHU/fox-passport-republic-api/issues/828), follow-up to completed [API #725](https://github.com/FORHU/fox-passport-republic-api/issues/725).

## Deliverables

1. A durable API distinction between actual Supplier withdrawal and ordinary invitation decline/expiry.
2. Consistent server-owned package and unpaid-booking prices after an optional Supplier withdraws.
3. Web and Mobile states that explain unavailable items and require consent to applicable unpaid price changes.
4. Synthetic regression coverage for state transitions, pricing, payment invalidation, role permissions, and protected paid/confirmed commitments.

## Implementation phases

### Phase 1 — Contracts and data

- [x] Add an explicit package-line withdrawal marker and safe migration/backfill from positive audit evidence.
- [x] Add regression tests proving ordinary decline/expiry remain retryable and do not trigger withdrawal blocking.
- [ ] Define the API response for unavailable optional lines and an unpaid price requiring review.

### Phase 2 — API rules and payments

- [x] Use the explicit marker for new-booking filtering, required-line blocking and concurrency locks.
- [x] Exclude withdrawn optional lines from API package display pricing and Web preview/selection. Mobile display model change is unverified; all authoritative unpaid-booking quotes remain to verify.
- [ ] Revalidate affected unpaid bookings, existing invoices/Checkout Sessions and open PaymentIntents.
- [ ] Gate payment until the Citizen reviews and accepts the revised server-computed amount; preserve paid/confirmed state.
- [ ] Add audit and notification evidence without exposing another Citizen's details.

### Phase 3 — Web and Mobile

- [ ] Web: current local change omits withdrawn optional items and shows an unavailable-supplier notice with the updated package price; explicit confirmation before payment remains.
- [ ] Mobile: current local change omits withdrawn items, preserves the API price, and shows a localized unavailable-item notice; explicit confirmation before payment remains.
- [ ] Preserve API authority; do not introduce independent price calculation rules.

### Phase 4 — Verification

- [ ] API: retry, replace, actual withdrawal, required/optional, concurrent booking/withdrawal, quote, checkout, stale PaymentIntent/webhook, paid/confirmed invariance.
- [ ] Web: package preview, optional selection, pending booking review and checkout acceptance tests.
- [ ] Mobile: model, selected-item quote, booking review and checkout acceptance tests.
- [ ] Run architecture/RBAC, lint, focused tests, full suites and builds in each touched repository; use only the isolated `foxpassport_d5_acceptance_test` database and synthetic Stripe test configuration.

### Phase 5 — Delivery gate

- [ ] Open PRs to `staging` linked to #828; never merge/deploy without the owner.
- [ ] Verify exact-head CI and obtain cross-client acceptance before recommending closure.

## Acceptance checklist

- [x] Declined/expired invitation alone remains retryable/replaceable (API synthetic coverage).
- [x] Actual withdrawal is distinguishable and blocks affected required bookings (API synthetic coverage).
- [ ] Optional withdrawn items do not block unrelated package booking and are excluded from all new quote/payment amounts (API booking and display paths changed; client and payment path acceptance pending).
- [ ] Existing unpaid quote/checkout is invalidated or revalidated and requires Citizen confirmation before payment.
- [x] Web/Mobile explain unavailability and display the resulting server price in local changes; consent for an existing unpaid booking remains unimplemented.
- [ ] Paid/confirmed bookings retain their agreed content, amount and commitments.
