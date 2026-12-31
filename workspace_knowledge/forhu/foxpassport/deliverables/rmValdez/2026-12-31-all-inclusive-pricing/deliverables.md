---
title: All-inclusive pricing: steps
status: active
updated: 2026-12-31
created_by: rmValdez
updated_by: []
---

# Steps

| Step | Status |
|---|---|
| Charge for items added before payment | On `staging`, [api#1020](https://github.com/FORHU/fox-passport-republic-api/pull/1020) |
| Settings for every fee, API | On `staging`, [api#1021](https://github.com/FORHU/fox-passport-republic-api/pull/1021) |
| Web: whole prices, invoice, fee and commission settings | On `staging`, [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695) |
| Mobile: whole prices and commission setting | [mobile#848](https://github.com/FORHU/fox-passport-republic-mobile/pull/848), merges when GitHub's checks pass |
| Whole prices in the custom event estimate (Web) | To do |
| New rates (D23) | Waiting for the owner and the team. Nothing changed: 5% and 3% |
| Independent check | Codex |

## Checked

- **API:** 6,094 tests passed, 1 skipped, on the code that is now on `staging`.
- **Web:** GitHub's checks passed. Locally one test hit its 5-second limit in the full run and passed alone.
- **Mobile:** all local tests passed except one voice-note test that already failed on that PC. Not tried on a phone.
- **In a browser, Stripe test card:** a PHP 14,160 event plus PHP 2,360 of gear was PHP 16,520 on the booking page, at checkout, on the card and on the invoice. Cancelling refunded PHP 16,520.

## For the independent check

1. Add gear to an unpaid event. The total rises by the price shown, and the payment is for the new total.
2. The Supplier refuses it, or the customer removes it. The total goes back.
3. Open checkout, add an item in another tab, then pay. The old amount must be refused.
4. Change a fee in Platform Fees. A new booking uses it; an event already booked doesn't move.
5. Complete a booking with an added item. The added Supplier and the Event Foxer are paid the stored amounts.
