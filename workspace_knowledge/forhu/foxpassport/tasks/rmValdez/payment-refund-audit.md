---
title: Payment, refund and payout audit
status: in progress
updated: 2027-01-01
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: claude
priority: 1
dependencies: []
---

# Payment, refund and payout audit

## Status and resume point

- **State:** in progress. Everything found so far is fixed and on `staging`; payments on a real phone are still to be tried.
- **Assigned agent:** Claude (work split of 2026-12-31 on the [agent board](../../agent-board.md))
- **On `staging` (owner's instruction, 2026-12-31):** api#1010, api#1011, api#1012 (`908c1da0`) and app#686 (`0610349c`). The three API fixes were tested together first: 6,006 passed, 1 skipped. One test timed out under load in the first run and passed when its part was run again. Nobody but Claude has reviewed them.
- **Also on `staging`:** [api#1013](https://github.com/FORHU/fox-passport-republic-api/pull/1013) to [api#1018](https://github.com/FORHU/fox-passport-republic-api/pull/1018), [app#687](https://github.com/FORHU/fox-passport-republic-app/pull/687) to [app#693](https://github.com/FORHU/fox-passport-republic-app/pull/693), [mobile#846](https://github.com/FORHU/fox-passport-republic-mobile/pull/846), [mobile#847](https://github.com/FORHU/fox-passport-republic-mobile/pull/847). Last full API run: 6,061 passed, 1 skipped. Nobody but Claude has reviewed them.
- **Not fully verified, not ready for production.** Codex does the [independent check](independent-payment-verification.md).
- **Prices and rates:** [all-inclusive pricing](../../deliverables/rmValdez/2026-12-31-all-inclusive-pricing/architecture.md), with api#1019 to api#1025, app#695, app#696, app#697, mobile#848 and mobile#849. One service fee is built and switched off.
- **Fees:** [audit and recommendation](../../audits/processing-fee-audit-2026-12-31.md), waiting for the owner (D23).
- **Continues in** [Mobile vouchers, event links, Android and changes after payment](mobile-vouchers-and-event-links.md): start there. `staging` on 2027-01-01: API `d39ca631`, Web `d5317b11`, Mobile `d8de984d`.
- **Next:** (1) a person reviews the merged PRs; (2) test payments on a real phone; (3) Supplier payouts, in [their own task](supplier-local-currency-payouts.md).
- **Decisions:** [payment, payout and Token decisions](../../requirements/payment-decisions-2026-12.md).
- Nothing went to `main`, was deployed, or used real money.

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
| 8 | Tokens and voice messages stayed with the buyer after their payment was refunded or charged back | FoxPassport | [api#1013](https://github.com/FORHU/fox-passport-republic-api/pull/1013) |
| 9 | A cancelled and refunded gear or service booking still said "Payment received" and "Awaiting payment confirmation" on Web; an unpaid one also ticked it | Customer | [app#687](https://github.com/FORHU/fox-passport-republic-app/pull/687) |
| 10 | Web checkout named the Supplier by internal ID | Customer | app#687 |
| 11 | The Mobile Wallet would call taken-back Tokens "Topped up Tokens" | Customer | [mobile#846](https://github.com/FORHU/fox-passport-republic-mobile/pull/846) |
| 12 | Gear and service bookings were missing from My Bookings on Web, so after paying only a notification led back to them | Customer | [app#692](https://github.com/FORHU/fox-passport-republic-app/pull/692) |
| 13 | The order number shown after paying for a venue, gear or service on Web was random and matched no record | Customer | [app#693](https://github.com/FORHU/fox-passport-republic-app/pull/693) |
| 14 | Gear and services booked but never paid for blocked their dates for good | Supplier | [api#1019](https://github.com/FORHU/fox-passport-republic-api/pull/1019) |
| 15 | An item added to an unpaid event wasn't added to the total, but its Supplier was still due a payout | FoxPassport | [api#1020](https://github.com/FORHU/fox-passport-republic-api/pull/1020) |
| 16 | The Web invoice left out the processing fee and listed refused items, so it didn't add up | Customer | [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695) |
| 17 | Gear or a service added to a venue booked on its own had no FoxPassport fee | FoxPassport | [api#1022](https://github.com/FORHU/fox-passport-republic-api/pull/1022) |
| 18 | A quotation line for several items showed its price times the quantity twice. The total and the charge were right | Customer | [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696), [mobile#849](https://github.com/FORHU/fox-passport-republic-mobile/pull/849) |
| 19 | If the success page and Stripe's message arrived together, one charge could be recorded as two paid payments. The customer was charged once | Our records | [api#1024](https://github.com/FORHU/fox-passport-republic-api/pull/1024) |
| 20 | Opening the success page again after a partial refund marked the payment as fully paid | Our records | [api#1024](https://github.com/FORHU/fox-passport-republic-api/pull/1024) |
| 21 | A venue voucher's use wasn't counted when only Stripe's message arrived | FoxPassport | [api#1024](https://github.com/FORHU/fox-passport-republic-api/pull/1024) |
| 22 | A venue booked with a voucher FoxPassport pays for, with gear or a service added, was underpaid by the discount | Supplier | [api#1025](https://github.com/FORHU/fox-passport-republic-api/pull/1025) |
| 23 | A voucher for one use could be put on several unpaid bookings, and all of them paid | FoxPassport or the Supplier who offers it | [api#1025](https://github.com/FORHU/fox-passport-republic-api/pull/1025) |

Defects 1 to 6 and 19 to 23 have tests that failed on the old code. Defect 15 too. api#1013, api#1020 and api#1022 have database migrations that only add columns.

## Found, not fixed

Nothing open.

## Questions answered, 2026-12-31

- **The 409 while Stripe reported a payment** was defect 19 in its mild form: the database refused the second record, and Stripe's retry then succeeded. That booking has one PHP 16,940 payment, refunded once. A repeated message now finds the payment already recorded and changes nothing.
- **"Not found" (404) from the booking chat** is expected. A booking has no group chat until it is booked, and Web and Mobile then show none.

## Checked, no defect found

By reading the code: event cancellation, gear and service cancellation, admin refunds, paid booking changes, refund retries, refunds made in Stripe's dashboard, payout sending and retries, the 72-hour wait, payout deductions and investor shares, and chargeback recording. Mobile shows success only after the API confirms a payment.

## Checked against Stripe test mode

| Check | Result |
|---|---|
| Second payment of a gear booking is refunded, the first is kept | Passed (api#1010) |
| Older sponsorship page closes when a new one opens | Passed (api#1010) |
| US dollar gear booking: the Supplier is paid once, even when the payout is asked for twice | Passed |
| Full refund after that payout: the customer gets all of it, and the Supplier's payout is taken back | Passed |
| Chargeback before the payout: nothing is sent | Passed |
| Peso booking: payout to the Supplier | **Fails, see below** |

## Checked in a browser, 2026-12-31

Web `staging` with the api#1013 branch, Stripe test mode, made-up people.

| Journey | Result |
|---|---|
| Gear booking, declined card | Clear message, nothing charged |
| Same booking, good card | Confirmed once, PHP 1,050 paid |
| Cancel it | Full refund at Stripe, booking cancelled, customer notified |
| Pay one booking from two tabs | Second tab refused, one charge |
| Buy 250 Tokens on Stripe's page, then refund at Stripe | 250 credited, then taken back, shown in the Wallet history |
| Service, venue and event package, good card | Confirmed, PHP 2,100, 6,300 and 12,960 paid |
| Service paid with Stripe's disputed test card | On the admin chargeback page, with its evidence date |
| Booking reference after paying (app#693) | The same on the success page, the booking page and in the database. Gear, service and event with new payments, venue with an earlier paid booking |
| New gear and service bookings in My Bookings (app#692) | Listed, and they open the right booking |
| Stripe can't be reached | The page says the form isn't loading (app#690) |

## Supplier payouts abroad

The live Stripe account is in the US (owner, 2026-12-31), so peso payouts fail there as they do in test mode. The way forward is in the [payout design](../../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/architecture.md).

## Not checked

- Whether slow payment methods are on in the live Stripe settings (defect 1 needs one).
- **Mobile on a phone.** There is no Android emulator on this PC. Its automated tests ran: 3,149 passed and 5 failed outside the change. Four pass when run alone; the fifth also fails on `staging` on this PC, but not on GitHub.
- Two payouts or refunds racing against real Stripe; those are covered with simulated Stripe only.
