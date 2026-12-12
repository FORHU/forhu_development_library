---
title: FoxPassport release readiness
created_by: rmValdez
updated_by: rmValdez
updated: 2026-12-12
status: active
---

# FoxPassport release readiness (2026-12-12)

The short list for release review. Scope is release stabilisation: security, money, core flows and data integrity. Everything else is in the post-release backlog at the end. The full detail stays in [findings.md](findings.md).

**Verdict: not ready yet.** Every "fix now" item has a PR, and all of them except #700 are waiting on review. Three smaller defects still need your call (section 3), plus two checks only people can do (section 4).

## 1. PRs ready for review (API, base `staging`, none merged)

| PR | Fixes | Area | Tests |
|---|---|---|---|
| #700 | #679: identity documents kept out of the public bucket | Security | Other agent's PR; local checks passed |
| #713 | #708: refunds capped at the remaining paid amount | Money | CI pass |
| #715 | #705: a paid booking's invoice is settled | Money / data | CI pass |
| #717 | #704: cancelling a paid event cancels and refunds its bookings; no admission | Core flow / money | CI pass; full suite 0 failed |
| #721 | #709: no cancellation policy means a full refund before the event | Money | CI pass; full suite 0 failed |
| #726 | #684: account deletion anonymises; refused while obligations are open | Privacy / data | CI pass |
| #727 | #706: no raw database errors sent to clients | Security | CI pass |
| #728 | #720: simultaneous reward redemptions can't overspend | Money | CI pass; full suite 0 failed |
| #729 | #723: revenue shares capped at 100%; 30-day notice for both sides | Money | CI pass; full suite 0 failed |
| #730 | Flaky invitation test (test-only) | Test reliability | CI pass; 3 local runs green |
| mobile #649 | Android build refuses backend secrets in bundled `.env` files | Security | CI pass; build fails with a planted fake, passes clean |

Kept open by owner decision: web #551 (Foxer Score paths), until you approve it.

## 2. Closed during review

- **Stripe secrets in the mobile `.env.prod`:** no exposure.
  - The keys were test-mode copies of the API's own keys, in a local, git-ignored file. They were never committed and never read by the app.
  - They were absent from all four Play release bundles and every local APK.
  - They have been removed from the local file. No rotation is needed.
  - PR #649 stops a repeat.

## 3. Open defects: your call, blocker or post-release

| Issue | What's wrong | My recommendation |
|---|---|---|
| api#711 | Another user's passport shows their Token balance (DEC-002 says private) | **Blocker**: privacy, small fix |
| api#719 | A review can target an unrelated venue or Foxer; rating 6 is accepted | **Blocker**: corrupts Foxer Score, small fix |
| api#718 | Admin approval can publish a package never submitted, with pending suppliers, and it can be booked | **Blocker**: bookable package without supplier consent, small fix |
| api#680 | Foxer applications are accepted without identity documents (owner decision 2a) | Your call: a policy rule; medium-sized change |
| web#554 | No anti-framing, HSTS or nosniff headers on web pages | Post-release, unless the hosting edge doesn't add them; config-only |

## 4. Needs a person (external)

| Item | Who |
|---|---|
| Is the deployed storage bucket public, and are existing identity documents in it? ([checklist](infra-checklist-private-storage.md)) | Infra admin (Clyde) |
| Stripe Connect payouts, live end to end | Needs Connect sandbox onboarding |
| Real Facebook sign-in; Play internal testers; Joel's signing key and backup | Owner |
| Android SDK licences (`flutter doctor --android-licenses`) and a `pk_test_` key for mobile card payments | Owner |

## 5. Post-release backlog (not blocking)

- api#724: pending-deletion state (deferred).
- api#725: supplier replacement (deferred).
- api#710: snapshot the cancellation policy at booking.
- api#716: two bad-input 500s.
- web#552: waitlist page broken.
- web#553: categories page broken.
- web#555: accessibility labels.
- OBS-020: mobile home fetches up to 18 feed pages when there are no video posts.
- OBS-021: Facebook SDK warning in debug builds.
- Flaky `favorite.integration.test.ts` "adds race" test: failed CI once on #729 and once before; passed on rerun.
- Test databases shared between agents (one flaky collision seen): give each agent its own database when it becomes a real cost.
