---
title: Independent payment verification
status: in progress
updated: 2026-12-31
created_by: rmValdez
updated_by: []
owner: rmValdez
assigned_agent: codex
priority: 1
dependencies: []
---

# Independent payment verification

## Status and resume point

- **State:** ready to start. Nothing is verified independently yet.
- **Assigned agent:** Codex. Claude wrote and reviewed all of this code, so Claude's own results don't count as verification.
- **Next:** claim the lock, then start at scenario 1.

## Rules

- Test and report only. Don't change product code: send each defect to Claude with steps, expected and actual result, and revision, in the results table below.
- Stripe **test mode** only (`sk_test_`), made-up data, a database whose name ends in `_test`. No production, no real money, no merge.
- Own worktrees, ports and database. Don't use Claude's (`_wt-cl-*`, ports 6001 and 6002, `claude-audit-*` containers).
- Lock: `fox-passport-republic-api#independent-payment-verification`.
- Access or privacy findings go to the local notes only, never into this file.

## Revisions to test

| Repository | `staging` | Checks on GitHub |
|---|---|---|
| fox-passport-republic-api | `d680f26011299e313e89362c3b841c24cf6f2a93` | Passed |
| fox-passport-republic-app | `b1632433f3934f5821788c28b597e39ff19a933b` | Passed |
| fox-passport-republic-mobile | `e8e08b6309aa4b453afa1509423a98ae032f8959` | Passed |

If `staging` has moved, test these commits first, then list what changed since.

## PRs covered

| Area | PRs |
|---|---|
| Paid once, refunded once | api#1010, api#1011, api#1012, app#686 |
| Tokens and chargebacks | api#1013, api#1014, app#687, app#688, mobile#846 |
| Payout shares and Stripe's costs | api#1015, api#1016 |
| Payouts in the settled currency, what a Supplier owes | api#1017, api#1018, app#689, app#691, mobile#847 |
| Checkout, My Bookings, booking references | app#690, app#692, app#693 |
| Test settings only | app#694 |

## Scenarios

Read the code after testing, not before, so that its assumptions don't steer the test. Check the result at Stripe **and** in the database **and** on the page.

| # | Do | Expect |
|---|---|---|
| 1 | Pay a gear, service, venue and event booking with a good card | One charge each. Confirmed. The same `#XXXXXXXX` reference on the success page, the booking page and in the database |
| 2 | Pay with a declined card, then a good one | Clear message, then one charge |
| 3 | Pay one booking from two tabs or devices | One payment kept; a second one is refunded in full |
| 4 | Open a sponsorship checkout twice and pay the older page | The older page is closed |
| 5 | Send `checkout.session.completed` with `payment_status: unpaid`, then the success event, then each again | Paid only at the success event, once |
| 6 | Cancel before the start, with 100% and with partial policies | The policy's share is refunded once, also when asked for twice at once |
| 7 | Refund a booking after its payout | The customer gets all of it. The Supplier's part is taken back once |
| 8 | Same, when Stripe refuses to take it back | It shows under Admin, Payouts & Stripe, as owed. Nothing is taken from later payouts |
| 9 | Finish a booking and look at its payout before and after 72 hours | Nothing leaves before 72 hours; after it, one transfer, also when asked for twice |
| 10 | Dispute a payment before its payout | The payout is held |
| 11 | Buy Tokens, spend some, then refund or dispute the payment | Unspent bought Tokens are taken back. Earned Tokens and other purchases stay. The loss is recorded for admins |
| 12 | Two disputed payments by one person | Flagged for review; nobody is blocked |
| 13 | Refund a payment in yen or won | The right amount, not 100 times more or less |
| 14 | Peso booking with `PAYOUTS_IN_SETTLED_CURRENCY=1`, Supplier in a Connect country | Paid once in dollars. Web and Mobile show the amount and the rate |
| 15 | Same with the switch off (the default) | The peso transfer fails and is recorded; nothing is paid twice |
| 16 | Compare Stripe's balance movements with the admin costs page | Equal to the cent |
| 17 | Block `js.stripe.com` at checkout | A message says the form isn't loading; nothing is charged |
| 18 | Stop the API between the payment and its confirmation, then start it | The webhook confirms the booking once |
| 19 | Cards from the US and the Philippines, PHP 5,000 | Stripe's fee is 4.29% and 5.78%, as in the [fee audit](../../audits/processing-fee-audit-2026-12-31.md) |

Known limits, not defects: a booking with a paid later change isn't converted (14). Suppliers in the Philippines can't be paid.

## Results

| # | Result | Revision | Evidence |
|---|---|---|---|

## When it is done

Every scenario has a result with evidence, and each defect is fixed and tested again or accepted by the owner. **Even then the payment system isn't ready for production:** a test on a real phone, the payout provider and the legal answers remain open.
