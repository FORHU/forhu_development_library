---
title: Payout currency (api#785) — architecture
status: active
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
---

# Payout currency: architecture

Plan: [deliverables.md](deliverables.md). Plain-language guide: [diagrams.md](diagrams.md).

## Problem

Payments are charged in the currency of the booking's country; every transfer was sent as `php`
with the same number.

## Design (API only)

- `Payout.currency` (`NOT NULL DEFAULT 'PHP'`, migration `20261215060000_payout_currency`).
- `PayableRepo.chargedCurrency(sourceId)`: the currency of a paid invoice for the lines (event
  checkout, sponsorship); otherwise the currency of the booking's country, the rule a booking
  payment already enforces. A booking's own invoice is not trusted: it carries what the app
  sent.
- Resolved when the payout is created and again at each send, so unsent rows from before the
  column are corrected. Paid rows keep `PHP`, which is what was sent.
- Transfers and reversals use the currency's smallest unit (yen has none).
- Event checkout bills pesos only, so it and its preview refuse a booking priced otherwise
  (`CURRENCY_MISMATCH`).
- `GET /payouts/me` totals count peso payouts only; each row has its `currency`.

## Collision analysis

- No open API pull request touched these files when the branch started.
- `docs/PAYMENTS.md` gap 10 (how Philippine providers are paid) is unchanged and still open.

## Not covered

- Web and mobile show every payout with a peso sign.
- Refunds still convert with the peso rule (x100), so a refund in yen, won or dong would be
  refused by Stripe.
- A booking outside the Philippines paid in pesos before api#559, not yet paid out, would be
  sent in its country's currency: check production before deploying.
