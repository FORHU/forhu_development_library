---
title: Payment, payout and Token decisions
status: active
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Payment, payout and Token decisions

Decided by the owner (rmValdez) on 2026-12-31. The next free numbers in the [decision register](../owner-decisions-and-actions.md) are used, so these are D16 to D22.

## Decided

| # | Decision |
|---|---|
| D16 | FoxPassport keeps its existing Stripe account, which is registered in the US. International Supplier payouts are added to it |
| D17 | Suppliers are paid in their own currency: PHP in the Philippines, USD in the US, and so on. Manual payouts are not the default |
| D18 | Bought Tokens are not refundable. A payment that is undone anyway (a refund the law requires, an unauthorized payment, a chargeback) takes back the unspent Tokens it bought |

## Waiting for a decision

Work that doesn't depend on these goes on.

| # | Question | Recommendation | Blocks |
|---|---|---|---|
| D19 | Tokens already spent when their payment is undone: who bears it? | FoxPassport writes it off and an admin sees it. Someone with a second lost chargeback can't buy with a card until an admin allows it. Never take earned Tokens or later top-ups without terms that say so | Recovery of spent Tokens only |
| D20 | Who pays the currency conversion and payout fees: FoxPassport or the Supplier? | FoxPassport pays the fee per payout, and the Supplier gets the converted amount at the rate shown to them. Payouts are grouped, so the fee is paid less often | Supplier payouts abroad |
| D21 | A payout abroad can't be taken back once sent. How is a later refund or chargeback recovered? | Take it off the Supplier's next payouts, only if their signed agreement allows it. This follows D13: no automatic recovery without approved terms | Refunds after a payout abroad |
| D22 | May FoxPassport pay third parties this way? Stripe says Global Payouts suits businesses that already hold the licences to move money | Ask Stripe and a lawyer before it is switched on for real money | Real payouts abroad |

## Needed from the owner

Switch on **Global Payouts** for the Stripe test sandbox: Stripe Dashboard, Global Payouts, "Get started". It needs an administrator. Until then no payout to the Philippines can be tried, not even with test money.
