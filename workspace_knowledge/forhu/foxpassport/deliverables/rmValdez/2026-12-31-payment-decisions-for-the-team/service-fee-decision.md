---
title: Service fee, for the team to decide
status: for discussion
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Should we change our fees?

**The question:** the owner wants one FoxPassport service fee for every booking (2026-12-31). What should the rate be: 11.5%, 12%, 13% or 15%?

**Why now:** most of our customers pay in pesos with a Philippine card. At today's fees we lose money each time one of them books gear, a service or a venue directly.

## What happens now

When a customer books something for ₱5,000:

| | Direct booking | Event |
|---|---|---|
| Our fees | 5% = ₱250 | 5% + 3% processing = ₱400 |
| Stripe takes | ₱303 | ₱338 |
| **We keep** | **-₱53** | **₱62** |

Stripe takes 5.4% plus about ₱19 for each payment. Our Stripe account is in the US, so a Philippine card counts as foreign, and pesos have to be converted.

What we keep must also pay for sending the Supplier their money. We have no provider for the Philippines yet; at one published price that would be about ₱211 for this booking.

## The options

| For a ₱5,000 booking | Customer pays (direct) | We keep (direct) | We keep (event) |
|---|---|---|---|
| 1. Change nothing | ₱5,250 | -₱53 | ₱62 |
| 2. Add the 3% to direct bookings too | ₱5,400 | ₱89 | ₱62 |
| **3. One service fee: 11% direct, 11.5% events** | **₱5,550** | **₱231** | **₱228** |

For a direct booking, only option 3 still leaves something after a ₱211 payout: about ₱20. An event has at least two payouts, so there it leaves nothing.

The event amounts assume the Event Foxer adds a 10% commission. In option 3 the customer pays ₱6,075 for the event instead of ₱5,900.

## One rate for everything

A Philippine card, a ₱5,000 booking. Events include a 10% commission for the Event Foxer.

| | 11.5% | 12% | 13% | 15% |
|---|---|---|---|---|
| Customer pays, direct | ₱5,575 | ₱5,600 | ₱5,650 | ₱5,750 |
| Customer pays, event | ₱6,075 | ₱6,100 | ₱6,150 | ₱6,250 |
| **We keep before payouts,** direct / event | ₱255 / ₱228 | ₱278 / ₱251 | ₱326 / ₱299 | ₱420 / ₱393 |
| After payouts that cost 1% | ₱205 / ₱173 | ₱228 / ₱196 | ₱276 / ₱244 | ₱370 / ₱338 |
| After payouts at Global Payouts' prices | ₱44 / **-₱149** | ₱68 / **-₱125** | ₱115 / **-₱78** | ₱210 / ₱17 |

The size of the booking matters as much as the rate:

| Smallest booking that doesn't lose money | 11.5% | 12% | 13% | 15% |
|---|---|---|---|---|
| Payouts cost 1%: direct / event | ₱430 / ₱502 | ₱389 / ₱447 | ₱327 / ₱367 | ₱247 / ₱270 |
| Global Payouts: direct / event | ₱4,017 / ₱8,872 | ₱3,633 / ₱7,898 | ₱3,051 / ₱6,477 | ₱2,310 / ₱4,763 |

**Discounts.** A 10% voucher that FoxPassport pays for loses money on a ₱5,000 direct booking at all four rates: ₱273 at 11.5%, ₱124 at 15%, before payouts. A voucher the Supplier pays for doesn't.

**How sure these are.** The card cost (5.4% + about ₱19) was measured in Stripe's test mode, not on the live account. Payout costs are published prices: USD 2.50 + 1% for Global Payouts, and 1% as the high end of what Airwallex publishes. Refunds, chargebacks, tax and our own costs are not included.

**Correction:** earlier today this page said 11.5% also covers an event's payouts. It counted one payout. An event pays at least two people, the Supplier and the Event Foxer.

## What we recommend

**Choose the payout company first, then the rate.** A fixed fee on every payout costs more than any of these rates brings in on small bookings.

- **13%** if payouts cost about 1%. We then keep about 5% of the price, which is what our 5% fee was meant to bring in.
- **11.5% is the lowest that works,** and it keeps about 3.5% to 4%.
- With Global Payouts, no rate here works for small events. Payouts would have to be grouped, or small bookings refused.

Show it as one "FoxPassport service fee" in the price from the first page. **A lawyer must check it first.** In the Philippines, an extra charge for paying by card may not be allowed, and event bookings have a separate "processing fee" today.

## What speaks against it

- Customers pay more: ₱325 to ₱500 on a ₱5,000 direct booking. Some may arrange it with the Supplier outside FoxPassport.
- We don't know yet what our live Stripe account pays. These numbers come from Stripe's test mode.
- A better price from Stripe could make a smaller increase enough. We are asking them.

## To decide

1. Which rate: 11.5%, 12%, 13% or 15%?
2. Suppliers with the "lower fees" reward pay no fee at all, so we lose about ₱289 on their ₱5,000 bookings. Should the reward cover only our 5%, and not Stripe's part?
3. Should there be a smallest booking amount? See the table above.
4. The ₱50 Token pack costs us ₱22 to sell. Keep it?
5. For a sponsorship, both the sponsor and the receiver pay us 5%. Is that intended?

Nothing changes until this is decided. Bookings already made keep their fees.

How the numbers were worked out: [fee audit](../../../audits/processing-fee-audit-2026-12-31.md).
