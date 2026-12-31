---
title: Payment, refund and payout audit
status: in progress
updated: 2026-12-31
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: claude
priority: 1
dependencies: []
---

# Payment, refund and payout audit

## Status and resume point

- **State:** in progress. The code audit is done; the fixes wait for a human review.
- **Assigned agent:** Claude (work split of 2026-12-31 on the [agent board](../../agent-board.md))
- **Baseline:** API `staging` at `87b95fd7`, Web `staging` at `2ce53e86`, Mobile `staging` at `7e20149c`
- **Next:** (1) a person reviews the PRs below; (2) the owner decides how Suppliers are paid (see "Blocked"); (3) after the merges, repeat the Stripe test-mode check on `staging`.
- Nothing was merged, deployed or run with real money.

## Defects found and fixed

| # | What went wrong | Who was affected | PR |
|---|---|---|---|
| 1 | An invoice was marked paid when Stripe's checkout ended, before a slow payment method had cleared. It stayed paid if the money never came | FoxPassport, if a slow method is on in Stripe | [api#1010](https://github.com/FORHU/fox-passport-republic-api/pull/1010) |
| 2 | A sponsorship checkout opened twice left both pages payable; the second payment was kept | Sponsor | api#1010 |
| 3 | A gear or service booking paid from two devices kept both payments | Customer | api#1010 |
| 4 | Accepting a dearer event change twice at once made two payments and remembered one. Paying the other kept the money without making the change | Customer | [api#1011](https://github.com/FORHU/fox-passport-republic-api/pull/1011) |
| 5 | Declining a paid match marked it declined before refunding. If Stripe failed then, it could not be tried again. Only the first of several payments was refunded | Customer | [api#1012](https://github.com/FORHU/fox-passport-republic-api/pull/1012) |
| 6 | Refunds of bookings charged in yen, won or dong were sent as pesos, 100 times too large, so Stripe refused them. Chargebacks in those currencies were recorded 100 times too small | Customer | [api#1012](https://github.com/FORHU/fox-passport-republic-api/pull/1012) |
| 7 | Web showed "Booked" or "Confirmed" after a payment that the API was giving back | Customer | [app#686](https://github.com/FORHU/fox-passport-republic-app/pull/686) |

Each API fix has tests that failed on the old code. None needs a database migration.

## Checked, no defect found

By reading the code: event cancellation, gear and service cancellation, admin refunds, paid booking changes, refund retries, refunds made in Stripe's dashboard, payout sending and retries, the 72-hour wait, payout deductions and investor shares, chargeback recording, and Token and voice purchases. Mobile shows success only after the API confirms a payment.

## Checked against Stripe test mode

| Check | Result |
|---|---|
| Second payment of a gear booking is refunded, the first is kept | Passed (api#1010) |
| Older sponsorship page closes when a new one opens | Passed (api#1010) |
| US dollar gear booking: the Supplier is paid once, even when the payout is asked for twice | Passed |
| Full refund after that payout: the customer gets all of it, and the Supplier's payout is taken back | Passed |
| Chargeback before the payout: nothing is sent | Passed |
| Peso booking: payout to the Supplier | **Fails, see below** |

## Blocked: peso payouts to Suppliers (owner decision)

A peso payout cannot go through on the Stripe test account. This was put down to a missing peso balance; the cause is the account itself.

- The account is a US account, so a payment of PHP 1,000 settles as USD 15.57.
- The API asks for the payout in pesos. Stripe refuses it from that payment ("must be the same as the transfer currency") and from the balance (no peso balance).
- The payout ends as `failed` with `stripe_error`, and an admin can try it again. No money is lost, but the Supplier is not paid.
- A payout in US dollars from the same payment went through.
- Separately, the API's own `docs/PAYMENTS.md` (gap 10) says Stripe has no accounts in the Philippines, so how a Supplier gets money in a Philippine bank is still open.

The live Stripe account was not checked. If it is also a US account, peso payouts will fail there too.

## Not checked

- Whether slow payment methods are on in the live Stripe settings (defect 1 needs one).
- Clicking through the payment pages in a browser or on a phone. Web was tested with component tests, Mobile by reading.
- Two payouts or refunds racing against real Stripe; those are covered with simulated Stripe only.
- Refunds or chargebacks of Token purchases do not take the Tokens back. No rule for this was found; it is the owner's to decide.
