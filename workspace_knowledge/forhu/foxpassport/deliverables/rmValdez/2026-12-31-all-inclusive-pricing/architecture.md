---
title: All-inclusive pricing
status: active
updated: 2026-12-31
created_by: rmValdez
updated_by: []
---

# All-inclusive pricing

Asked for by the owner on 2026-12-31: a customer sees one price with everything in it, before choosing an item, after every change, and on the receipt. Admins and Event Foxers can change every rate that goes into it.

## How a price is made

The API works out every price. For each item in an event:

| Part | Worked out from | Who gets it | Who sets the rate |
|---|---|---|---|
| Supplier's price | Rate, quantity and dates | Supplier | Supplier |
| Commission | Supplier's price | Event Foxer | Event Foxer, on My Events (Web) or Events (Mobile) |
| FoxPassport fee, 5% | Supplier's price | FoxPassport | Admin, on Platform Fees |
| Processing fee, 3% | Supplier's price | Covers card costs | Admin, on Platform Fees |

- Every fee is worked out from the Supplier's price, never from another fee.
- The total is the sum of the items' whole prices.
- The parts are stored on each item when it is booked. Payouts, refunds and commission read them, so a later rate change doesn't touch an event already booked.
- Gear, services and venues booked directly have one fee, 5%, and no processing fee.

**Example, from the browser check:** gear at PHP 1,000 a day for 2 days, with a 10% commission: 2,000 + 200 + 100 + 60 = **PHP 2,360**.

## What each fee setting covers

`GET` and `PUT /v1/admin/platform-fee-configs/settings`: event items, event processing, venues, gear, services, sponsorships. A rule for one category, or for a set time, still wins over the general rate.

## When something changes

| Change | What happens |
|---|---|
| Leaving out an optional package item, before booking | The API prices the package again |
| Adding gear or a service before paying | Its whole price is added to the total at once. It comes off if the Supplier refuses, doesn't answer, or the customer removes it. Payment waits until every Supplier has answered |
| Total changes while a payment page is open | The API refuses the old amount, and the page has to be loaded again |
| Adding an item after paying | Not possible |
| New dates, times or quantity on a direct booking, after paying | A change request, priced by the API with its fee. The customer pays or gets back the difference |
| A replaced Supplier in a paid event | The customer accepts first, then pays or gets back the difference |

## What the audit found

| Finding | Fix |
|---|---|
| **An item added to an unpaid booking wasn't charged.** The customer paid the old total, and the added Supplier was still due a payout. Mobile customers could do this | [api#1020](https://github.com/FORHU/fox-passport-republic-api/pull/1020) |
| On Web, the panel for adding items was on a page no customer could open | [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695): it is on the booking page |
| Web and Mobile showed the Supplier's price for an item to add, not what it adds to the total | [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695), [mobile#848](https://github.com/FORHU/fox-passport-republic-mobile/pull/848) |
| Mobile showed the Supplier's price for optional package items | [mobile#848](https://github.com/FORHU/fox-passport-republic-mobile/pull/848) |
| The Web invoice didn't add up: the processing fee was missing, and refused items were listed | [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695) |
| The processing fee and the direct booking fees could only be changed on the server | [api#1021](https://github.com/FORHU/fox-passport-republic-api/pull/1021), [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695) |
| Event Foxers had no way to set their commission, so it stayed 0% | [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695), [mobile#848](https://github.com/FORHU/fox-passport-republic-mobile/pull/848) |

Already right: the package price before booking, direct bookings, change requests, replaced Suppliers, and refunds.

## Known gaps

- **Asking an Event Foxer for a custom event (Web):** the estimate adds the Suppliers' prices of the extras, without fees. It is marked as an estimate, and the Event Foxer sets the final price.
- **Package with only a venue (Web):** its booking page doesn't offer adding items, because it can't be told apart from a venue booked directly.
