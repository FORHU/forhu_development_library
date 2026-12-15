---
title: Finance review, market prices and AI document checking (api#655)
status: active
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
---

# Finance review, market prices and AI document checking

Findings for [api#655](https://github.com/FORHU/fox-passport-republic-api/issues/655).
Code read at API `staging` `02aa6305` on 2026-12-15.

## Summary

1. **Bookings in another currency are paid out in pesos, with the same number.** A $100
   booking sends about ₱100. A ₫1,000,000 booking asks Stripe for ₱1,000,000. Fix this first.
2. **Three refund actions can run twice** if the request is sent twice at once.
3. **We lose money on small direct bookings**, and card fees take about a third of the ₱50
   voice package.
4. **Still unresolved: paying providers in the Philippines.** Stripe does not list the
   Philippines as a supported country.
5. **AI document checking is worth trialling as a helper to the admin**, not as a decision
   maker. Fix private-file protection first.

**How far to trust this:** the code findings come from reading the code. None was reproduced
with a test or a payment. Prices come from public pages checked 2026-12-15; several are
third-party sources, marked as such.

## 1. How money moves

| Stage | What happens |
| :--- | :--- |
| Customer pays | The whole amount lands in FoxPassport's Stripe balance. Events add each provider's price, the organiser's commission, a 5% fee (by default) and a 3% processing fee. Direct gear, service and venue bookings add a 5% fee only. |
| Provider is paid | When the booking is marked completed, one Stripe transfer goes to each provider, the organiser and any investor. Sponsorships are paid as soon as the sponsor pays. |
| Cancellation | The customer gets the percentage set by the cancellation policy; with no policy, 100% before the start. |
| Chargeback | Recorded for an admin. Nothing is taken back from providers automatically. |

### What works

- A provider is paid once per booking line (database uniqueness rule), and a retried transfer
  first checks Stripe for one already sent.
- A cancelled or refunded line is blocked from being paid later.
- Admins can hold a payout.
- Cancelling a paid venue or package booking refunds once, even if repeated.
- Admin refunds are capped at what was paid.
- Repeated Stripe webhooks are processed once.

### Problems found

| # | Severity | Problem | Where |
| :--- | :--- | :--- | :--- |
| F1 | **Critical** if non-peso listings are live | Payments are charged in the currency of the booking's country, but every transfer is sent as `php` with the same number. Payout records have no currency field. | `payout/payout.service.ts` `createTransfer`; `utils/currency.ts` |
| F2 | High | Event "Pay Now" bills in `PHP` and no listing-currency check was found on that path (the other payment path refuses a mismatch). A listing priced in another currency would be charged as pesos. | `payment/event-checkout.service.ts` |
| F3 | High | **Cancelling an event** has no lock. Two requests at once can each send a partial refund; with a 50% policy the customer could get 100% back. Stripe stops the total at the amount paid. | `event-checkout.service.ts` `cancelEvent` |
| F4 | High | **Approving a booking change** that lowers the price checks "pending" and then refunds, with no lock. Two approvals at once can refund twice. | `booking-edit-request.service.ts` `approve` |
| F5 | High | **Retrying a failed refund** has no lock and no Stripe idempotency key. Two clicks can refund twice. | `refund/refund.service.ts` `retryRefund` |
| F6 | Medium | A failed **gear or service** refund cannot be retried: retry needs a payment record these refunds don't have. An admin can only mark it resolved. | `refund.service.ts` |
| F7 | Medium | Marking a refund "resolved" writes only a server log line, not an audit-log entry. | `refund.service.ts` `resolveManual` |
| F8 | Medium | Taking money back from an already-paid provider leaves the payout row "paid" at the full amount, so earnings totals are too high. A failed take-back is only logged. | `payout.service.ts` `reversePayoutForSource` |
| F9 | Low | A payout waiting for the provider's Stripe setup is stored as "failed", so it is missing from their "pending" total. | `payout.service.ts` `getPayoutsForProvider` |

Issues opened 2026-12-15: F1 and F2 api#785, F3 api#786, F4 api#787, F5 and F6 api#788.
A search of API issues before that found none covering F1 to F9. Related, already closed:
api#670 (booking cancellation refunds once) and api#708 (cap on admin refunds).

**Suggested fixes**

- F1: store the currency on each payout and send that currency. Until then, refuse payment for
  non-peso bookings, or hold their payouts. **First check production** for listings or
  bookings that are not in pesos, and for payouts already sent for them.
- F2: apply the same currency check the other payment path uses.
- F3 to F5: claim the record in the database before calling Stripe, and send an idempotency
  key with every refund.

### Decisions for the owner

| Question | Why it matters |
| :--- | :--- |
| **How are providers in the Philippines paid?** | Stripe does not support accounts there, and self-serve cross-border payouts cover only the US, UK, EEA, Canada and Switzerland. Already recorded as gap 10 in the API's `docs/PAYMENTS.md`. This blocks launch with real money. |
| When a customer cancels and gets less than 100% back, who keeps the rest? | Today FoxPassport keeps all of it. The provider, whose date was held, gets nothing. We found no written decision. |
| Who bears card fees on a full refund? | Stripe does not return them, so FoxPassport loses them on every refund. |
| Should direct bookings carry the 3% processing fee events carry? | See the next section. |

## 2. Market prices

**Scope:** the prices FoxPassport sets. Providers set their own listing prices, and no real
listings were checked, so this says nothing about whether those match the market.

### Card costs compared with our fees

Stripe publishes no Philippine rate, so the benchmark is a local gateway:
[PayMongo](https://paymongo.com/pricing) charges 3.125% + ₱13.39 for local cards before VAT,
about **3.5% + ₱15** with 12% VAT. Our real Stripe cost depends on the country of our Stripe
account and may be higher, especially for foreign cards.

| Sale | Our fees | Card cost | Left over |
| :--- | :--- | :--- | :--- |
| Direct booking, ₱500 | ₱25 | ₱33 | **−₱8** |
| Direct booking, ₱5,000 | ₱250 | ₱199 | ₱51 |
| Direct booking, ₱10,000 | ₱500 | ₱383 | ₱117 |
| Event, one ₱10,000 line, no commission | ₱800 | ₱393 | ₱407 |

A direct booking loses money below about **₱1,130**.

**Where we are off**

| Price | Ours | Market | Verdict |
| :--- | :--- | :--- | :--- |
| Fee on events | 5% + 3% processing | Venue marketplaces take 15–20% from hosts ([comparison](https://www.eventsinminutes.com/blog/best-platforms-list-event-venue-2026/), third-party, not Philippine); vendor marketplaces 5–15% ([Sharetribe](https://www.sharetribe.com/create/how-to-build-marketplace-for-event-planning/)) | **Low.** There is room to raise it. |
| Fee on direct bookings | 5%, no processing fee | Same | **Too low:** barely covers card costs. Add the 3%, or a minimum fee of about ₱30–50. |
| Provider-request fee (proposed) | ₱1,000, set by admin | No comparable found | About 5% of a ₱19,000 event. Charge it with the quote payment, as proposed, so no extra fixed card fee applies. |

### Voice packages and Tokens

| Package | Price | Per message | Card cost | Share of sale |
| :--- | :--- | :--- | :--- | :--- |
| 25 messages / 250 Tokens | ₱50 | ₱2.00 | ₱17 | **34%** |
| 60 messages / 500 Tokens | ₱100 | ₱1.67 | ₱19 | 19% |
| 130 messages / 1,000 Tokens | ₱200 | ₱1.54 | ₱22 | 11% |

- Token top-ups (₱50 = 250 Tokens) match the package prices.
- **Offer GCash or Maya for small amounts.** PayMongo's GCash rate is 2.23% before VAT with
  no fixed fee, so about ₱1.25 on ₱50.
- **In the mobile app, store billing takes a different cut**
  ([mobile#611](https://github.com/FORHU/fox-passport-republic-mobile/issues/611)). Google's
  service fee [starts at 10%](https://android-developers.googleblog.com/2026/06/play-expanded-billing.html)
  on the first US$1M a year, plus a billing fee (5% in the US, UK and EEA). Google has not
  stated the Philippine billing fee. Apple was not checked.

## 3. AI checking of application files

### What it can and cannot do

| It can help with | It cannot do |
| :--- | :--- |
| Is this the document type asked for? | Prove a document is genuine |
| Is it readable, complete, not expired? | Prove the applicant is the person on it |
| Does the name match the account? | Replace the admin's decision |

### Options

| Option | Fit |
| :--- | :--- |
| A general vision model (for example [Claude](https://platform.claude.com/docs/en/about-claude/pricing): Haiku 5.5 at US$0.10 per million input tokens and US$0.50 output, up to 100,000-token prompts) | **Best for a trial.** Reads any document type. At an estimated few thousand tokens per file, well under ₱1 per application. |
| [Amazon Textract AnalyzeID](https://docs.aws.amazon.com/textract/latest/dg/how-it-works-identity.html) | **Not suitable:** its stated scope is US government documents. |
| [PhilSys eVerify](https://everify.gov.ph) or a paid identity-check vendor | The way to prove a National ID is genuine. Third-party sources say the QR check is free and API access needs onboarding and security testing; no API price was confirmed. |

The API already lists the OpenAI library, but no code outside its configuration file imports
it.

### Handling private ID files

Required before any file is sent to a model:

1. **Protect the files first.** The bucket rule blocking public reads of private files is
   still open ([api#737](https://github.com/FORHU/fox-passport-republic-api/issues/737)).
2. **Send the file from our server.** Never give the provider a link to it.
3. **Check the provider's terms:** no training on our data, how long it is kept, where it is
   processed. Sign a data-processing agreement.
4. **Tell applicants** and update the privacy notice. Government IDs are sensitive personal
   information under the Data Privacy Act. The National Privacy Commission has issued AI
   guidance (reported as
   [Advisory 2024-04](https://insightplus.bakermckenzie.com/bm/data-technology/philippines-npc-releases-new-guidelines-on-artificial-intelligence-and-child-oriented-transparency));
   we could not open it. **Have a lawyer or data protection officer confirm what it requires.**
5. **Store only the result** (flags and a short note), not ID numbers or a copy of the text.
6. **A person decides.** The AI never approves or rejects.
7. **Treat text inside a document as untrusted.** It must not be able to instruct the model.
8. **Audit** each check: which file, when, which model.

### Recommendation

Trial it in the admin review screen: show "looks like the right document", "hard to read",
"expired" or "name differs". Test on made-up documents first. Measure how often it is wrong
before using it on real applicants.

## Suggested order

1. Check production for non-peso listings, bookings and payouts (F1).
2. Fix F1 to F5.
3. Owner decides how Philippine providers are paid.
4. Owner decides the fees on direct bookings and small packages.
5. AI trial, after api#737.

## Not covered

- No accounting or tax review (VAT, withholding, official receipts).
- Reward and Token balances beyond their price.
- Real provider listing prices.
- Stripe account settings and production data.
