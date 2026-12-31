---
title: Payment, payout and Token decisions
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2027-01-01
---

# Payment, payout and Token decisions

Decided by the owner (rmValdez) on 2026-12-31. The next free numbers in the [decision register](../owner-decisions-and-actions.md) are used, so these are D16 to D22. D19 to D22 were answered later the same day.

## Decided

| # | Decision |
|---|---|
| D16 | FoxPassport keeps its existing Stripe account, which is registered in the US. International Supplier payouts are added to it |
| D17 | Suppliers are paid in their own currency: PHP in the Philippines, USD in the US, and so on. Manual payouts are not the default |
| D18 | Bought Tokens are not refundable. A payment that is undone anyway (a refund the law requires, an unauthorized payment, a chargeback) takes back the unspent Tokens it bought |
| D19 | **Spent Tokens.** FoxPassport bears what can't be taken back. Every loss is in the financial ledger and admins see it. Earned Tokens and other purchases are never touched. Repeated or suspicious chargebacks are flagged for an admin |
| D20 | **Fees.** FoxPassport pays the standard payout and conversion fees. Suppliers get their agreed net earnings in their own currency, and see the rate and the amount. Conversion and payout costs are tracked apart. Payouts may be grouped, but never sent before the 72 hours are over |
| D21 | **Recovery after a payout.** Taken off later payouts only when the Supplier's signed agreement says so. The balance owed can be audited, and nothing is recovered twice. The existing refund and payout protections stay |
| D22 | **Payouts abroad.** Compare Stripe Connect, Global Payouts and other companies. No commitment to Global Payouts until it is shown to suit FoxPassport. Real payouts abroad stay blocked until the legal and provider approvals are in |

## How D19 is applied

- "Repeated" means two or more disputed payments by the same person that FoxPassport didn't win.
- "Suspicious" means the Tokens were spent before the dispute.
- A flag blocks nobody. An admin records who was responsible, and that closes the review.

## Still open

| Question | Who |
|---|---|
| May FoxPassport pay third parties this way without its own money transmitter licence, and which provider's licence covers it? | Lawyer, then the provider in writing |
| Do the Supplier agreements allow taking money off later payouts? The clause isn't approved, so D21 can't be switched on | Owner, lawyer ([api#945](https://github.com/FORHU/fox-passport-republic-api/issues/945)) |

## Waiting for the owner

**D23, service fee.** Decided 2026-12-31: one FoxPassport service fee for all ordinary bookings, never together with the processing fee, with other rates only when turned on. Bookings already made keep their fees. **The percentage is not decided,** and the fee can't be activated until it is; today's 5% and 3% stay. The [fee audit](../audits/processing-fee-audit-2026-12-31.md) first proposed 11% and 11.5%. The [team summary](../deliverables/rmValdez/2026-12-31-payment-decisions-for-the-team/service-fee-decision.md) now compares 11.5%, 12%, 13% and 15% for one rate: 13% if payouts cost about 1%, after a lawyer has checked how it may be shown.

**Owner, 2027-01-01:** use 13% only as a working figure for calculations; it is not an approved rate, and the fee stays off. For payouts, prefer companies with a low percentage cost, local-currency payouts and small fixed fees. Reward, sponsorship, Token and fee policies don't change until they are approved.

## Prices and rates (owner, 2026-12-31)

- Customers see one price with all fees in it, also for items they add and for later changes.
- Every rate can be changed in settings: FoxPassport's fees by an admin, commission by the Event Foxer.
- Built on API, Web and Mobile, on `staging`. The rates themselves wait for D23. [How it works](../deliverables/rmValdez/2026-12-31-all-inclusive-pricing/architecture.md).

## Needed from the owner

1. Send the [provider questions](../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/provider-questions.md) to Stripe and the other companies.
2. Send the [lawyer questions](../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/lawyer-questions.md).
3. Decide D23 with the team: [one-page summary](../deliverables/rmValdez/2026-12-31-payment-decisions-for-the-team/service-fee-decision.md).
4. Optional: switch on **Global Payouts** in the Stripe test sandbox (Stripe Dashboard, Global Payouts, "Get started"). It only allows a trial with test money and commits to nothing.
