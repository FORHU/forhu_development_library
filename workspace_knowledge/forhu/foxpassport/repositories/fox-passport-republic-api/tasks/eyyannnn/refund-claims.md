---
title: Refund claims, so two requests refund once (api#786, #787, #788)
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Refund claims, so two requests refund once (api#786, #787, #788)

## Status and resume point

- **State:** done (api#791 merged into staging 2026-12-17; api#786, #787, #788 closed 2026-12-21; closed 2026-12-21)
- **Done so far:**
  - Found in the finance review of api#655 (F3, F4, F5, F6), approved by eyyannnn to fix together (2026-12-15)
  - Built: claim-before-Stripe plus idempotency keys in `cancelEvent`, `BookingEditRequestSvc.approve`, `RefundSvc.retryRefund`; failed gear and service refunds can be retried; `tests/refund.claims.spec.ts` (5 tests, 4 fail on the old code) (eyyannnn, 2026-12-15)
  - Checks: related specs 127 of 127, `validate`, `validate:rbac`, `lint` (0 errors), `build`, prettier pass. Full `pnpm test` not rerun after this change.
- **Next steps:**
  1. Review and merge by rmValdez (never by the agent).
  2. Try on the phone against the local API (asked by eyyannnn).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/refund-claims` (from `staging`, separate from `fix/non-peso-payouts`)
- **PR mode:** `auto`
- **Issues:** `fox-passport-republic-api#786`, `#787`, `#788`
- **Blockers and open questions:** the refund paths were not driven against real Stripe; the tests mock it. F7 to F9 of the review have no issues yet.
- **Last verified:** 2026-12-15

## Deliverables & Architecture Reference

`deliverables/eyyannnn/2026-12-15-refund-claims/`

## Objective

Cancelling an event, approving a price-lowering booking change and retrying a failed refund each refund once, even when two requests arrive together.
