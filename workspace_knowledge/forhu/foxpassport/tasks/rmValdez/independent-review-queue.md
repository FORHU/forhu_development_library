---
title: Independent review queue (Claude)
status: in progress
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: claude
priority: 1
dependencies: []
---

# Independent review queue (Claude)

## Status and resume point

- **State:** in progress. mobile#852 is reviewed: **REQUEST CHANGES**. The API payment reviews found five ordinary defects for Codex below (R1 to R5). Codex does the [urgent API fixes](urgent-api-fixes.md) first.
- **Assigned agent:** Claude, for review only (owner, 2027-01-02). Codex keeps all building, testing and verification. Claude doesn't change Codex's branches or worktrees.
- **Next:**
  1. Review mobile#852 again once Codex updates it, then try it on the Android emulator.
  2. Review the event link fixes when Codex opens the PRs. They are uncommitted work now.
  3. Check api#1029 again once its tests are corrected (below). Then review R1 to R5 when Codex opens the PRs.
- **Locks:** `fox-passport-republic-mobile#852-review`, `fox-passport-republic-api#independent-financial-security-review`.
- **Blocked:** the emulator check of #852. Claude has no Stripe test key, so it can't open a real payment sheet. Memory was also short earlier (1 to 3 GB free, 6 GB needed).

Claude wrote much of the payment code now on `staging`. Its reading of that code is not an independent check, so a person or Codex still has to confirm it. mobile#852 is Codex's work, so that review is independent.

## mobile#852: REQUEST CHANGES

[mobile#852](https://github.com/FORHU/fox-passport-republic-mobile/pull/852), head `de68151e`, against `staging` `d8de984d`. It replaces the app's own card form with Stripe's payment sheet.

### To fix before merging

1. **Saved cards stop working when paying.** People can no longer pay with a saved card or save a new one, but the Wallet still lists saved cards. This undoes [mobile#772](https://github.com/FORHU/fox-passport-republic-mobile/issues/772). The same test passes on `staging` and fails on the PR: with a saved Visa, Pay no longer shows it, and opens Stripe's sheet instead.
   - Either give Stripe's sheet the customer and a key for it, which needs a small API addition, or keep the saved card choice and use Stripe's sheet only for a new card.
   - If losing saved cards for now is acceptable, the owner decides that, and the Wallet section should be hidden.
2. **It changes more than Android venue bookings.** The title and description say Android booking. The change also covers iOS, and every other card payment: gear, services, Tokens and voice, custom requests, replacements and price differences. It undoes [mobile#723](https://github.com/FORHU/fox-passport-republic-mobile/pull/723), which chose the app's own form for all of them. Say so in the PR, and test one of the others and iOS, or limit the change to Android.

### Smaller points

- The cause isn't shown. The code comment blames the modal sheet, but the venue Pay screen that failed isn't one.
- `card_pay_sheet.dart`, `payWithCardField` and `confirmWith` are no longer used by the app. Their tests still pass, so saved cards look covered when they aren't.
- The sheet can offer payment methods other than cards, because the API lets Stripe choose. The Pay screen still shows card number, expiry and CVC boxes that only open the sheet.

### What was checked

| Check | Result |
|---|---|
| Cancel, then a declined card, then pay | Passed: one booking, one confirmation |
| Card charged, connection lost before confirming, pay again | Passed: no second charge. The person sees "This booking is already paid" and stays on Pay. `staging` does the same |
| Duplicate payment, API side | By reading: one payment attempt per booking, checked at Stripe under a lock |
| Voucher kept on a retry | By reading: the same booking is used again. If the person changes the booking after a failed payment, a one-use voucher stays on the first booking until it expires (30 minutes). `staging` does the same |
| GitHub checks | Passed |
| Full Mobile test suite, this PC | 3,113 passed, 1 failed: `voice_note_cache_test.dart`, "opening for one account removes the others' notes". It fails the same way on `staging` on this PC, and GitHub's run passes, so #852 didn't cause it. One of three parts stalled while the PC was busy and passed when run again alone |
| Codex's Stripe payments (PHP 5,250 and 4,200) | Not confirmed by Claude: no Stripe test key available to it |
| Android emulator | Not run, see Blocked |

## Urgent API fixes: api#1029 and api#1030

Reviewed 2027-01-02 against API `staging` `fd197635`. Stripe was simulated. Nothing was merged.

| PR | Head | Verdict |
|---|---|---|
| [api#1029](https://github.com/FORHU/fox-passport-republic-api/pull/1029) (fix A) | `38cb3a53` | **REQUEST CHANGES**, in the test file only. The fix itself is correct |
| [api#1030](https://github.com/FORHU/fox-passport-republic-api/pull/1030) (fix B) | `ec7338ad` | **APPROVE** |

**To fix in api#1029:** GitHub's "Lint, Build & Test" fails on three of its four new tests: they expect 200 and get 400. `tests/payment-webhook-account-routing.integration.test.ts` needs `STRIPE_WEBHOOK_SECRET`, which GitHub doesn't set. Set it in the file and put it back afterwards, as `tests/checkout.webhook.spec.ts` does. The fourth test, for a bad signature, passes there only because the secret is missing, so it also needs the secret to check anything. Run the file once with the variable unset before pushing.

| Check | Result |
|---|---|
| Claude's own tests for each problem | Passed on both PRs |
| Codex's new tests on `staging`, without the fixes | One fails for each fix, as it should |
| Full API suite, both fixes together, this PC with the secret set | 458 files: 6,213 passed, 0 failed, 1 skipped |
| Type check, both fixes together | Passed |
| api#1029's new tests without the secret | 3 of 4 fail, the same as on GitHub |
| api#1029's new tests without Redis | Passed |
| GitHub checks | api#1030 passed. api#1029 failed, see above |
| Real Stripe, a deployed server | Not checked |

## Defects for Codex

API `staging` `fd197635`. All were reproduced with a test database; Stripe was simulated. R3 to R5 were added in the second pass on 2027-01-02.

| # | What goes wrong | Who is affected | Where |
|---|---|---|---|
| R1 | Buying Tokens or voice messages in the app: if the same request is repeated and Stripe can't be reached, the purchase is deleted although its payment can still go through. The customer is then charged and gets nothing, and only a plain log line says so. In-app card payment is off by default (`VOICE_IN_APP_CARD_ENABLED`) | Customer | `voice-shop.service.ts`, `payInApp` and `settle`. Never delete a purchase that has a payment, and raise an alert or refund when a payment has no purchase |
| R2 | After a partial refund, the balance of a confirmed booking says nothing was paid and the full price is owed. Nobody can be charged again: both ways of paying refuse a confirmed booking | Anyone reading the balance | `PayableRepo.paidForBooking` counts only `paid`, not `partially_refunded` |
| R3 | An owner can accept investment proposals that together promise more than 100% of the revenue: two of 70% were both accepted. Payouts stop at 100%, so a later investor gets less than agreed and the owner gets nothing. The other way of accepting an investment refuses this (DEC-007) | Investors, owner | `PartnershipSvc.acceptProposal` creates the investment without the limit in `InvestmentRepo.acceptWithinLimit` |
| R4 | Two requests on one investment proposal at the same moment both succeed. Accepted twice, it makes two investments, so the share is taken twice (20% became 40%). Accepted while the investor withdraws it, both are told it worked and the investment stays active | Investors, owner | `acceptProposal`, `withdrawProposal` and, by reading, `rejectProposal` check the status first and write later. Make the status part of the write |
| R5 | A sponsor can start paying for an event that was cancelled or is already over. By reading, the host is then paid at once, and after the event's start time the sponsor can't cancel to get the money back | Sponsor | `createSponsorshipCheckout` doesn't look at the event's status or dates |

Test files for all of them, and for the Mobile findings, are on the first PC.

## Checked, no defect found

- All 72 payment, refund, payout, voucher, Token and private file test files on the API: 877 passed, 0 failed.
- The same Stripe event delivered eight times at once (Codex's question of 2027-01-02), tested three times on a real database with Stripe simulated: one payment, no refund, Tokens credited once. On a first delivery only one runs and the others answer 409, which Stripe sends again. If an earlier try failed halfway, all eight run and still settle once, but `payment.succeeded` is queued eight times. Nothing in the API reads that queue, so anything that does later must ignore repeats. Not tested: a checkout with a voucher, or one whose payout is already due.
- Payouts, by reading: one sender at a time, Stripe is searched before a transfer is repeated, refunds come off first, and the 72-hour wait applies to every way of sending.
- Refunds, by reading: recorded before they are sent, sent once, and tried again by themselves.
- Paid booking changes, event changes, host declines, admin refunds and refunds made in Stripe's dashboard, by reading: each payment is applied once or given back once.
- Private file links are made only in the two admin review lists, and each one is recorded.
- Partnership, sponsorship cancellation and private file tests that already exist: 49 passed, 0 failed (second pass).
- Partnership proposals, by reading: only the sender and the owner of the event or venue can open one, and only that owner can accept or reject it. Only the sponsor can pay or cancel.
- Web payment pages, by reading (Web `staging` `d5317b11`): the server decides the amount charged, the `total` in the address is never charged, and a payment that failed, is still processing, was given back or was too small isn't shown as confirmed during checkout. `/checkout/success` and `/booking/venue/success` opened by hand, with no payment, do say "confirmed"; no booking or payment changes.

## Not checked

- Payment, refund, chargeback and payout against real Stripe test mode. That is Codex's [verification task](independent-payment-verification.md).
- The Web payment pages in a browser. They were only read.
- iOS.

## Done besides the reviews

- Six open API issues (#843, #845, #846, #847, #941, #947) were still labelled `agent:claude`. They now say `agent:codex`, as the board does.
