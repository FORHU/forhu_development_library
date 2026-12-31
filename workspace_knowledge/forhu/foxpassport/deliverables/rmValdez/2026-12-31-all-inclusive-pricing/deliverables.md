---
title: All-inclusive pricing: steps
status: active
updated: 2027-01-01
created_by: rmValdez
updated_by: [rmValdez]
---

# Steps

| Step | Status |
|---|---|
| Charge for items added before payment | On `staging`, [api#1020](https://github.com/FORHU/fox-passport-republic-api/pull/1020) |
| Settings for every fee, API | On `staging`, [api#1021](https://github.com/FORHU/fox-passport-republic-api/pull/1021) |
| Web: whole prices, invoice, fee and commission settings | On `staging`, [app#695](https://github.com/FORHU/fox-passport-republic-app/pull/695) |
| Mobile: whole prices and commission setting | On `staging`, [mobile#848](https://github.com/FORHU/fox-passport-republic-mobile/pull/848) |
| Whole prices in the custom event estimate, and items on venue-only packages (Web) | On `staging`, [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696) |
| One service fee with versions, switched off | On `staging`, [api#1022](https://github.com/FORHU/fox-passport-republic-api/pull/1022), [app#696](https://github.com/FORHU/fox-passport-republic-app/pull/696), [mobile#849](https://github.com/FORHU/fox-passport-republic-mobile/pull/849) |
| Test that follows the money of a mixed package under both policies | On `staging`, [api#1023](https://github.com/FORHU/fox-passport-republic-api/pull/1023) |
| Vouchers for venues, gear and services on Mobile | On `staging`, [mobile#850](https://github.com/FORHU/fox-passport-republic-mobile/pull/850) |
| Try it on an Android emulator or phone | Not done. The first PC has an emulator, which Codex uses; see [the task](../../../tasks/rmValdez/mobile-vouchers-and-event-links.md) |
| The rate itself (D23) | Waiting for the owner, the team and a lawyer. Nothing changed: 5% and 3% |
| Independent check | Codex |

## Checked

- **API:** 6,128 tests passed and 1 skipped, two of them after their expected amounts were updated for the new fee on added items. The new money test (api#1023) passed after that.
- **Web:** all 2,550 tests passed.
- **Mobile:** all local tests passed except one voice-note test that already failed on that PC. Not tried on a phone.
- **In a browser, Stripe test card:** a PHP 14,160 event plus PHP 2,360 of gear was PHP 16,520 on the booking page, at checkout, on the card and on the invoice. Cancelling refunded PHP 16,520.
- **The one fee, in a browser with a local test rate of 11%:**
  - A venue-only package booked under the separate fees was PHP 7,080. One item was added before the switch and one after; each cost PHP 2,360, so the booking kept its old fees.
  - A package booked after the switch was PHP 14,520, and PHP 16,940 with an added item. The booking page, checkout, paid booking and full refund all said PHP 16,940. Its processing fee was 0.
  - A PHP 3,000 venue was PHP 3,330, and PHP 2,997 with a 10% voucher.
- **Vouchers, in a browser with Stripe test cards, at today's 5%:** gear PHP 1,000 with PHP 50 off was PHP 997.50; a service of PHP 2,000 with 10% off was PHP 1,890; a venue of PHP 6,000 with 10% off was PHP 5,670. All three were paid and each voucher was counted once. Cancelling the gear would refund PHP 997.50. A one-use voucher on an unpaid booking was refused on a second one, with the reason.
- **Changes after payment** were checked with automated tests this time, not in a browser.

## For the independent check

1. Add gear to an unpaid event. The total rises by the price shown, and the payment is for the new total.
2. The Supplier refuses it, or the customer removes it. The total goes back.
3. Open checkout, add an item in another tab, then pay. The old amount must be refused.
4. Change a fee in Platform Fees. A new booking uses it; an event already booked doesn't move.
5. Complete a booking with an added item. The added Supplier and the Event Foxer are paid the stored amounts.

**The one service fee.** Use a local or test API with `UNIFIED_FEE_ACTIVATION_ALLOWED=1`, never a shared one. Revisions: API `9783f9d8`, Web `8f1f1185`, Mobile `adfe064a`.

6. Without that setting, activating a draft is refused and no price changes.
7. Book an event, then activate 11%. Add an item to that event: it still pays 5% + 3%.
8. Book a new event. It pays 11% and no processing fee, even with the processing setting at 3%.
9. Book a venue, gear and a service directly. Each pays 11%. A sponsorship still pays its own fee.
10. Turn on a different rate for venues only. Nothing else moves.
11. Change a paid direct booking made before the switch. The difference is worked out at the old 5%.
12. Use a package with two Suppliers, daily, hourly and one-time prices, and three of one item. Add, remove and refuse items. What the Suppliers and the Event Foxer are due, plus our fee, must equal the total each time.
13. Cancel a paid one. The refund equals the payment, and nobody is paid out.
14. Go back to separate fees. New bookings pay 5% + 3%; those made at 11% stay at 11%.

**Added for the areas the owner named (2026-12-31).**

15. **Android emulator.** Book an event with an added item, a venue, gear and a service in the app with test cards. The price before booking, at checkout and on the paid booking must match. The first PC has an emulator (`Pixel_7_API_36`); an earlier note said it didn't. A run of the automated tests doesn't count as this check.
16. **Changes after payment.** On a paid booking, make one change that costs more and one that costs less, under each policy. The customer pays or gets back only the difference, once, also when asked twice.
17. **What Suppliers are due.** For a package with two Suppliers and a commission, compare each stored amount with its payout. Suppliers + Event Foxer + our fee = what the customer paid. A refused or unpaid item earns nothing.
18. **Same payment reported twice.** Open the success page while Stripe's message arrives, then send the message again. One payment, one settlement. After a partial refund, open the page again: it stays partly refunded.
19. **Vouchers.** Use percentage and fixed vouchers, paid for by FoxPassport and by the Supplier, on a venue, gear and a service. Add gear to the venue booking: the venue is still due its full price with FoxPassport's voucher. Put a one-use voucher on a second booking before paying the first: it is refused, and works again after the first is cancelled.
