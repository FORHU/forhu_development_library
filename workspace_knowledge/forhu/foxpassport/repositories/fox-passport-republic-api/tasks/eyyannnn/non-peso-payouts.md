---
title: Payouts sent in the currency the customer paid (api#785)
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Payouts sent in the currency the customer paid (api#785)

## Status and resume point

- **State:** done (api#790 merged into staging 2026-12-15; api#785 closed; closed 2026-12-21)
- **Done so far:**
  - Found in the finance review of api#655: a payout for a booking paid in another currency was sent to Stripe as `php` with the same number, and event Pay Now billed pesos with no currency check (eyyannnn, 2026-12-15)
  - Built: `Payout.currency` (migration `20261215060000_payout_currency`), `PayableRepo.chargedCurrency`, transfers and reversals in the charged currency with `toStripeAmount`, provider totals count pesos only, sponsorship allocation uses the invoice currency, event checkout and payment summary refuse a booking not priced in pesos (409 `CURRENCY_MISMATCH`), `docs/PAYMENTS.md` gap 10 updated (eyyannnn, 2026-12-15)
  - New spec `tests/payout.currency.spec.ts` (real test database, Stripe mocked): 7 of 7 pass
  - Checks: `pnpm validate`, `validate:rbac`, `lint` (0 errors), `build` pass. Full `pnpm test`: 4,529 passed, 4 failed. Two brute-force tests timed out under load and pass alone; two voice tests fail only because my local `.env` has the voice charging switches on, and pass with them off (13 of 13). Not run on plain `staging`.
- **Next steps:**
  1. Review and merge by rmValdez (never by the agent).
  2. Then api#786, #787, #788 together (claims and idempotency for event cancel, booking-edit approve, refund retry), approved by eyyannnn.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/non-peso-payouts`
- **PR mode:** `auto`
- **Issues:** `fox-passport-republic-api#785`
- **Blockers and open questions:** Philippine payouts through Stripe (gap 10) is still an owner decision. Web and mobile still show payouts with a peso sign. Refunds still use cents, so yen, won and dong refunds would be refused by Stripe. A non-PH booking paid in pesos before api#559 and not yet paid out would be sent in its country currency; check production first.
- **Last verified:** 2026-12-15

## Deliverables & Architecture Reference

`deliverables/eyyannnn/2026-12-15-payout-currency/` (project level): architecture, deliverables, diagrams.

## Objective

A provider is paid out in the same currency and amount the customer was charged, and an event can only be paid in pesos when it is priced in pesos.
