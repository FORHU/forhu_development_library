---
title: Refund claims deliverables
status: in review
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
---

# Deliverables

1. [x] api#786: claim the event and key each line's refund (`event-checkout.service.ts`).
2. [x] api#787: claim the edit request, key the refund and the price-rise payment, release on failure (`booking-edit-request.service.ts`).
3. [x] api#788: claim the refund, key the retry, retry gear and service refunds (`refund.service.ts`).
4. [x] `tests/refund.claims.spec.ts`: two concurrent requests refund once (events, edits, retries), a refused Stripe call can be retried. 4 of 5 fail on the old code.
5. [x] Checks: related specs 127 of 127, validate, validate:rbac, lint (0 errors), build.
6. [ ] Review and merge by rmValdez.
