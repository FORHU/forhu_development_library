---
title: Service fee, for the team to decide
status: for discussion
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Should we change our fees?

**The question:** should FoxPassport charge one service fee, 11% on direct bookings and 11.5% on events?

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

Only option 3 still leaves something after a ₱211 payout: about ₱20.

The event amounts assume the Event Foxer adds a 10% commission. In option 3 the customer pays ₱6,075 for the event instead of ₱5,900.

## What we recommend

Option 3, shown as one "FoxPassport service fee" in the price from the first page. **A lawyer must check it first.** In the Philippines, an extra charge for paying by card may not be allowed, and event bookings have a separate "processing fee" today.

## What speaks against it

- Customers pay more: ₱300 on a ₱5,000 direct booking. Some may arrange it with the Supplier outside FoxPassport.
- We don't know yet what our live Stripe account pays. These numbers come from Stripe's test mode.
- A better price from Stripe could make a smaller increase enough. We are asking them.

## To decide

1. Which option: 1, 2 or 3?
2. Suppliers with the "lower fees" reward pay no fee at all, so we lose about ₱289 on their ₱5,000 bookings. Should the reward cover only our 5%, and not Stripe's part?
3. Should there be a smallest booking amount? Under about ₱390 we lose money even with option 3.
4. The ₱50 Token pack costs us ₱22 to sell. Keep it?
5. For a sponsorship, both the sponsor and the receiver pay us 5%. Is that intended?

Nothing changes until this is decided. Bookings already made keep their fees.

How the numbers were worked out: [fee audit](../../../audits/processing-fee-audit-2026-12-31.md).
