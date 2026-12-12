---
title: FoxPassport release readiness
created_by: rmValdez
updated_by: rmValdez
updated: 2026-12-12
status: active
---

# FoxPassport release readiness (2026-12-12)

The short list for release review. Scope is release stabilisation: security, money, core flows and data integrity. Everything else is in the post-release backlog at the end. The full detail stays in [findings.md](findings.md).

**Verdict: not ready yet.** The ten approved fixes are merged into `staging`, and the combined staging suite is green. The remaining release blockers each have a PR waiting on review (section 2). The external checks in section 4 still need people.

## 1. Merged into `staging` (owner-approved, 2026-12-12)

| PR | Fixes | Area |
|---|---|---|
| #730 | Flaky invitation test (test-only) | Test reliability |
| #728 | #720: simultaneous reward redemptions can't overspend | Money |
| #729 | #723: revenue shares capped at 100%; 30-day notice for both sides | Money |
| #715 | #705: a paid booking's invoice is settled | Money / data |
| #713 | #708: refunds capped at the remaining paid amount | Money |
| #717 | #704: cancelling a paid event cancels and refunds its bookings; no admission | Core flow / money |
| #721 | #709: no cancellation policy means a full refund before the event | Money |
| #726 | #684: account deletion anonymises; refused while obligations are open | Privacy / data |
| #727 | #706: no raw database errors sent to clients | Security |
| mobile #649 | Android build refuses backend secrets in bundled `.env` files | Security |

- **Combined staging regression** at `038c452e`: 336 files passed, 1 skipped; 4,409 tests passed, 17 skipped, 0 failed.
- **Issues closed and moved to Dev-Done:** #704, #705, #706, #708, #709, #684, #720, #723.
- **Nothing deployed:** `deploy-dev` runs only from `main`.

## 2. Release blockers: PRs open for review (not merged)

| PR | Fixes | Area | Tests |
|---|---|---|---|
| #731 | #711: another user's passport no longer shows their Token balance (DEC-002) | Privacy | CI pass; full suite 4,410 passed (its one failure fixed) |
| #732 | #719: reviews only for what the booking included; rating a whole number 1 to 5 | Data integrity | CI pass; full suite 4,424 passed, 0 failed |
| #734 | #718: admin approves only a submitted package whose required Suppliers accepted | Core flow | Full suite 4,410 passed; its 2 fixture failures fixed (37/37) |
| #735 | #680: Foxer applications need ID, NBI, TIN, BIR permit and selfie; an approved identity check covers ID and selfie | Policy / security | Full suite 4,414 passed, 0 failed |
| #736 | #710: refunds use the cancellation policy agreed when the customer paid, on bookings, Gear, Services and every event line (option B) | Money | Full suite 4,412 passed, 0 failed; test fails without the fix |
| web #556 | web#554: anti-framing, HSTS, nosniff and referrer headers; `dev.foxpassport.com` sent none | Security | CI pass; headers checked on a local run |
| #700 | #679: identity documents kept out of the public bucket | Security | Other agent's PR |

Kept open by owner decision: web #551 (Foxer Score paths), until you approve it.

**#710, bookings paid before the fix:** what was agreed then was never recorded. They keep reading the listing's current policy, as before; nothing is backfilled or guessed.

## 3. Closed during review

- **Stripe secrets in the mobile `.env.prod`:** no exposure.
  - The keys were test-mode copies of the API's own keys, in a local, git-ignored file. They were never committed and never read by the app.
  - They were absent from all four Play release bundles and every local APK.
  - They have been removed from the local file. No rotation is needed.
  - PR #649 stops a repeat.

## 4. Needs a person (external)

| Item | Who | Issue |
|---|---|---|
| Is the deployed storage bucket public, and are existing identity documents in it? ([checklist](infra-checklist-private-storage.md)) | Infra admin (Clyde) | api#737 |
| Stripe Connect payouts, live end to end | Needs Connect sandbox onboarding | api#738 |
| Real Facebook sign-in | Owner | mobile#44 |
| Play internal testers; Joel's signing key and backup; devrm PC cleanup | Owner, Joel | mobile#518 |
| Card payment in the app (`pk_test_` key; Android SDK licences) | Owner | mobile#650 |

## 5. Post-release backlog (not blocking)

- api#724: pending-deletion state (deferred).
- api#725: supplier replacement (deferred).
- api#716: two bad-input 500s.
- web#552: waitlist page broken.
- web#553: categories page broken.
- web#555: accessibility labels.
- OBS-020: mobile home fetches up to 18 feed pages when there are no video posts.
- OBS-021: Facebook SDK warning in debug builds.
- Flaky `favorite.integration.test.ts` "adds race" test: failed CI once on #729 and once before; passed on rerun.
- Test databases shared between agents (one flaky collision seen): give each agent its own database when it becomes a real cost.
