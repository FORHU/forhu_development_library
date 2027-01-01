---
title: Independent payment verification
status: in progress
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: codex
priority: 1
dependencies: []
---

# Independent payment verification

## Status and resume point

- **State:** in progress. 1 of 19 scenarios fully passed; scenario 1 remains partial. Mobile venue now succeeds on the Codex fix branch; the fix still needs independent review. Five scenarios are partly done or blocked and 13 are not run (Codex, 2027-01-02).
- **Assigned agent:** Codex. Claude wrote and reviewed all of this code, so Claude's own results don't count as verification.
- **Next:** Find a discoverable mobile event booking path to finish scenario 1; if none is available, record that blocker and proceed to scenario 2, 5 and 6, then the scenarios not run.
- **Lock:** held by Codex. The power cut of 2027-01-01 stopped the test setup; the test containers need starting again.
- **Separate board item 2 (Android main-version smoke test):** installed mobile origin/main at 71b8d6f5728016ebca37b4ddfe52e03fae4e2f5d, signed in, and reached Review for the synthetic venue booking (2 guests). The venue is in foxpassport_codex_e2e_test (codex-payment-verification-pg, host port 5549). Seeded active 10% promotion codex_android_main_promo_20270102 and voucher codex_android_main_voucher_20270102 (WELCOME10). Voucher retry and payment are not run yet. API on 6102 and the Stripe test listener are stopped; the database container remains running. Resume by restarting the isolated API/listener, retrying WELCOME10 in the app, and paying only if it validates.
- **Blocked:** scenario 16 needs a Stripe test account without old activity.

## How to continue (any AI)

Written so that Codex, another model or a new session can continue without the old chat.

**Who may do this:** any AI except Claude, which wrote the payment code. Codex holds the lock. Another AI first needs the owner's approval, then the tool's `handoff` command; never delete the lock file.

**Codex also fixes defects now (owner, 2027-01-01).** Keep the two apart: finish and record the test first, without changing the pinned worktrees. Then fix on a new branch from `staging` in its own worktree. Codex's own test of its own payment fix isn't independent, so a person or another AI checks it before the owner merges.

**On the first PC,** also read the local notes in `.agents/resume/`: `CODEX-RESUME-2027-01-01.md`, then `payment-verification-local.md`. They have the evidence and screenshots, and are not in Git. **On another PC,** this file is enough to start, but the test data has to be made again.

**Test setup**

1. Three worktrees on the revisions below: `_wt-cdx-api-payment-verification`, `_wt-cdx-app-payment-verification`, `_wt-cdx-mobile-payment-verification`.
2. Start Docker, then the existing containers: `docker ps -a --filter name=codex-payment-verification`. Don't recreate them, because the test data is inside. Database `foxpassport_codex_e2e_test` on port 5549, Redis on 6392, test mail on 6110 and 6111.
3. API on `127.0.0.1:6102`, Web on `127.0.0.1:6100`. Settings passed in the shell are gone after a restart.
4. Stripe CLI listener with the test key, forwarding to `http://127.0.0.1:6102/api/v1/payments/webhook`. The API must use the signing secret that the listener prints.
5. Android emulator `FoxPassport_QA_4096` (6,144 MB of memory), then `adb reverse` for ports 6102 and 6100.

**Next, in order**

1. Mobile venue and catering payments now succeed through native PaymentSheet on the Codex fix branch and show confirmed bookings. The venue failure on the pinned build was recorded above. Both fix runs validate the change but are not independent review. The Events category and search exposed no synthetic event, so locate a valid event booking path before marking scenario 1 complete.
2. Mobile catering payment. Check that each card field has focus before typing.
3. Web venue booking (1), then the open parts of 2, 5 and 6.
4. Scenarios 3, 4, 7 to 15, 18 and 19.
5. Scenario 16, once the owner gives a Stripe test account without old activity.
6. Then newer `staging`.

After each scenario, update the results table and push it through the guarded library command, so that the next session can see it.

## Rules

- Test and report only. Don't change product code: record each defect in the results table below with steps, expected and actual result, and revision. Fix it separately (see above).
- Stripe **test mode** only (`sk_test_`), made-up data, a database whose name ends in `_test`. No production, no real money, no merge.
- Own worktrees, ports and database. Don't use Claude's (`_wt-cl-*`, ports 6001 and 6002, `claude-audit-*` containers).
- Lock: `fox-passport-republic-api#independent-payment-verification`.
- Access or privacy findings go to the local notes only, never into this file.

## Revisions to test

| Repository | `staging` | Checks on GitHub |
|---|---|---|
| fox-passport-republic-api | `d680f26011299e313e89362c3b841c24cf6f2a93` | Passed |
| fox-passport-republic-app | `b1632433f3934f5821788c28b597e39ff19a933b` | Passed |
| fox-passport-republic-mobile | `e8e08b6309aa4b453afa1509423a98ae032f8959` | Passed |

If `staging` has moved, test these commits first, then list what changed since.

## PRs covered

| Area | PRs |
|---|---|
| Paid once, refunded once | api#1010, api#1011, api#1012, app#686 |
| Tokens and chargebacks | api#1013, api#1014, app#687, app#688, mobile#846 |
| Payout shares and Stripe's costs | api#1015, api#1016 |
| Payouts in the settled currency, what a Supplier owes | api#1017, api#1018, app#689, app#691, mobile#847 |
| Checkout, My Bookings, booking references | app#690, app#692, app#693 |
| Test settings only | app#694 |

## Scenarios

Read the code after testing, not before, so that its assumptions don't steer the test. Check the result at Stripe **and** in the database **and** on the page.

| # | Do | Expect |
|---|---|---|
| 1 | Pay a gear, service, venue and event booking with a good card | One charge each. Confirmed. The same `#XXXXXXXX` reference on the success page, the booking page and in the database |
| 2 | Pay with a declined card, then a good one | Clear message, then one charge |
| 3 | Pay one booking from two tabs or devices | One payment kept; a second one is refunded in full |
| 4 | Open a sponsorship checkout twice and pay the older page | The older page is closed |
| 5 | Send `checkout.session.completed` with `payment_status: unpaid`, then the success event, then each again | Paid only at the success event, once |
| 6 | Cancel before the start, with 100% and with partial policies | The policy's share is refunded once, also when asked for twice at once |
| 7 | Refund a booking after its payout | The customer gets all of it. The Supplier's part is taken back once |
| 8 | Same, when Stripe refuses to take it back | It shows under Admin, Payouts & Stripe, as owed. Nothing is taken from later payouts |
| 9 | Finish a booking and look at its payout before and after 72 hours | Nothing leaves before 72 hours; after it, one transfer, also when asked for twice |
| 10 | Dispute a payment before its payout | The payout is held |
| 11 | Buy Tokens, spend some, then refund or dispute the payment | Unspent bought Tokens are taken back. Earned Tokens and other purchases stay. The loss is recorded for admins |
| 12 | Two disputed payments by one person | Flagged for review; nobody is blocked |
| 13 | Refund a payment in yen or won | The right amount, not 100 times more or less |
| 14 | Peso booking with `PAYOUTS_IN_SETTLED_CURRENCY=1`, Supplier in a Connect country | Paid once in dollars. Web and Mobile show the amount and the rate |
| 15 | Same with the switch off (the default) | The peso transfer fails and is recorded; nothing is paid twice |
| 16 | Compare Stripe's balance movements with the admin costs page | Equal to the cent |
| 17 | Block `js.stripe.com` at checkout | A message says the form isn't loading; nothing is charged |
| 18 | Stop the API between the payment and its confirmation, then start it | The webhook confirms the booking once |
| 19 | Cards from the US and the Philippines, PHP 5,000 | Stripe's fee is 4.29% and 5.78%, as in the [fee audit](../../audits/processing-fee-audit-2026-12-31.md) |

Known limits, not defects: a booking with a paid later change isn't converted (14). Suppliers in the Philippines can't be paid.

## Results

By Codex, 2026-12-31 and 2027-01-01. Screenshots and record numbers are in Codex's local notes. "Pinned" means the revisions above.

| # | Result | Revision | Evidence |
|---|---|---|---|
| 1 | Partial | Pinned; Codex fix branch `fix/mobile-stripe-card-field` | Web: gear PHP 2,775, service PHP 4,440 and event PHP 6,000 paid once each; page, database and Stripe agree. The event booking was made in the database, not in the app. Web venue booking not completed. Pinned Mobile venue attempt PHP 5,250 returned to Pay; its PaymentIntent required a payment method, no charge existed and the booking stayed pending. On the Codex fix branch, the native PaymentSheet took a test card for a separate 2-guest PHP 5,250 venue booking: Stripe status succeeded in test mode, the isolated API marked the booking confirmed, and the app showed ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“Payment successful.ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â Fix validation is not independent review. Mobile catering PHP 4,200 on the Codex fix branch: native PaymentSheet accepted a test card; Stripe PaymentIntent succeeded in test mode, API marked the booking paid and confirmed, and the app showed reference #32BC3E7B. This validates the flow but is not independent review. The app Events category had no event reels and search returned no matching synthetic event, so mobile event checkout remains untested. Mobile service PHP 4,440: pay page reached, payment not tried |
| 2 | Blocked | Pinned | Web: the declined-card attempt never reached the final confirmation. No charge, and no retry with a good card |
| 3 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 4 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 5 | Partial | Pinned | A normal success webhook arrived and was accepted. The unpaid-then-paid sequence and repeats were not run |
| 6 | Partial | Pinned | Web: a gear booking of PHP 2,775 was cancelled and refunded in full, once; page, database and Stripe agree. Partial policy and duplicate requests not run |
| 7 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 8 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 9 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 10 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 11 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 12 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 13 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 14 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 15 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 16 | Blocked | Pinned | The importer added 305 entries, and none the second time. The totals can't be matched because the shared Stripe test account has old activity |
| 17 | **Passed** | Pinned | Web: with Stripe's script blocked, the page says the form isn't loading. No payment in the database, no charge at Stripe |
| 18 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |
| 19 | Not run | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ | ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ |

The pinned Mobile venue attempt exposed a payment-entry failure. Native PaymentSheet on the separate Codex fix branch completed a test charge and booking; another reviewer still needs to check the fix.

## Verification boundary

Written on 2026-12-31, before any checkout page was tried. The results table above is newer.

The automated suites exercise code paths with mocked Stripe events; they do not establish the requested end-to-end behavior for each scenario. Mobile venue checkout was run once on the Codex fix branch and agreed across the app, isolated API, and Stripe test mode. That run validates the fix but is not independent review. Other scenario 1 payments and scenarios 2-19 remain unverified end-to-end except for the evidence in the results table. Real-time US and Philippines fee scenarios and 72-hour payout scenarios were not independently exercised.

## When it is done

Every scenario has a result with evidence, and each defect is fixed and tested again or accepted by the owner. **Even then the payment system isn't ready for production:** a test on a real phone, the payout provider and the legal answers remain open.