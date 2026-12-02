---
title: Booking payments follow the total, deliverables
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Booking payments follow the total: deliverables

1. [x] Reproduce on a throwaway database with Stripe mocked (a wrong amount confirms a booking).
2. [x] Country-to-currency list.
3. [x] Payable lookup; `createPaymentIntent` checks owner, state, due amount and currency; reuses the open intent.
4. [x] Coverage gate on the client confirm and the webhook; short payments flagged.
5. [x] Gear and service: expected currency only.
6. [x] HTTP and webhook tests per rule and kind of booking (fail without the change).
7. [x] validate, validate:rbac, lint, build; full suite in CI; PR api#561 (`Closes #559`).
8. [x] Merged (api#561). [ ] Web and mobile checkout tried.
