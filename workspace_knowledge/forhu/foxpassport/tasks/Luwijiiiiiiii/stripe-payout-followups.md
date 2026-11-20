---
title: Stripe payout follow-ups (api#395, api#396, app#346, mobile#465)
status: active     # active until State is done, then archived
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Stripe payout follow-ups (api#395, api#396, app#346, mobile#465)

## Status and resume point

- **State:** in progress: API and web PRs merged to `staging`, their issues closed (`To QA`); mobile#465 phone-tested and in PR #477 (with #476), CI passed, awaiting review
- **Done so far:** studied the 17 Nov Stripe punch list (artifact) against `staging` (nothing changed since); created api#395, api#396, app#346, mobile#465 on board 29 (In progress); branches created; deliverables package written (Luwijiiiiiiii, 2026-11-18)
- **Done so far (code):** all four issues implemented with tests; docs updated (`docs/PAYMENTS.md`, ADR 0002); checks run, see QA outcomes; self-review done (in-app browser falls back to the system browser) (Luwijiiiiiiii, 2026-11-18)
- **Done so far (commits):** API `441d8ee` "Use Accounts v2 and harden payout handling" and mobile `a49d942` "Open Stripe payout setup in the app" (committed by Luwijiiiiiiii); web `c5aab5ad` (type-check pass, eslint 0 errors and no warnings in changed files, admin panel tests 10 passed); all pushed to `origin/feat/stripe-payout-followups`, no PRs at Luwijiiiiiiii's request. Web `AGENTS.md` heading change written by `next dev` left uncommitted (Luwijiiiiiiii, 2026-11-19)
- **Done so far (sandbox test, web, 2026-11-19):** switched to the verified **FoxPassport sandbox** (platform `acct_1TQkfCANSxp9smLe`, US/USD; keys in the local API/web `.env` and mobile `.env.dev`, webhook secrets from `stripe listen --api-key`). Mara's old-sandbox account cleared from `users` **and** `payment_accounts` (the latter is read first; missing it caused the embedded form's "error during authentication"). Results on API `441d8ee`:
  - api#396: new account `acct_1UdOSoANSx3LtnGS` created through Accounts v2 (v1 view `type: none`); embedded onboarding completed; `account.updated` [200] set onboarded/charges/payouts true. Pass.
  - api#395 onboarding retry: ₱700 and ₱1,500 retried, ₱0 not sent (0 attempts), ₱400 refunded untouched. Pass. Transfers fail "insufficient available funds" (PHP transfer from a USD balance, Gap 10).
  - Test 1 (`/admin/payouts`): ₱700 admin retry sent attempt 2, failed and audited; ₱0 retry refused 409 `PAYOUT_ZERO_AMOUNT`, nothing sent, audited. Pass. "Idempotency key reused" failures on ₱700/₱1,500 came from resetting `transferAttempts` after a run on the wrong branch, not from the code.
  - Test 3 (`/admin/chargebacks`): disputed ₱1,500 PHP payment (`pm_card_createDispute`) recorded `du_1UdOeQ…` needs_response, evidence due 27 Nov; accepted in the Dashboard → `charge.dispute.closed` [200] updated it to `lost` in place; panel showed it. Pass.
  (Luwijiiiiiiii, 2026-11-19)
- **Done so far (dev webhooks, 2026-11-19):** dev API (`https://dev.foxpassport.com/api`) was down since the 17 Nov 21:41 UTC deploy (`e012655`, first with api#375's production refusal to start without `STRIPE_WEBHOOK_SECRET`); the `staging` environment only had `STRIPE_SECRET_KEY`. At Luwijiiiiiiii's request, in the FoxPassport sandbox: webhook destinations `we_1UdP07ANSxp9smLe97KbcX5q` (platform, the 9 events in `docs/PAYMENTS.md` §3) and `we_1UdP08ANSxp9smLexNpJ6xJ7` (Connect, `account.updated`), both at `https://dev.foxpassport.com/api/v1/payments/webhook`; API repo `staging` environment secrets `STRIPE_WEBHOOK_SECRET`, `STRIPE_CONNECT_WEBHOOK_SECRET` set and `STRIPE_SECRET_KEY` replaced with the FoxPassport sandbox key; Deploy Dev dispatched on `main` (run 44473785622) succeeded; `/api/health` 200 ok. A test `account.updated` (metadata on `acct_1UdOSoANSx3LtnGS`) was delivered to dev (`pending_webhooks: 0`). Platform destination delivery not exercised yet (Luwijiiiiiiii, 2026-11-19)
- **Next steps:**
  1. Done: api#412 merged 2026-11-19 12:07 UTC, app#355 12:09 UTC; #395, #396, #346 closed 2026-11-20 and moved to `To QA` (Luwijiiiiiiii, 2026-11-20).
  2. Done: mobile#465 phone-tested on Android (wireless debugging, `adb reverse` 6001/6002, local API/web, `stripe listen --all-snapshot`) together with #476; PR https://github.com/FORHU/fox-passport-republic-mobile/pull/477 (`Closes #465`, `Closes #476`), CI `build_and_test` passed 4m54s (Luwijiiiiiiii, 2026-11-20). Next: review and merge, then close #465 → `To QA`.
  3. Roll the FoxPassport sandbox secret key (it was pasted in chat on 2026-11-19) and update the local `.env` files **and** the API repo's `staging` environment secret `STRIPE_SECRET_KEY`, then redeploy dev.
  4. Follow-up issues created 2026-11-19 (board 29, `To-Do`, outside this task): api#413 webhook 400, mobile#476 deep-link return.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none; mid-task); `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/stripe-payout-followups`, committed and pushed (API `441d8ee`, web `c5aab5ad`, mobile `a49d942`); PRs https://github.com/FORHU/fox-passport-republic-api/pull/412 (`Closes #395`, `#396`; merge 1 of 2) and https://github.com/FORHU/fox-passport-republic-app/pull/355 (`Closes #346`; merge 2 of 2), opened 2026-11-19, CI passed (API Lint, Build & Test 3m11s + Vercel; web Lint, Build & Test 3m50s); mobile `5be2b22` (#476 commit `9a0338f` + `staging` merge), [PR #477](https://github.com/FORHU/fox-passport-republic-mobile/pull/477)
- **PR mode:** `auto` (visibility: `ready`), from the project README; API and web PRs opened at Luwijiiiiiiii's request ("PR what is confirmed working"), mobile held
- **Issues:** `fox-passport-republic-api#395` (https://github.com/FORHU/fox-passport-republic-api/issues/395), `fox-passport-republic-api#396` (https://github.com/FORHU/fox-passport-republic-api/issues/396), `fox-passport-republic-app#346` (https://github.com/FORHU/fox-passport-republic-app/issues/346), `fox-passport-republic-mobile#465` (https://github.com/FORHU/fox-passport-republic-mobile/issues/465); board status: #395, #396, #346 closed, `To QA` (2026-11-20); #465 `Dev - Done` (2026-11-20, PR #477). Follow-ups (both `Dev - Done` 2026-11-20, tracked in their own tasks): `fox-passport-republic-api#413` (https://github.com/FORHU/fox-passport-republic-api/issues/413, webhook 400 on Checkout `payment_intent.succeeded`), `fox-passport-republic-mobile#476` (https://github.com/FORHU/fox-passport-republic-mobile/issues/476, return to the app after Stripe setup)
- **Blockers and open questions:** Gap 10 (owner): Stripe doesn't support PH accounts and the platform balance is USD while payouts are PHP, so transfers fail on funds. Pre-existing on `main` and `staging` (not this task, now api#413): `payment_intent.succeeded` for an intent without `metadata.bookingId` returns 400 (`BookingRepo.findPaymentContext(undefined)` throws `PrismaClientValidationError`, mapped to 400). Every Stripe Checkout payment (Event, partnership/sponsorship) has no `bookingId`, so each one is retried for 3 days. Dev API restored 2026-11-19 (see dev webhooks above); dev deploys from `main`.
- **Last verified:** 2026-11-20

## Objective

Finish the code items the api#375 punch list left open: no ₱0 payouts, no paying a line cancelled mid-transfer, a test for per-line charge mapping, Connect onboarding on Accounts v2, admin screens for failed payouts and chargebacks, and onboarding from the mobile app.

## Affected repositories

- `fox-passport-republic-api`: payout ledger fixes, Accounts v2, tests, payments docs
- `fox-passport-republic-app`: admin Payouts and Chargebacks sections
- `fox-passport-republic-mobile`: in-app Stripe onboarding from Earnings and the Event overview

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/diagrams.md)

## Requirements

- **In scope:** the four issues above.
- **Out of scope:** Stripe dashboard / GitHub secrets setup (lead), owner decisions (Gaps 2, 7, 9, 10, sponsorship timing), app#316 (As3l), the api#362 manual verification.

## Acceptance criteria

See [deliverables.md §3](../../deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/deliverables.md).

## Testing requirements

API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Web: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`. Mobile: `flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation scan, `flutter test`. Manual: onboarding → retry → transfer on the team sandbox.

## Dependencies and open questions

- Accounts v2 needs a platform with Accounts v2 enabled; its request uses API version `2025-12-15.clover`.
- Gap 10 as above.

## Implementation notes

- **API (api#395):** `PayoutSvc.isPayable` (≥ 1 centavo) gates `createAndFire`, `attemptTransfer`, `retryNotOnboardedForUser` (`payoutAmount > 0`) and `retryPayout` (`409 PAYOUT_ZERO_AMOUNT`); `PaymentPayoutSvc.allocatePayouts` skips ₱0 sponsorships. `markPaid` updates only `where: { id, status: pending }`; on P2025 `reverseSentTransfer` reverses the transfer in full (idempotency key `payout:<id>:reversal:<tr>`) and keeps it on the row. `reversePayoutForSource` calls `reverseUnrecordedTransfer` for a voided row with `transferAttempts > 0`.
- **API (api#396):** `createRecipientAccount` in `stripe-connect.service.ts`: `stripe.rawRequest("POST", "/v2/core/accounts", …, { apiVersion: "2025-12-15.clover", idempotencyKey: "connect-account:<userId>" })`; new optional env `STRIPE_CONNECT_ACCOUNT_COUNTRY` (unset: the platform account's country, read once). Docs: `docs/PAYMENTS.md` §2 and gap 10, ADR 0002 addendum.
- **Web (app#346):** `AdminPayoutsPanel`, `AdminChargebacksPanel`, `AdminListPager`; sections `chargebacks` (`disputes:resolve`) and `payouts` (`payments:read:all`, Retry needs `payments:manage`).
- **Mobile (mobile#465):** `SpacesRepository.payoutSetupLink()` (`POST /stripe-connect/onboard`), `PayoutSetupController` (in-app browser, system browser fallback, refresh `stripeStatusProvider`/`payoutsProvider` on the next resume), used by Earnings and the Event overview; `payoutSetupFailed` string.

## QA outcomes

2026-11-18, local, with the three suites running at once:

- **API:** `pnpm validate` passed; `pnpm validate:rbac` passed; `pnpm lint` passed (after a Prettier fix in `payout.service.ts`); `pnpm build` passed; `pnpm test` 2398 passed, 1 failed + 3 files errored (`better-auth.brute`, `bidding.http`, `bidding.integration`, `venue-affiliation.integration`: hook timeouts and one "PrismaClient is not a constructor" under load); those 4 files re-run alone: 48/48 passed. Payout and Connect suites after formatting: 27/27 passed.
- **Web:** `pnpm validate` passed; `pnpm lint` passed (0 errors, 86 pre-existing warnings); `pnpm type-check` passed; `pnpm build` passed; `pnpm test` 978 passed, 3 failed: `permissions.test.ts` "same names, same order" (pre-existing, also on the feed-ranking task) and 2 `signupFormValidation` tests that timed out under load and pass alone (8/8). New admin tests 10/10.
- **Mobile:** `flutter gen-l10n` ran; `dart format --set-exit-if-changed lib test` passed (whole-repo run crashed scanning `build/`, an environment issue); `flutter analyze` no issues; feature isolation: changed files import only `spaces` and core/shared; `flutter test` 1707 passed.
- **Manual:** not run yet (sandbox onboarding with Accounts v2, the two admin sections, mobile onboarding).

## Known limitations

- Accounts v2 on the sandbox (2026-11-18): the first web test failed (`account-session` 400) because Stripe refuses `stripe_balance.payouts` in the request ("Unknown field"); removed. Checked directly against the sandbox (US platform): create, v1 view, account session with all 4 components and account link all work; Stripe adds `stripe_balance.payouts` itself. One diagnostic account `acct_1Ud3DiF0TmiVLR8M` (metadata `diagnostic: api#396`) was left in the sandbox. Still to see: v1 `payouts_enabled` flipping after onboarding.
- ₱0 rows created before the fix stay as they are (pending, or failed / not_onboarded in the admin list); they are never sent.
- Mobile: after Stripe's form, Stripe redirects to `STRIPE_CONNECT_RETURN_URL` (a web page); the person closes the in-app browser to come back. A deep-link return URL for the app would be a follow-up.
- Gap 10 (owner): Stripe doesn't support accounts in the Philippines, and self-serve cross-border payouts only run between the US, UK, EEA, Canada and Switzerland, so paying Foxers into Philippine banks is unresolved. Checked 2026-11-19 in Stripe's docs: Global Payouts lists the Philippines as a recipient country (PHP; USD in private preview) and US/UK businesses can send. But it pays from a Stripe Treasury financial account we fund (not the Connect balance), uses Accounts v2 recipients and v2 Outbound Payments instead of Connect transfers, and Stripe says a platform paying out customers' funds may need a money transmitter licence (Connect payouts are covered by Stripe's licensing; Global Payouts isn't). Completed payouts can only be reversed via support within 24 h. Owner/legal to decide.

## Permanent documentation updated

`fox-passport-republic-api`: `docs/PAYMENTS.md` (§2, gap 10), `docs/adr/0002-stripe-connect-payouts.md` (addendum), `.env.example`. Library: project `architecture.md` deliverables index.
