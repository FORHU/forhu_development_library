---
title: Supplier payouts in local currency, architecture
status: planned
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Supplier payouts in local currency: architecture

Decisions: [D16 to D22](../../../requirements/payment-decisions-2026-12.md).

## What happens today

FoxPassport charges the customer, then moves the Supplier's part to their Stripe account with a Connect transfer. The transfer is asked for in the currency the customer paid in.

The Stripe account is in the US, so every payment settles in US dollars. In test mode PHP 1,000 settled as USD 15.57. Stripe then refuses a peso transfer: from that payment, because it settled in dollars, and from the balance, because there are no pesos in it. The payout ends as `failed`. A dollar transfer of the same payment worked.

## Options compared (D22)

Read on 2026-12-31. "Not found" means the public pages don't say; it doesn't mean no.

| | PHP to a Philippine bank | Marketplace without its own licence | Supplier checks (KYC) | Published fees | Time |
|---|---|---|---|---|---|
| **Stripe Connect cross-border** | **No.** 36 countries, not the Philippines or Japan | Yes: "Covered by Stripe's licensing" | Stripe | By country | Stripe's payout schedule |
| **Stripe Global Payouts** | Yes, by wire | **Doubtful.** For "marketplaces that have the necessary Money Transmitter Licenses" | Light: name and email | USD 2.50 a payout plus conversion (to confirm) | 1 to 7 days |
| **PayPal Hyperwallet** | Its documents list PHP bank deposit and GCash; an old page, to confirm | Its licence is PayPal's, and it is made for marketplaces. Our case must be confirmed | Not found | Not found | Not found |
| **Tipalti** | Yes, local bank transfer (search result; page blocked) | Says it is licensed and serves marketplaces. To confirm | Own Supplier portal, with tax forms | Not found | 2 to 3 days |
| **Airwallex** | Yes, InstaPay or PESONet, no upper limit | Not found | Has connected accounts | 0.5% to 1% over the interbank rate; platforms get their own price | 0 to 1 day |
| **Wise** | Not confirmed for platforms | Offers "embedded payouts" to businesses without a licence, for their own customers | Agreed with Wise | Mid-market rate plus a small fee | Not found |
| **Payoneer** | Commonly used there; page blocked | Not found | Not found | Up to 2% conversion (search result) | Not found |

**Refund recovery is the same everywhere:** plan as if a payout abroad can't be taken back. Global Payouts can only be cancelled while in progress, and a reversal isn't guaranteed. The others publish nothing about it. This is why D21 matters.

**Result so far:** no provider is chosen. Global Payouts reaches the Philippines, but Stripe says a marketplace needs its own licence for it, so it isn't recommended for now. Hyperwallet and Tipalti look closest to our case because they hold licences and serve marketplaces. That is a lead, not a conclusion: each must [confirm it in writing](provider-questions.md).

**What doesn't depend on the choice** is built first: the record of what a payment settled at, the rate, the costs, and the balance a Supplier owes.

### Grouping payouts (D20)

- Once a day, all payouts of one Supplier that are past their 72 hours and not held go out as one. The fixed fee is then paid once.
- Every payout is checked again at that moment. One that is disputed or held stays behind and doesn't stop the others.
- Grouping can only make a payout later, never earlier. Waiting longer than a day, or for a minimum amount, would be a new owner decision.

## What Global Payouts offers

From Stripe's documentation, read on 2026-12-31. Confirm the prices with Stripe before relying on them.

| Country | Currency |
|---|---|
| Philippines | PHP |
| United States | USD |
| Japan | JPY |
| Singapore, Malaysia, Indonesia, Thailand, Vietnam | SGD, MYR, IDR, THB, VND |
| Australia, New Zealand | AUD, NZD |
| United Kingdom, Canada | GBP, CAD |
| Hong Kong, Taiwan, India, UAE | HKD, TWD, INR, AED |
| **South Korea** | **No KRW.** USD only, in a private preview |

- **Fees:** USD 2.50 for each payout abroad on local bank rails, or USD 25 by SWIFT, plus 0.5% to 1% for conversion. PHP appears to be 1%. Which rail the Philippines uses is not clear from the pages.
- **Time:** usually 1 to 7 days. The first move of money into the payout balance takes 7 to 14 days.
- **Can't be undone:** a payout abroad is not reversible once sent.
- **GCash and other e-wallets** are not mentioned; plan for bank accounts.

### Checked on our test account

| Check | Result |
|---|---|
| Reading payout accounts, payout intents and outbound payments | Answers normally, nothing there yet |
| Creating a made-up Supplier in the Philippines | Refused: "You must have Global Payouts enabled to use this field" |

So the refusal is about the account's setting. Whether a Philippine Supplier is accepted after that is still to be tested.

## Design

1. **Route per Supplier.** `PaymentAccount` gains the route (`connect` or the chosen provider), country and payout currency. Existing accounts stay on `connect`.
2. **Setup.** Suppliers on the new route enter their bank details on the provider's own page. FoxPassport never sees or stores them.
3. **What is owed.** `Payout` keeps the amount in the customer's currency, as now, and also records the settled USD amount, the rate, the amount sent and its currency. The rate comes from the provider, never from our display rates. Conversion and payout costs are kept apart, and FoxPassport pays them (D20).
4. **Sending.** After the 72 hours and all existing holds. The attempt is saved before Stripe is asked, with one key per attempt, and an unanswered attempt is looked up before anything is sent again. This is how transfers already work.
5. **Result.** A payout is `paid` only when Stripe says it was posted. A returned payout reopens it, once.
6. **Refunds and chargebacks.** Before sending: the payout is reduced or held, as now. After sending: the amount goes on the Supplier's balance and is taken off later payouts only if their signed agreement allows it (D21).
7. **Switch.** Off by default, per environment. Off means today's behaviour.

## What it touches

- **API:** payout, Stripe Connect, webhooks, schema (new columns only).
- **Web and Mobile:** payout setup, and the amount in the Supplier's currency with the rate used.
- **Overlap:** payout holds (api#984, api#998) and agreement terms (api#945). Payout holds are reused, not changed.

## Also affected: US Suppliers paid by a customer in pesos

Connect can pay them, but the transfer must be in the settled USD amount. This needs steps 3 and 4 only, not Global Payouts.
