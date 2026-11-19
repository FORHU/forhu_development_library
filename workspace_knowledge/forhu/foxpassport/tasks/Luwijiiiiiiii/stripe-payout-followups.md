---
title: Stripe payout follow-ups (api#395, api#396, app#346, mobile#465)
status: active     # active until State is done, then archived
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Stripe payout follow-ups (api#395, api#396, app#346, mobile#465)

## Status and resume point

- **State:** in progress: code done and checked, uncommitted in the three clones; Luwijiiiiiiii's web test is half done
- **Done so far:** studied the 17 Nov Stripe punch list (artifact) against `staging` (nothing changed since); created api#395, api#396, app#346, mobile#465 on board 29 (In progress); branches created; deliverables package written (Luwijiiiiiiii, 2026-11-18)
- **Done so far (code):** all four issues implemented with tests; docs updated (`docs/PAYMENTS.md`, ADR 0002); checks run, see QA outcomes; self-review done (in-app browser falls back to the system browser) (Luwijiiiiiiii, 2026-11-18)
- **Done so far (sandbox, web only, mobile skipped by choice):** two fixes from the sandbox: account country is now the platform account's (US sandbox; Stripe doesn't support PH accounts), and `stripe_balance.payouts` is no longer requested (Stripe: "Unknown field"). Mara (`mayor@example.com`) now has v2 account `acct_1Ud3qlF0TmjisoiY`; embedded onboarding loads. Local test data: 4 `manual-test-*` payouts for Mara (scratchpad SQL); API `.env` webhook secrets set to the `stripe listen` secret; $2,000 USD added to the sandbox balance (`pm_card_bypassPending`) (Luwijiiiiiiii, 2026-11-18)
- **Next steps:**
  1. Start API (`pnpm dev`), web (`pnpm dev`), and `stripe listen --all-snapshot --forward-to localhost:6002/api/v1/payments/webhook --forward-connect-to localhost:6002/api/v1/payments/webhook` (its signing secret should match the API `.env`).
  2. Finish Mara's onboarding through a fresh hosted link (the 18 Nov one expired; ask Claude to generate one for `acct_1Ud3qlF0TmjisoiY`), then check `account.updated --> [200]` and `/admin/payouts` (₱700 / ₱1,500 retried, ₱0 untouched).
  3. Test 1 (`/admin/payouts` as admin) and Test 3 (chargeback: `stripe payment_intents create … pm_card_createDispute`, then `/admin/chargebacks`).
  4. Look into the embedded form's "An error occurred while authenticating your account" on **Add information** (console errors needed; may be browser pop-up/cookie blocking, or existing web behaviour).
  5. Commit, push, open the three PRs to `staging` (`Closes #395`/`#396`, `#346`, `#465`); decide whether mobile#465 goes without a manual test.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none; mid-task checkpoint pushed); `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/stripe-payout-followups` from `origin/staging`. App: committed `c5aab5ad` and pushed, no PR yet at Luwijiiiiiiii's request (type-check pass, eslint 0 errors and no warnings in changed files, admin panel tests 10 passed); its `AGENTS.md` heading change from `next dev` left uncommitted (Luwijiiiiiiii, 2026-11-19). API and mobile: **uncommitted changes, not pushed** (local only)
- **PR mode:** `auto` (visibility: `ready`), from the project README; on hold for Luwijiiiiiiii's manual test
- **Issues:** `fox-passport-republic-api#395` (https://github.com/FORHU/fox-passport-republic-api/issues/395), `fox-passport-republic-api#396` (https://github.com/FORHU/fox-passport-republic-api/issues/396), `fox-passport-republic-app#346` (https://github.com/FORHU/fox-passport-republic-app/issues/346), `fox-passport-republic-mobile#465` (https://github.com/FORHU/fox-passport-republic-mobile/issues/465); board status `In progress`
- **Blockers and open questions:** Gap 10 (owner): Stripe doesn't support accounts in the Philippines and self-serve cross-border payouts don't reach PH, so paying Foxers into Philippine banks is unresolved; the sandbox platform is US/USD while payouts are PHP, so a test transfer may fail on funds/currency. Embedded onboarding authentication error (above). Stripe CLI `stripe trigger` fixtures fail (`payment_method_types` retired): use `stripe payment_intents create` instead.
- **Last verified:** 2026-11-18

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
- Gap 10 (owner): Stripe doesn't support accounts in the Philippines, and self-serve cross-border payouts only run between the US, UK, EEA, Canada and Switzerland, so paying Foxers into Philippine banks is unresolved.

## Permanent documentation updated

`fox-passport-republic-api`: `docs/PAYMENTS.md` (§2, gap 10), `docs/adr/0002-stripe-connect-payouts.md` (addendum), `.env.example`. Library: project `architecture.md` deliverables index.
