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

## One service fee instead of separate fees

Asked for by the owner on 2026-12-31. **Built and switched off.** Bookings still pay 5%, and events 3% processing on top.

| | Separate fees (now) | One service fee (when approved) |
|---|---|---|
| Events, packages and added items | 5% + 3% processing | One rate |
| Venues, gear and services booked directly | 5% | The same rate |
| Processing fee | Its own setting | Always 0, whatever that setting says |
| A different rate for one kind of booking | Its own setting | Only when an admin turns it on |
| Sponsorships and Tokens | Their own rules | Their own rules |

- **Never both.** A price uses one policy. Under the one fee, the API doesn't read the separate fee rules at all, and they can't be edited.
- **Versions.** An admin saves a draft, sees it next to today's fees, and activates it with a note of where it was approved. A version that has been active can't be changed. Going back to separate fees makes a new version.
- **Locked.** Activating needs `UNIFIED_FEE_ACTIVATION_ALLOWED=1` on the server. It stays off until D23 is decided.
- **Bookings keep their policy.** Each one stores the policy it was made under. Items added later, replacements and paid changes use that one.
- **Reward.** Suppliers with the "lower fees" reward still pay no fee on direct bookings, under either policy.

Where: Admin, Platform Fees. In the API: `/v1/admin/platform-fee-configs/policy`. [api#1022](https://github.com/FORHU/fox-passport-republic-api/pull/1022), [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696).

## Fixed with it

| Finding | Fix |
|---|---|
| Gear or a service added to a venue booked on its own (possible on Mobile) had no FoxPassport fee | [api#1022](https://github.com/FORHU/fox-passport-republic-api/pull/1022) |
| The estimate for a custom event (Web) left the fees out of the extras | [api#1022](https://github.com/FORHU/fox-passport-republic-api/pull/1022), [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696) |
| A package with only a venue (Web) didn't offer adding items | [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696) |
| A quotation line for several items was multiplied by the quantity twice on screen. The total and the charge were right | [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696), [mobile#849](https://github.com/FORHU/fox-passport-republic-mobile/pull/849) |

## Known gaps

- **The custom event estimate** counts a daily or hourly extra once, because no dates are chosen yet. The page says so.

## Vouchers

- Venues, gear and services booked directly take vouchers. Event packages don't.
- The fee is worked out after the discount, to the centavo.
- FoxPassport pays for its own vouchers: the Supplier still gets the full price, also when items are added to a venue booking ([api#1025](https://github.com/FORHU/fox-passport-republic-api/pull/1025)). A Supplier's own voucher comes out of their share.
- The event payment panel on Web no longer asks for a code it can't use ([app#697](https://github.com/FORHU/fox-passport-republic-app/pull/697)). Customers couldn't reach that panel.
- **Gap:** Mobile has no way to enter a voucher yet. Its voucher button says "coming soon".
- A voucher with a limit counts unpaid bookings too. It is free again when the booking is cancelled or nobody pays within 30 minutes ([api#1025](https://github.com/FORHU/fox-passport-republic-api/pull/1025)).
