---
title: Processing fee audit and recommendation
status: awaiting owner decision (D23)
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Processing fee audit and recommendation

**In short:** a card issued in the Philippines costs FoxPassport 5.4% plus USD 0.30 (about PHP 19) per payment. At today's fees, **every direct gear, service or venue booking paid in pesos with such a card loses money**. Events just cover the card cost. Neither covers a payout abroad on top. Nothing was changed; the 3% fee stays until the owner decides.

## What a payment costs

Measured in Stripe test mode on 2026-12-31, on our US account:

| Card | Payment | Settled | Stripe's fee | Share |
|---|---|---|---|---|
| US | PHP 5,000 | USD 77.81 | USD 3.34 | 4.29% |
| Philippines | PHP 5,000 | USD 77.81 | USD 4.50 | 5.78% |
| Japan | PHP 5,000 | USD 77.81 | USD 4.50 | 5.78% |
| US | USD 100 | USD 100 | USD 3.20 | 3.20% |
| Japan | USD 100 | USD 100 | USD 4.70 | 4.70% |

So the parts are 2.9% + USD 0.30, plus 1.5% for a card from outside the US, plus 1% when the currency is converted. For our account, a Filipino customer's card is a foreign card.

The 3.9% reported earlier today came from US test cards. It was too low for our real customers.

**Not confirmed:** the rates of the live account. One older Stripe page gives 1% for foreign cards instead of 1.5%. The live dashboard or the contract settles it.

## What FoxPassport charges today

| Booking | On top of the price | Who covers the card cost |
|---|---|---|
| Event package | Commission (to the EventFoxer), 5% FoxPassport fee, 3% processing fee | The 3%, then FoxPassport's 5% |
| Direct gear, service or venue | 5% FoxPassport fee | FoxPassport's 5% |
| Direct gear or service of a Supplier with the "lower fees" reward | Nothing | FoxPassport, all of it |
| Sponsorship | 5% FoxPassport fee | The recipient: 5% **again**, plus 2.9% + 15, are taken from their part |
| Token packs (PHP 50, 100, 200) | Nothing | FoxPassport |

The 5% is the default. An admin can set another rate per category, so the live rates must be checked.

## What is left, in pesos

After the card cost and before payouts, for a card from the Philippines. USD 1 = PHP 64.26. The event has a 10% commission.

| Booking | Price 1,000 | Price 5,000 | Price 20,000 |
|---|---|---|---|
| Direct, 5% | **-25.98** | **-52.78** | **-153.28** |
| Direct with the "lower fees" reward | **-73.28** | **-289.28** | **-1,099.28** |
| Event, 5% + 3% | **-3.00** | 62.12 | 306.32 |
| Sponsorship | 68.02 | 357.22 | 1,441.72 |

Selling Tokens costs 44% of a PHP 50 pack, 25% of a PHP 100 pack and 15% of a PHP 200 pack.

## Other costs

| What | Cost | Who bears it |
|---|---|---|
| Refund | Refunding is free, but Stripe keeps its fee. A refunded payment of PHP 5,250 loses about PHP 303 | FoxPassport |
| Chargeback | USD 15 each (about PHP 964), won or lost, in our test account. Stripe's site also lists USD 15 for answering one, returned when won | FoxPassport |
| Payout with Stripe Connect, where it is available | 0.25% + USD 0.25, from 0.25% more across borders, and USD 2 for each Supplier paid in a month | FoxPassport (D20) |
| Payout to the Philippines | No provider yet. At Global Payouts' published prices, PHP 210.64 on a 5,000 payout | FoxPassport (D20) |

No payout cost has been charged in the test account yet, so those are published prices, not measurements.

## Options

What is left on a PHP 5,000 booking, and after a payout abroad at Global Payouts' prices:

| Option | Direct | Event | After the payout |
|---|---|---|---|
| Today | -52.78 | 62.12 | -263.42 / -148.52 |
| A. Also charge 3% on direct bookings | 89.12 | 62.12 | -121.52 / -148.52 |
| **B. Cover the full card cost: 6% on direct, 6.5% on events** | **231.02** | **227.67** | **20.38 / 17.03** |

**Correction, 2026-12-31:** the event figures after the payout count one payout. An event pays at least two people, so with B it loses about PHP 149 at these prices. The [team summary](../deliverables/rmValdez/2026-12-31-payment-decisions-for-the-team/service-fee-decision.md) compares 11.5%, 12%, 13% and 15%.

With B, a direct booking under about PHP 385, or an event under about PHP 390, still loses money because of the fixed USD 0.30.

## Recommendation

1. **Choose option B.** It keeps about 4.6% of the price for FoxPassport, close to the 5% intended.
2. **Show it as part of one FoxPassport service fee: 11% on direct bookings and 11.5% on events**, in the price from the first page, the same however the customer pays. Philippine legal commentary says a "processing fee" added for paying by card can be an illegal surcharge, whatever it is called. The event page has such a line today. **A lawyer must check this before launch, even if no rate changes.**
3. **Let the "lower fees" reward waive only the 5%,** never the part that pays Stripe.
4. **Set a smallest booking amount,** about PHP 400, or add a small fixed amount.
5. **Drop the PHP 50 Token pack,** or accept its cost.
6. **Decide on sponsorships:** the payer and the recipient each pay 5% today. The 2.9% + 15 taken from the recipient is a placeholder in the code, not Stripe's real fee.
7. **Group payouts by day (D20)** once a provider is chosen. On small bookings the payout's fixed fee costs more than the margin.
8. **Ask Stripe for a better price** for Philippine cards, in the [provider questions](../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/provider-questions.md).

Bookings already made keep the fees stored with them.

## Sources

- Code: API `staging` at `d680f260`, in `src/config.ts`, `pricing/event-breakdown.ts`, `asset-booking`, `service-booking`, `booking` and `payment/payout.service.ts`.
- [Stripe pricing](https://stripe.com/pricing), [Connect pricing](https://stripe.com/connect/pricing), [fees on refunds](https://support.stripe.com/questions/understanding-fees-for-refunded-payments), read on 2026-12-31.
- [Legal commentary on card surcharges in the Philippines](https://www.respicio.ph/commentaries/can-stores-charge-more-for-credit-card-payments). It is not legal advice, and the law itself was not read.
