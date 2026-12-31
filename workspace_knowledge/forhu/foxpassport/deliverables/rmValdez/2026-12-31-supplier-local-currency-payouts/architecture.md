---
title: Supplier payouts in local currency, architecture
status: planned
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Supplier payouts in local currency: architecture

Decisions: [D16, D17 and D20 to D22](../../../requirements/payment-decisions-2026-12.md).

## What happens today

FoxPassport charges the customer, then moves the Supplier's part to their Stripe account with a Connect transfer. The transfer is asked for in the currency the customer paid in.

The Stripe account is in the US, so every payment settles in US dollars. In test mode PHP 1,000 settled as USD 15.57. Stripe then refuses a peso transfer: from that payment, because it settled in dollars, and from the balance, because there are no pesos in it. The payout ends as `failed`. A dollar transfer of the same payment worked.

## Options checked

| Option | Philippines | Result |
|---|---|---|
| Connect transfer in the customer's currency (today) | No | Fails for every currency except USD |
| Connect cross-border payouts | No | About 35 countries, among them the US, UK, Canada, Australia, Singapore and the EEA. The Philippines and Japan are not on the list |
| **Stripe Global Payouts** | **Yes, PHP to a bank account** | Works from a US account. Must be switched on |
| Another payout company | Not checked | Only if Global Payouts is refused |

**Recommendation:** Global Payouts for Suppliers whose country Connect doesn't reach, Connect for the rest. One Supplier uses one route, chosen from their country.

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

1. **Route per Supplier.** `PaymentAccount` gains the route (`connect` or `global_payouts`), country and payout currency. Existing accounts stay on `connect`.
2. **Setup.** Suppliers on the new route enter their bank details on Stripe's own page. FoxPassport never sees or stores them.
3. **What is owed.** `Payout` keeps the amount in the customer's currency, as now, and also records the settled USD amount, the rate, the amount sent and its currency. The rate comes from Stripe, never from our display rates.
4. **Sending.** After the 72 hours and all existing holds. The attempt is saved before Stripe is asked, with one key per attempt, and an unanswered attempt is looked up before anything is sent again. This is how transfers already work.
5. **Result.** A payout is `paid` only when Stripe says it was posted. A returned payout reopens it, once.
6. **Refunds and chargebacks.** Before sending: the payout is reduced or held, as now. After sending: only recorded, until D21 is decided.
7. **Switch.** Off by default, per environment. Off means today's behaviour.

## What it touches

- **API:** payout, Stripe Connect, webhooks, schema (new columns only).
- **Web and Mobile:** payout setup, and the amount in the Supplier's currency with the rate used.
- **Overlap:** payout holds (api#984, api#998) and agreement terms (api#945). Payout holds are reused, not changed.

## Also affected: US Suppliers paid by a customer in pesos

Connect can pay them, but the transfer must be in the settled USD amount. This needs steps 3 and 4 only, not Global Payouts.
