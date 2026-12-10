---
title: One payment-settlement rule (api#562, api#563)
status: active     # active until State is done, then archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# One payment-settlement rule (api#562, api#563)

## Status and resume point

- **State:** in progress (code done: api#587 and follow-up [api#602](https://github.com/FORHU/fox-passport-republic-api/pull/602) merged to `staging`; released to `main` 2026-12-07, migration applied on dev; only the dev-site test remains)
- **Done so far:**
  - Bugs found and confirmed with throwaway integration tests (real handlers, Stripe mocked; deleted after): the central event checkout (`POST /v1/events/:eventId/checkout`, the web's `EventPaymentPanel`) charges but never confirms the booking (`WebhookSvc.handlePaymentSuccess` has no booking step), so no check-in and no stamp; legacy `/v1/matches` payments confirm the booking but leave its lines `pending`. Filed api#562 and api#563 (rmValdez, 2026-12-02).
  - Double charge confirmed: after a booking is paid by PaymentIntent, the event checkout still opens a full-amount payment (`PAYABLE_STATUSES` counts `approved` lines as payable; it checks only its own invoices), and completing it records a second paid payment; the reverse order too (event checkout paid, booking still `pending`, PaymentIntent still allowed). Already safe: repeated and concurrent checkouts reuse one invoice (advisory lock); a redelivered webhook adds no payment. #562 retitled "[api] Event checkout payment can double-charge and fails to confirm bookings" and extended (rmValdez, 2026-12-02).
  - eyyannnn's api#561 (merged to `staging` 2026-12-02) added `PayableRepo` (what a booking still owes, from every payment path) and server-computed PaymentIntent amounts: the base for this fix (rmValdez, 2026-12-02).
  - Task started: `fix/payment-settlement` from `origin/staging` (`0a27941`); api#562 and api#563 moved to `In progress`. Decided with rmValdez: both ways of paying stay, on one ledger; either path refuses once nothing is owed (only the booker can pay, already enforced); starting a payment cancels the other path's unfinished attempt, so no extra payment is ever taken; [design](../../deliverables/rmValdez/2026-12-03-payment-settlement/architecture.md) (rmValdez, 2026-12-03).
  - rmValdez's review (2026-12-03) tightened the design: one outstanding balance per booking ([requirement](../../requirements/one-outstanding-balance.md)); partly paid → only the rest; an unfinished attempt is checked at Stripe before anything is cancelled; both start paths under one per-booking lock.
  - Phase 1 done: lines carry `bookingId`; `Payment.providerReference` unique. Neither `Booking.stripePaymentId` (refunds and payouts read it) nor the pending payment (swept with its booking after 30 min) can hold an unpaid intent, so added `bookings.openPaymentIntentId` (migration `20261203100000_booking_open_payment_intent`, additive, applied to the local dev and test databases only).
  - Phase 2 written (uncommitted on `fix/payment-settlement`): `PayableRepo` ledger over both invoices, `openAttempts`, `lockForPayment`; new `PaymentAttemptSvc` (Stripe state table); `PaymentSvc.settleBooking` called from `updatePayment`, `settleSucceededIntent`, `BookingSvc.confirmPayment`, `WebhookSvc.handlePaymentSuccess`; event checkout guards; `createPaymentIntent` lock, reuse of a same-amount intent, new key after a cancelled one. `tsc` clean.
  - Tests: 4 mocked specs and `booking.payment-total.http.spec.ts` updated and passing. 9 event-checkout tests failed on fixtures whose booking totals differ from what Pay Now bills; mapped one by one with logged totals and reported.
  - rmValdez's scope decision (2026-12-03): two bug fixes, not a payment redesign; fix fixtures to match real flows; refuse vouchers on Pay Now; no migration unless proven necessary; verify the fee calculation before refusing older bookings. Done: fixtures fixed (A: DJ line raises booking/event total by 2,360; B: totals include the 5% fee, 1,050; C: venue line on the booking, 5,250, voucher refused); vouchers refused on Pay Now and its preview for every Event; fee check found the booking (venue context) and Pay Now (event context) can resolve different fee rules or promotions, so a mismatch is refused with "pay from the booking" and logged `[PAYMENT-ATTENTION]`. All 23 tests in the 4 event-checkout files pass.
  - Vitest must run from the uppercase `C:\` path (PowerShell `Set-Location`); from the lowercase `c:` cwd mocks silently break and mocked specs fail even on `staging`.
  - rmValdez approved the migration (2026-12-03) with conditions, all met: `openPaymentIntentId` is cleared only when paid or when Stripe reports it cancelled (never on a timeout), and only if it still holds that intent; both ways of paying use the booking row lock (the PaymentIntent path moved off a separate advisory lock to avoid a lock-order deadlock); webhook retries settle once (tested); the column is nullable, with no default and no backfill.
  - New `tests/payment-settlement.integration.test.ts` (22 tests). `checkout.http.spec.ts` fixture fixed the same way (totals with the 5% fee, line on the booking, session retrieve/expire mock). `/code-reviewer` found a refused Pay Now could cancel the booker's open intent at Stripe before its last checks; fixed (attempts resolved only once every other check passes) and tested. Pay Now's non-pending refusal now matches the normal payment's ("can't be paid now").
  - Checks on the final code (2026-12-03): `pnpm validate` passed, `validate:rbac` passed, `lint` passed (0 errors, 6 warnings same as `staging`), `test` passed (277 files, 3,802 tests), `build` passed. Commit `12565fa`, pushed; [PR api#587](https://github.com/FORHU/fox-passport-republic-api/pull/587) to `staging` (`Closes #562`, `Closes #563`); CI `Lint, Build & Test` passed (4m39s), Vercel preview passed.
  - App test, Stripe test mode, local API and dev database (2026-12-03, rmValdez asked):
    - API: 56/56 checks over HTTP, with real Stripe objects and signed webhooks.
    - Website: 20/20 checks in Chromium via Playwright, against the running web app: package page → card form → confirmation dialog → test Visa → *Booking Confirmed!* ₱27,000; Pay Now while the card form was open → Stripe's hosted page ₱27,000 → back on checkout a fresh card form, paid; refusals for paid, voucher and someone else; check-in → fox stamps on the passport page.
    - Real package pricing never gave a total mismatch.
  - **Bug found by it and fixed in `f7962a7` (pushed to api#587):** after Pay Now cancelled the unpaid intent, Pay handed back the cancelled intent (Stripe replays an idempotent request's first response). Replays are now read again. Test fake made to replay like Stripe, and the test fails without the fix. Five checks re-run: all passed (277 files, 3,802 tests). Test data removed from the local dev database.
  - **Found, before this PR, not changed:** the event page's Pay Now panel can't be reached on the website for a booked package. `/event/<event id>` gives 404 (the page loads public templates only; the API's `browse/:id` gives 404 for an event), and on a template id the panel is hidden. Could become its own issue (app), if rmValdez wants.
  - Real test payments also send webhooks to dev.foxpassport.com (the shared test account's only endpoint). For a booking it doesn't have, the dev site logs `[PAYMENT-ATTENTION]` and answers 200 (no rows, no retries). Pay Now completions were therefore delivered only to the local server.
  - rmValdez merged api#587 into `staging` (2026-12-03 03:22 UTC), just before the replay fix was pushed, so the fix went into its own PR: `fix/payment-intent-replay` rebuilt on the final `staging` (`be8c8f7`, after the other 11 merges) and checked in a clean checkout with its own `node_modules` (validate, rbac, lint, build passed; test 3,853/3,855: `booking.guest-list` "gives their spot back" fails on `staging` without the fix too (from #591), and one timeout passed twice on rerun); [PR api#602](https://github.com/FORHU/fox-passport-republic-api/pull/602), CI passing.
  - Issues: #562 and #563 closed (delivered to `staging` by #587), board `Dev - Done`; #562's description updated with the verified behaviour and #602; eyyannnn notified on #568 (Guest Management unblocked).
  - Earlier local test runs were unstable because another agent (Antigravity, `api-merge-wt` worktree) shared the clone's `node_modules` and edited a test in the clone; resolved by testing in a separate checkout. That stray edit (identical to `staging`) was restored with rmValdez's OK.
  - api#602 merged to `staging` (2026-12-04 01:49 UTC). The dev deploy (`deploy-dev.yml`, on `main`) runs `prisma migrate deploy` itself, so step 1 below is the check before that release, not the only way the migration lands (checked 2026-12-04).
- **Next steps:**
  1. PaymentIntent path checked on dev 2026-12-09 (match-request pay on bookings `207d7ed0-…` ₱61,020 and `72cf8a06-…` ₱7,020, test mode): after payment `openPaymentIntentId` is null, `stripePaymentId` holds the `pi_`, one `paid` Payment each; no booking on dev holds an open intent (rmValdez, 2026-12-09). The set-while-unpaid state was not observed (both were confirmed in the same minute).
  2. Checkout Session path (Stripe hosted page) on dev: no longer blocked, api#635 fixed 2026-12-10 (below); the owner runs the hosted-checkout check later, then close api#635. Background: the owner first chose to leave it (2026-12-10). That path settles only through `checkout.session.completed` (the adapter's `getPaymentStatus` has no caller), and dev has never accepted a Stripe webhook. Found read-only with the shared test account's key (2026-12-10): two enabled test endpoints for `https://dev.foxpassport.com/api/v1/payments/webhook`, both created 2026-11-19 06:39 UTC (one `account.updated`, one with the 9 payment events). Every subscribed event since then (34 on 12-03, and the ones on 11-20, 11-24, 11-25, 12-04, 12-07 and 12-09) still has `pending_webhooks: 1`. Dev answers a fake signature with "No signatures found matching the expected signature", so `STRIPE_WEBHOOK_SECRET` / `STRIPE_CONNECT_WEBHOOK_SECRET` (GitHub secrets, written by `deploy-dev.yml`) most likely aren't those endpoints' signing secrets. Fix: put the endpoint's signing secret in the repo secret (reveal it in the Dashboard, or create a new endpoint through the API, which returns the secret once), redeploy dev, then run this check.
     **Fixed 2026-12-10 (owner: "proceed"; testing comes after).** The `staging` environment's `STRIPE_WEBHOOK_SECRET` had been overwritten at 13:24 on 11-19, 7 hours after the endpoints were made. Done:
     - New endpoint `we_1Ukz1hANSxp9smLeBK2yofsp` (same URL and 9 events), made through the API. Its secret went straight into the API repo's `staging` environment secret, never printed.
     - Dev redeployed: run 48472717687, `deploy-dev.yml` on `main` `7ba1fa3c`.
     - Old endpoint `we_1UdP07…` disabled; the Connect endpoint `we_1UdP08…` was left as it was.
     - Check with two ₱100 test PaymentIntents with no booking (`metadata.purpose=webhook-check-api635`): `pi_3Ukz5r…` was sent to both endpoints, `pending_webhooks` 1 (only the old one failing); after disabling the old one, `pi_3Ukz6S…` showed `pending_webhooks` 0, so it was delivered and accepted.
     - Events from before the fix are not resent.
     - Next: the hosted-checkout check on dev itself (owner tests later).
  (Done: Released to `main` on 2026-12-07 ([api#620](https://github.com/FORHU/fox-passport-republic-api/pull/620), [app#493](https://github.com/FORHU/fox-passport-republic-app/pull/493), [mobile#588](https://github.com/FORHU/fox-passport-republic-mobile/pull/588)); the API `Deploy Dev` run (47795266961) passed and `prisma migrate deploy` applied 17 migrations, including `20261203100000_booking_open_payment_intent` and `20261203120000_match_quotes` (rmValdez, 2026-12-07).)
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/payment-settlement` (merged via api#587); `fix/payment-intent-replay` (merged via api#602; branch kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#562` (https://github.com/FORHU/fox-passport-republic-api/issues/562), board `Dev - Done`, closed (merged to staging); `fox-passport-republic-api#563` (https://github.com/FORHU/fox-passport-republic-api/issues/563), board `Dev - Done`, closed (merged to staging). Both assigned rmValdez, priority High.
- **Blockers and open questions:** none. Guest Management (api#568, eyyannnn) depends on this.
- **Last verified:** 2026-12-07

## Objective

Every successful payment, whichever way it was made, leaves the booking confirmed, its lines approved and its payment records correct, and no booking can be paid twice.

## Affected repositories

- `fox-passport-republic-api`: the settlement step, both checkouts, tests.

## Deliverables & Architecture Reference

[architecture.md](../../deliverables/rmValdez/2026-12-03-payment-settlement/architecture.md), [deliverables.md](../../deliverables/rmValdez/2026-12-03-payment-settlement/deliverables.md), [diagrams.md](../../deliverables/rmValdez/2026-12-03-payment-settlement/diagrams.md).
