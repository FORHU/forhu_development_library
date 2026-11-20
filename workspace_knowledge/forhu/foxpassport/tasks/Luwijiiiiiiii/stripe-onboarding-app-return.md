---
title: Return to the app after Stripe payout setup (mobile#476)
status: active     # active until State is done, then archived
updated: 2026-11-20
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Return to the app after Stripe payout setup (mobile#476)

## Status and resume point

- **State:** in progress: all three PRs open to `staging` with CI passing (api#416, app#360, mobile#477); awaiting review and merge
- **Done so far:** chose the web handoff page over App Links (Luwijiiiiiiii, 2026-11-20); board To-Do → `In progress`; web branch `feat/stripe-onboarding-app-return` from `origin/staging` `b46c6fd3`: `AppHandoff` + `/stripe-connect/app-return` + `/app-refresh`, test (2 passed); mobile on `feat/stripe-payout-followups`: `runStripeForm` (`flutter_web_auth_2`), `PayoutSetupResult`, expired-link loop (max 3), Event overview → Earnings on return, `payoutSetupLink(returnToApp:)`, tests 11 passed, `flutter analyze` clean; stray `android/.kotlin/*.salive` untracked and ignored (Luwijiiiiiiii, 2026-11-20). API branch `feat/stripe-onboarding-app-return` from `origin/staging` `c5001df`: `client` allowlist (`web`/`mobile`) on `POST /stripe-connect/onboard`, `STRIPE_CONNECT_MOBILE_RETURN_URL`/`_REFRESH_URL` (default web `/stripe-connect/app-return`, `/app-refresh`), 5 new spec cases, `.env.example` and README; all checks run, see QA outcomes; self-review: no blockers (Luwijiiiiiiii, 2026-11-20). At Luwijiiiiiiii's go-ahead: API `397e461` and web `a07153bf` committed, pushed, PRs api#416 and app#360 to `staging` (Part of mobile#476; not closing it); CI passed on both (api Lint, Build & Test 3m17s + Vercel; web Lint, Build & Test 3m22s) (Luwijiiiiiiii, 2026-11-20). Android phone test passed (see QA outcomes); mobile `9a0338f` committed, `origin/staging` merged (`5be2b22`, one import conflict in `event_overview_page.dart`, both kept), pushed, [PR #477](https://github.com/FORHU/fox-passport-republic-mobile/pull/477) (`Closes #465`, `Closes #476`), CI `build_and_test` passed 4m54s (Luwijiiiiiiii, 2026-11-20)
- **Next steps:**
  1. Review and merge api#416 and app#360 first (or together), then mobile#477 (team lead).
  2. After merge: close #476 and #465 → `To QA`; mark this task done.
  3. iOS check on a Mac (not run).
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (library [PR #167](https://github.com/FORHU/forhu_development_library/pull/167) merged into `staging` 2026-11-20 10:00 UTC); `fox-passport-republic-api`: `feat/stripe-onboarding-app-return` `397e461`, pushed, [PR #416](https://github.com/FORHU/fox-passport-republic-api/pull/416); `fox-passport-republic-app`: `feat/stripe-onboarding-app-return` `a07153bf` (includes the `next dev` AGENTS.md heading), pushed, [PR #360](https://github.com/FORHU/fox-passport-republic-app/pull/360); `fox-passport-republic-mobile`: `feat/stripe-payout-followups` `5be2b22`, pushed, [PR #477](https://github.com/FORHU/fox-passport-republic-mobile/pull/477) (shared with #465)
- **PR mode:** `auto` (visibility: `ready`; project README); mobile waits for the phone test
- **Issues:** `fox-passport-republic-mobile#476` (https://github.com/FORHU/fox-passport-republic-mobile/issues/476), board status `Dev - Done` (2026-11-20, all PRs open); depends on `fox-passport-republic-mobile#465`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-20

## Objective

After Stripe's payout setup form, bring the Foxer back into the app at Earnings with the new status, without closing the browser by hand; replace an expired link automatically. Web onboarding stays the same.

## Affected repositories

- `fox-passport-republic-api`: allowlisted mobile return/refresh URLs on `POST /stripe-connect/onboard`.
- `fox-passport-republic-app`: the handoff pages.
- `fox-passport-republic-mobile`: auth-session onboarding and return handling.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/diagrams.md)

## Requirements

- **In scope:** the mobile#476 checklist.
- **Out of scope:** https App Links / Universal Links; Gap 10 (PHP/USD balance).

## Acceptance criteria

See [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/deliverables.md#acceptance-criteria).

## Testing requirements

API: `validate`, `validate:rbac`, `lint`, `test`, `build`. Web: `validate`, `lint`, `type-check`, `test`, `build`. Mobile: format, analyze, isolation scan, `flutter test`. Phone test on Android and iOS.

## Implementation notes

- Run web and mobile tests from an uppercase `C:\` path (PowerShell `Set-Location 'C:\...'`). From VS Code's lowercase `c:\` cwd, vitest loads React twice and every hook test fails with "Cannot read properties of null (reading 'useEffect')".

## QA outcomes

- Web `src/__tests__/stripe-connect/appHandoff.test.tsx`: 2 passed; `type-check` passed (2026-11-20).
- Mobile `test/features/spaces/payout_setup_test.dart`: 11 passed; `flutter analyze`: no issues (2026-11-20).
- Mobile full: `flutter test` 1713 passed; `dart format` 0 changed; isolation scan: no new cross-feature imports (`spaces` → `messages/photo_picker` is already on `staging`); `gen-l10n` not needed (no ARB change) (2026-11-20).
- Web full: `validate` passed, `lint` 0 errors (86 existing warnings, none in new files), `type-check` passed, `build` passed (lists both routes); `test` 1084 passed, 1 pre-existing failure: `permissions.test.ts` compares with the sibling API clone, whose `staging` has `rewards:manage` that web `staging` lacks (skipped in CI, no API clone there) (2026-11-20).
- API full: `validate`, `validate:rbac`, `lint`, `build` passed; `test` 209 files, 2871 passed, 5 skipped (2026-11-20).
- Android phone test (wireless debugging; `adb reverse tcp:6001`/`tcp:6002`; local API and web on `feat/stripe-onboarding-app-return`; `stripe listen --all-snapshot`, required by this CLI version): Earnings → finish form: browser closed by itself, "Payouts are on" (`host@example.com`); Event Dashboard → Getting started → finish: returned to Earnings (`multirole@example.com`, `account.updated` [200]); close with ✕: status reloaded. Expired-link reload not run on the phone (unit-tested). First attempt failed with "site can't be reached" because only 6002 was reversed (Luwijiiiiiiii, 2026-11-20).
- Mobile after `staging` merge: format passed, `flutter analyze` no issues, `flutter test` 1844 passed; CI on #477 passed (2026-11-20).

## Known limitations

- iOS shows the standard `ASWebAuthenticationSession` "wants to use stripe.com to sign in" prompt.

## Permanent documentation updated

- None yet.
