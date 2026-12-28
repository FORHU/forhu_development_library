---
title: One price from quote to payment
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-28
---

# One price from quote to payment

Owner instruction of 2026-12-21, after Codex's QA findings QA-001 and QA-002. Read from the code on `staging`: API `629b318c`, Web `d5e675a8`, Mobile `b5088b5c`. Work and tests are in [deliverables.md](deliverables.md); a plain explanation is in [diagrams.md](diagrams.md).

**In short**

- The API charged the right amounts. Web showed wrong ones, because its pages did their own sums.
- Web gear and service bookings didn't work at all. This is also true on `main`.
- The fix needs no migration and changes no charge: the API gives every booking type a quote, and Web shows only that.
- One real repricing problem remains in the API: [changing a booking](#4-what-happens-to-an-accepted-price) charges it again at today's price. It needs your decision.

## 1. Causes

| Finding | Cause | Effect |
|---|---|---|
| **New: gear and services can't be booked on Web** | The page sent `totalAmount`; the API refuses it with `400`. Gear hid the error and opened a checkout with no booking | No booking, no charge |
| **QA-001** package | The page used the package's one-day price. The API charges each day | ₱48,600 shown, ₱97,200 booked |
| **QA-002** service | The page looked for rates named `per_session` or `per_event`. The API has neither, so every other rate was read as hourly, for 3 hours | One-time ₱8,000 shown as ₱24,000 |
| **Gear** | Every rate was shown as "/ day". The page also counted one day fewer than the API | Wrong unit and total |
| **Services on separate days** | The page added up hours per day. The API charges from the first start to the last end | Two days of 3 hours: 6 hours shown, up to 51 charged |
| **Editing gear** | The editor turned an hourly, weekly, monthly or yearly rate into a daily one when saving | The owner's price changed without notice |

No incorrect charge was found. Each charge followed the API's rules, but people could have agreed to a lower price than they were charged.

## 2. Where prices are worked out

All of it is in the API. These parts already existed and are reused:

| Part | Does |
|---|---|
| `utils/pricing.ts` | Periods for each rate; price × quantity × periods |
| `utils/booking-days.ts` | Days of a package or venue booking, at most 60 |
| `pricing/venue-price.ts` | Venue price, with guests over capacity |
| `pricing/event-breakdown.ts` | Package and quotation lines: Foxer price, commission, FoxPassport fee, processing fee |
| `PricingSvc` | Fee rules, vouchers and automatic discounts |
| Price previews | Existed for venues, gear and services, not packages |

**Added:** `pricing/price-quote.ts`, the shared shape of a quote and the check that it's still right.

## 3. The quote contract

| Booking | Quote | Booked by |
|---|---|---|
| Package | `GET /bookings/package-price-preview` (new) | `POST /bookings/from-template` |
| Venue | `GET /bookings/venue-price-preview` | `POST /bookings/draft` |
| Service | `GET /service/bookings/price-preview` | `POST /service/bookings` |
| Gear | `GET /asset/bookings/price-preview` | `POST /asset/bookings` |
| Match quotation | The quotation itself, stored line by line | Accepting it |

Every quote returns:

| You asked for | Field |
|---|---|
| Billing unit, unit price, periods, quantity | `billingRate`, `unitPrice`, `periods`, `quantity` |
| Dates and interval | `startAt`, `endAt` |
| Subtotal, discounts, fees, final amount | `subtotalAmount`, `discountAmount`, `voucherCode`, `platformFeeAmount`, `totalAmount` |
| Currency | `currency` |
| Included and optional items (package) | `optionalItems` with what each adds, `fullTotalAmount` |
| Package commission and processing fee | `hostMarkupAmount`, `processingFeeAmount` |
| Extra guests (venue) | `extraGuests`, `extraGuestsAmount`, `needsApproval` |
| Booking type | The endpoint itself |
| Taxes | None. FoxPassport has no tax rule today |

Always true: `subtotalAmount - discountAmount + platformFeeAmount = totalAmount`.

**How long a quote lasts.** It isn't stored and holds nothing. The app sends back the total it showed as `quotedTotal`. The API prices the booking again, and if the total differs by a cent it answers `409 PRICE_CHANGED` with the new quote. Nothing is booked. This avoids a new table, expiry jobs and prices held open.

## 4. What happens to an accepted price

| Step | Uses | Safe from later price changes? |
|---|---|---|
| Package and public event booking | Totals on the Event, and each line's price, commission and fees | Yes |
| Match quotation | Every line stored with the quotation, then copied to the booking | Yes |
| Venue, gear and service booking | Stored total, fee and discount | Yes |
| Checkout and PaymentIntent | The stored amounts, less what's paid | Yes |
| Invoice | A copy of the amounts | Yes |
| Cancellation and refund | Share of what was paid, with the policy saved at booking | Yes |
| Provider payout | Stored line price, or stored total less the fee | Yes |
| Investor share | A percentage of that payout, for shares the owner accepted | Price yes. The percentage is read when paying out, not saved with the booking |
| **Changing a venue, gear or service booking** | On `staging`: today's listing price, for the whole booking. In review: the accepted price for what stays, today's price for what is added | **In [api#867](https://github.com/FORHU/fox-passport-republic-api/pull/867) (section 7)** |

The old behaviour was found by reading the code: any change could cost the Citizen more if the Foxer had raised the price, and the discount was dropped.

## 5. Compatibility and migration

- **Database:** none for quotes. [api#867](https://github.com/FORHU/fox-passport-republic-api/pull/867) adds one table (`booking_price_lines`), two enums and two nullable columns; it changes no existing row.
- **Older apps:** all changes add fields. An app that doesn't send `quotedTotal` books as before. Android on the stores shouldn't be affected; test T17 confirms it.
- **Release order:** API first, then Web. Today's API refuses `quotedTotal` and has no package preview, so the new Web can't book against it.
- **Mobile** already uses the API's quotes for venues, gear and services. Its packages multiply the one-day price by the number of days. The total normally matches, but each line is rounded separately, so it can be off by cents. [mobile#742](https://github.com/FORHU/fox-passport-republic-mobile/pull/742) moves packages to the new preview and sends `quotedTotal` for all four booking types. Against today's API it behaves as before.
- **Still different on Mobile:** a one-day hourly service has no end time, so it's charged for 1 hour. Web asks for the hours and starts at 3.

## 6. Decisions for you

**Decided by the owner on 2026-12-21.** The answers and their issues are in [6a](#6a-owner-decisions-2026-12-21). The table below is the question as it was asked.

| # | Question | Today | Recommendation |
|---|---|---|---|
| B1 | Should a package choose how it's billed? | Every package costs its price for each day, one-time items included | Yes, later: the Event Foxer picks **per day** or **per event**. Existing packages stay per day |
| B2 | What does a one-time service cover? | One price, however long the booking | One price for one booking on one day. More days need more bookings |
| B3 | Services on separate days | One stretch, with nights and days between charged. Web now says so | One booking with several sessions, each charged and held separately. Until then, allow only days in a row |
| B4 | The "Other" billing option | Offered in the Studio, refused by the API when saving | Remove it |
| B5 | Changing a booking (api#851) | Everything is charged again at today's price | What was bought keeps its price and discount. Added time or units cost today's price, shown first |
| B6 | Gear by the hour | Full days, so 24 hours for each day | Ask for a start and end time |
| B7 | "Flat Rate" gear | Saved as one-time, then multiplied by quantity | Charge it once, whatever the quantity |
| B8 | Extra items added to an event of several days, and event requests | Charged for one day, while the package is charged for each day | Charge each day, like the package |
| B9 | Leaving out a required item | The API lets an app leave out any item; the apps only offer optional ones | The API refuses it |

**The ones that matter most:** B3, B5 and B8 change what people pay. B4 and B9 are small and safe to approve now.

## 6a. Owner decisions, 2026-12-21

The owner's direction: the API is the only source of prices for Web, Mobile, booking, quotation, payment, invoice, cancellation, refund, payout and revenue sharing. Apps never work out a payable amount themselves.

| # | Decision | Issue | State |
|---|---|---|---|
| B1 | **Approved.** Packages can be priced per day or per event. Existing packages keep today's behaviour (per day). Selling-price rule: [owner decision, 2026-12-28](../../../owner-decisions-and-actions.md#answered) | [api#858](https://github.com/FORHU/fox-passport-republic-api/issues/858) | Merged to `staging` 2026-12-28 |
| B2 | **Revised.** A one-time service covers the agreed booking scope, which can span several days (event coordination, for example). Not limited to one calendar day | Part of [api#857](https://github.com/FORHU/fox-passport-republic-api/issues/857) | Web already allows days in a row for one-time services (app#621) |
| B3 | **Approved with changes.** Several sessions in one service booking; charge the reserved sessions, not the gaps. Until then, prevent ambiguous selections. Days in a row alone don't solve the overnight charge | [api#857](https://github.com/FORHU/fox-passport-republic-api/issues/857); interim [app#621](https://github.com/FORHU/fox-passport-republic-app/issues/621) | Interim in review: an hourly service is one day; other rates need days in a row |
| B4 | **Approved.** Remove unsupported billing options from the Studio | [app#620](https://github.com/FORHU/fox-passport-republic-app/issues/620) | In review: [app#622](https://github.com/FORHU/fox-passport-republic-app/pull/622) |
| B5 | **Approved.** Keep the accepted unit prices, quantities, discounts and fee rules. Additional purchases are quoted separately at today's price and accepted explicitly. Never reprice the whole booking. Rules for reductions, replacements, rescheduling, discounts, refunds and payment differences must be defined before those cases are built | [api#851](https://github.com/FORHU/fox-passport-republic-api/issues/851), [app#624](https://github.com/FORHU/fox-passport-republic-app/issues/624), [mobile#746](https://github.com/FORHU/fox-passport-republic-mobile/issues/746) | In review: [api#867](https://github.com/FORHU/fox-passport-republic-api/pull/867), [app#625](https://github.com/FORHU/fox-passport-republic-app/pull/625), [mobile#749](https://github.com/FORHU/fox-passport-republic-mobile/pull/749). Rules in section 7 |
| B6 | **Approved.** Hourly gear needs a start and an end time | [app#621](https://github.com/FORHU/fox-passport-republic-app/issues/621) | In review on Web. The API already charges the hours between start and end. Mobile after Web |
| B7 | **Revised.** Tell one-time per-unit prices apart from flat rates. Don't make existing one-time gear independent of quantity; keep suppliers' prices unless an approved conversion is made | [api#859](https://github.com/FORHU/fox-passport-republic-api/issues/859) | Planned |
| B8 | **Revised.** Added items follow their own billing method, quantity and reserved time. Don't multiply every added item by the package's days | [api#860](https://github.com/FORHU/fox-passport-republic-api/issues/860) | Planned. Today's behaviour to be confirmed in code first |
| B9 | **Approved.** The API enforces required package items. Venue lines stay a choice between venues; leaving out all of them was already refused | [api#856](https://github.com/FORHU/fox-passport-republic-api/issues/856) | In review: [api#861](https://github.com/FORHU/fox-passport-republic-api/pull/861) |

**Priority set by the owner.** P0: Web gear and service booking, shown vs charged price, gear editing keeping its rate. All three are in api#852 and app#616. P1: B9, B4, B5 and booking changes, hourly gear and service times, then the rest. Web first, with the API it needs; Mobile follows unless compatibility or financial integrity needs it sooner.

**Also asked for, not started:**
- Check the complete quote (a fingerprint of every line), not only its total, when booking. Follow-up design.
- Review changes to investor percentages separately. Existing revenue-sharing agreements are never changed silently. Today the percentage is read at payout time ([section 4](#4-what-happens-to-an-accepted-price)).
- Codex: reproduce QA-001, QA-002, api#851 and the gear and service booking failures; test every billing method for package, venue, gear, service and match quotation, live, through payment, invoice, cancellation, refund, payout and investor share. Payment and refund need a working Stripe sandbox key.

## 7. Changing a booking (B5, api#851)

**Owner's rules (2026-12-21).** An accepted purchase is never priced again. Only newly bought days, hours, units or guests are charged, at today's price and percentage fee. The fixed fee isn't charged twice in one booking. The original voucher and automatic discounts stay on the original purchase; additions get none in this phase. A reduction is refunded from the accepted purchase's own terms and the cancellation policy that applies.

**Design.** Each purchase is a row in `booking_price_lines` (`original`, `addition`, `reduction`), only ever added. The booking's amounts are the sum of its rows, so payouts and refunds read recorded fees, not a fixed 5%. The quote is stored with the request, and approval, payment and the change all use it. The code's own record is API ADR 0003.

| Booking | Applies here? |
|---|---|
| Venue booked directly | Yes, with extra guests |
| Gear | Yes: dates and quantity |
| Service | Yes: dates. Guests never change its price |
| Package, public event, match | No. They already keep an agreed price per Supplier line (ADR 0010) and change through their own flow |

**Approved by the owner on 2026-12-21, with conditions:**
1. A reduction comes off the latest purchase first. Each reduction names the purchase it comes off, so every purchase shows what is left, refunded and kept.
2. The fixed fee isn't refunded when only part of a booking is removed. A full cancellation follows its own policies.
3. Moving the same length, quantity and scope to other dates is free, even if the listing's price has changed. It needs free dates, the provider's approval and 48 hours' notice before both starts (the rule package events already have). Anything added is charged.
4. The refund percentage is the one that applies when the change is asked for. It is stored with the request, and a late approval doesn't move it.
5. An approved change must be paid within 48 hours, or before the booking starts if that is sooner. If it isn't, the change ends and the booking stays as it is.
6. Making a booking smaller and then cancelling never refunds more than cancelling it outright. Earlier refunds and each purchase's own terms are counted.

**Refunds that recover by themselves.** A change or a cancellation and the refund it owes are saved in one transaction, so the two can't collide. The refund is then sent to Stripe, and sent again every 5 minutes until Stripe answers, without ever paying twice. An admin only sees one that Stripe will never make.

**Older bookings.** Only their totals were recorded. The unit price worked out to price a change is marked as an estimate and never shown as history.

**Not covered here:** price differences on package changes, which the payment webhook doesn't settle ([api#873](https://github.com/FORHU/fox-passport-republic-api/issues/873)); past changes charged or paid out wrongly, which [api#874](https://github.com/FORHU/fox-passport-republic-api/pull/874) lists without changing anything.
