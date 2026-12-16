---
title: FoxPassport release readiness
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-16
status: active
---

# FoxPassport release readiness (2026-12-12)

The short list for release review. Scope is release stabilisation: security, money, core flows and data integrity. Everything else is in the post-release backlog at the end. The full detail stays in [findings.md](findings.md).

**Status 2026-12-16 (Antigravity audit reconciliation — supersedes 2026-12-15 open-PR lines below; preserves historical record):**
- **Target environment distinction (owner-confirmed 2026-12-16):** Current target is **Dev (`dev.foxpassport.com`)**, not production. Verified Dev API base URLs: deployed Web (`NEXT_PUBLIC_API_URL`) and Mobile Play internal build (`AppConfig.prod().baseUrl`) both use `https://dev.foxpassport.com/api/v1` (live `/api/health` → `200 OK`); local mobile `AppConfig.dev()` uses `http://localhost:6002/api/v1`. Unresolved `api.foxpassport.com` (`NXDOMAIN`) remains pending with Clyde for **production** (`mobile#518`), and does **not** block Dev testing or Android internal testing.
- **Infrastructure live checks (2026-12-16):**
  - `api#484` (Dev S3 `PUT` CORS): **Live preflight VERIFIED PASS** (`https://dev.foxpassport.com` → `200 OK`, `http://localhost:6001` → `200 OK`, disallowed `https://evil.example.com` → `403 Forbidden`). End-to-end venue upload flow still needs separate verification before closing.
  - `api#737` (CloudFront private prefix): **PARTIALLY VERIFIED** — public media (`users/*/uploads/*.webp`) → `200 OK`, nonexistent private probe → `403 AccessDenied`; existing synthetic `users/<id>/private/*` object + authorized admin signed link check still required.
  - `A6` (pre-2026-10-01 public-prefix identity documents): remains pending Clyde's read-only assessment.
- **Production release:** **BLOCKED** pending `api#737` existing-object/signed-link verification, `A6` assessment, `mobile#518` canonical production API hostname confirmation from Clyde, P0 Dev seed credential rotation (`seed-credential-remediation.md`), and Ian's financial blocker fix on [api#791](https://github.com/FORHU/fox-passport-republic-api/pull/791) (merge held on ambiguous Stripe response / `updatedAt`-keyed retry idempotency + zero-decimal refund currency check).
- **Merged into `staging` (not yet deployed to dev; API, Web & Mobile `main` → `staging` ancestry reconciled via `api#797` `115e741b`, `app#574` `5fe05012`, `mobile#677` `61dfcedd`):**
  - D3 deleted accounts: `api#783` (`30a90cf5`), `app#571` (`b3ffaa63`)
  - D6 mandatory rejection reasons: `api#784` (`ce3cd7d1`), `app#572` (`f2f9787c`) — **release API and Web together**
  - Non-peso payouts: `api#790` (`cddfe81f`; 1 additive migration `20261215060000_payout_currency`)
  - D5 supplier withdrawal: `api#796` (`7323af30`) + departed-venue follow-up `api#798` (`de3c156c`)
  - D10 seed repair & P0 seed credentials: `api#793` (`f4dffd6b`) + hardening `api#799` (`2175b7be`) + runtime `SEED_PASSWORD` / `seed:rotate-logins` `api#800` (`bdf85ae9`) — **staging only; NO Dev execution** without credential rotation approval.
  - Web app links: `app#568` (`0dfe168b`).
  - Mobile UI/perf/voice fixes: `mobile#667` (`a823a823`), `#669` (`448c211f`), `#671` (`0658c78d`), `#673` (`bc00735f`), `#675` (`1fc561da`), `#676` (`350b4cca`).
  - **Post-merge `staging` CI verified green (2026-12-16):** API `bdf85ae9` ([`49697732956`](https://github.com/FORHU/fox-passport-republic-api/actions/runs/49697732956)), Web `0dfe168b` ([`49698194731`](https://github.com/FORHU/fox-passport-republic-app/actions/runs/49698194731)), Mobile `350b4cca` ([`49698312872`](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/49698312872)).
- **Open PRs remaining (`staging` only):**
  - **API (`22` commits `staging` ahead of `main`):**
    - [api#791](https://github.com/FORHU/fox-passport-republic-api/pull/791) (**merge held** on refund-idempotency blocker; awaiting Ian — unchanged at 1 commit)
    - [api#801](https://github.com/FORHU/fox-passport-republic-api/pull/801) (`api#574` ₱0 free booking confirmation — **CI PASSED `8m45s`**; self-reviewed, awaits independent review)
    - [api#804](https://github.com/FORHU/fox-passport-republic-api/pull/804) (`api#707` duplicate confirmation email fix — **CI PASSED `7m30s`**; self-reviewed, awaits independent review)
    - [api#808](https://github.com/FORHU/fox-passport-republic-api/pull/808) (`api#794` D3 deleted-account follow-ups — CI running; self-reviewed, awaits independent review)
  - **Web (`8` commits `staging` ahead of `main`):**
    - [app#577](https://github.com/FORHU/fox-passport-republic-app/pull/577) (seed credential redactions — **CI PASSED `4m29s`**; self-reviewed, awaits independent review)
  - **Mobile (`18` commits `staging` ahead of `main`):**
    - [mobile#680](https://github.com/FORHU/fox-passport-republic-mobile/pull/680) (seed credential redactions — **CI PASSED `6m31s`**; self-reviewed, awaits independent review)
    - [mobile#678](https://github.com/FORHU/fox-passport-republic-mobile/pull/678) (mock-gated voice UI — **merge conflicts** after `#669/#673/#675`; awaiting Paul to merge `origin/staging`)
  - **Shared governance:** [rmValdez/development_library#166](https://github.com/rmValdez/development_library/pull/166) (Claim-Before-Code atomic lock CLI + rules — awaiting owner merge)
- **Active queue (Single Active Agent — Antigravity; Codex unavailable, Claude Code paused):** Priority #1–#3 & #6 & #8 PRs completed and open for independent review (`app#577`, `mobile#680`, `api#801`, `api#804`, `api#808`). Remaining queued/blocked items: `api#795` (D6 follow-up — coordinate around Ian's `api#791`), `api#484` E2E upload + Dev live verification (`app#531`, `app#559`/F8, `api#707`) awaiting owner Dev credentials / Citizen session / Stripe sandbox, `api#737` existing-object + signed-link check awaiting Clyde / Dev admin session, and Dev P0 seed rotation awaiting owner password & approval.

**Status 2026-12-15 (historical):**
- **Released to dev** (`main`, Deploy Dev success), with document storage restored: 12/12 smoke checks ([storage task](../../repositories/fox-passport-republic-api/tasks/rmValdez/private-document-storage-security.md)).
- **Verified on dev** ([results](dev-verification-2026-12-15.md)): F1, F3 (ID-check rejection; role-application path by integration test on isolated `staging`), F6, F10, F12, F13 and F14.
- **Release at 14:25 (API #789 `41c51cd7`, App #573 `475c1f62`; Deploy Dev passed):** brought the waitlist safeguards and list (#779, #780) and the dashboard to dev. **F8 can now be tested on dev** (owner authorization needed for the controlled test data). F4 and F5 are blocked on a Stripe sandbox.
- **Blocker for real identity documents:** CloudFront serves `users/*/private/*` unsigned (api#737; AWS configuration, Clyde). A6 stays deferred and unresolved. Only synthetic documents until it's fixed; identity document handling is not security-verified.
- **On `staging`, not on dev (merged 2026-12-15 after the 14:25 release, owner-approved):**
  - D3, deleted accounts not publicly reachable: api#783, app#571.
  - D6, rejection reasons required and shown: api#784, app#572.
  - Staging CI passed: API `ce3cd7d1`, web `f2f9787c`. **Release the API and web together:** an old web build's ID-check dialog can send a reason under 10 characters and gets a 400.
- **Open PRs, not merged:**
  - D5 supplier withdrawal: [api#796](https://github.com/FORHU/fox-passport-republic-api/pull/796).
  - Seed login repair: [api#793](https://github.com/FORHU/fox-passport-republic-api/pull/793).
- **Security, owner action:** the seed password is in the public API repository, and 149 seed logins on dev, including an admin and an admin_secretary, can probably be used with it. Rotation plan: [seed plan](../../deliverables/rmValdez/2026-12-15-decision-brief/seed-account-correction-plan.md).
- **Seed accounts:** `coordinator@` and `partner@` can't sign in on dev because of seed causes, not an authentication fault. The repair is api#793; running it on dev needs approval.

**Verdict (2026-12-14, latest: owner chose one bucket and restored identity flows): `staging` is ready to release for every flow except identity documents. Those are restored in code by two PRs waiting for review, and need one bucket-policy change before they're switched on.** Releasing `staging` alone doesn't make identity flows worse, because #700 has been on `main` since 2026-12-13.

| Category | Items |
|---|---|
| **Engineering fixes verified on `staging` 6f2299a8** (merged, not deployed) | Gear approval (#745/#746), role and identity decision audit (#744/#757), favourite race (#759/#762), admin queue refresh (#749/#764), decline message (#748/#765), coordinator test data (#747/#763). All five checks pass: 4,492 tests, 0 failed |
| **Available for release** (verified on isolated `staging`) | Sign-in and permissions, Event Coordinator eligibility for existing coordinators, gear creation and approval, package submission and supplier answers, the admin package queue, favourites, booking and payment regression tests, public media upload and URLs |
| **Restored, merged into `staging`** (api#771 `ba77d2f0`, app#566 `a936ce73`; verified locally on MinIO, not on AWS) | New Foxer applications, identity verification, supporting-document uploads (so new Event Coordinators again), admin application and identity lists, opening documents, approve and reject: [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771) (one bucket) and [app#566](https://github.com/FORHU/fox-passport-republic-app/pull/566) (expired 5-minute links refreshed in open reviews). 18/18 MinIO checks, link expiry (311 s → 403), approve and reject audited |
| **Temporarily unavailable on dev until applied** | The flows above, until `staging` is released **and** Clyde applies and verifies the bucket rule, then sets `AWS_S3_PRIVATE_BUCKET` (in that order; [infra checklist](infra-checklist-private-storage.md)) |
| **Deferred improvements** | Dedicated private bucket; legacy document move (A6); C1/C2 (api#773/#774, on hold); DEC-006 supplier replacement; D1–D9 |
| **Unresolved security risks** | Identity documents uploaded before 2026-10-01 are publicly reachable through their saved links (A6, deferred). Documents from 2026-10-01 until #700 sit under `users/<id>/private/` in the media bucket; their keys are random and never returned to clients, but **no policy protects that prefix until Clyde's Deny is applied**. Random addresses are not access control. S3 and CDN denial is verified only on MinIO so far. The dev EC2 instance role is shared by every project's dev environment, which keeps its current read access (future hardening) |
| **Release blockers** | None in code. **Before releasing the one-bucket-setting change** (uploads switch on with it): Clyde's 6 steps verified (rule, S3/CDN/role/public checks; no variable); the owner's release authorization; then dev smoke tests (Foxer application, identity verification, supporting-document upload, Event Coordinator application, admin application list, admin document viewing, expired-link refresh, approve and reject, anonymous and unauthorized access refused, public media; synthetic documents only) |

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

## 2. Released to `main` and deployed to dev (2026-12-13)

Owner-merged. Each was green in CI and in a full local suite before merging.

| PR | Fixes | Area |
|---|---|---|
| #731 | #711, #712: another user's passport hides both Token balances (DEC-002). Checked live on dev: an anonymous read shows neither. | Privacy |
| #732 | #719: reviews only for what the booking included; rating a whole number 1 to 5 | Data integrity |
| #734 | #718: admin approves only a submitted package whose required Suppliers accepted | Core flow |
| #735 | #680: Foxer applications need ID, NBI, TIN, BIR permit and selfie; an approved identity check covers ID and selfie | Policy / security |
| #736 | #710: refunds use the cancellation policy agreed when the customer paid, on every booking type (option B) | Money |
| #700 | #679: identity documents go only to a private bucket; the open download-link route is gone. Full suite 4,453 passed after merging `staging` in. | Security |
| #703 | ADR 0015, booking decisions (docs) | Architecture |
| web #556 | web#554: anti-framing, HSTS, nosniff and referrer headers | Security |
| #742 | api#741: dev starts without the private bucket while `AWS_S3_PRIVATE_BUCKET` is unset; confidential uploads stay off | Deploy |

- **Releases:** API #740 and #743, web #535. Deploy Dev ran eight migrations (including `users.deletedAt` and the cancellation-policy snapshot); `staging` and `main` hold identical files.
- **Dev outage, 2026-12-13:** after #740 the dev API returned 502. #700 refuses to start in production mode without a private bucket, and dev has none. #742 restored it (health 200); the bucket itself is api#737.
- **Issues closed and moved to Dev-Done:** #680, #710, #711, #712, #718, #719, web #554; #741 closed.
- **Closed as duplicates:** #714 (kept #731), #722 (Beehtrix's #719 fix; kept #732). Branches kept.
- **Still held:** web #551 (Foxer Score paths), until the owner approves it.
- **Mobile:** release PR #651 (`staging` to `main`) opened 2026-12-13; merging it uploads to Play internal.

**#710, bookings paid before the fix:** what was agreed then was never recorded. They keep reading the listing's current policy, as before; nothing is backfilled or guessed.

## 3. Closed during review

- **Stripe secrets in the mobile `.env.prod`:** no exposure.
  - The keys were test-mode copies of the API's own keys, in a local, git-ignored file. They were never committed and never read by the app.
  - They were absent from all four Play release bundles and every local APK.
  - They have been removed from the local file. No rotation is needed.
  - PR #649 stops a repeat.

## 3b. Release blocker found 2026-12-14 (final validation pass)

| Finding | Evidence | Issue | Fix |
|---|---|---|---|
| **A Gear Foxer can publish gear without admin approval.** `POST /asset/create` or `PUT /asset/:id` with `status: "available"` saves it live; it shows in the public gear list with no moderation record. Venues and Services already refuse this. | Coverage matrix section 6, task 5 | [api#745](https://github.com/FORHU/fox-passport-republic-api/issues/745), closed | **Fixed** by [api#746](https://github.com/FORHU/fox-passport-republic-api/pull/746), merged into `staging` 2026-12-14: new gear is `draft` or `pending`; an owner can't move gear to live; approved gear still toggles among live states. |

All other release-critical workflows passed (coverage matrix section 6: package lifecycle, supplier withdrawal, admin moderation, profile, Venue and Service listings, Event Coordinator check-in, production rate limits).

## 4. Needs a person (external)

| Item | Who | Issue |
|---|---|---|
| Private document storage (api#737): **one bucket** (owner, D10 revised 2026-12-14). Code ready for review (api#771, app#566); Clyde applies the bucket policy, then the variable (register A2) | Owner, Clyde | api#737 (in progress) |
| Stripe Connect payouts, live end to end | Needs Connect sandbox onboarding | api#738 |
| Real Facebook sign-in | Owner | mobile#44 |
| Play internal testers; Joel's signing key and backup; devrm PC cleanup | Owner, Joel | mobile#518 |
| Card payment in the app (`pk_test_` key; Android SDK licences) | Owner | mobile#650 |

## 5. Post-release backlog (not blocking)

From the final validation pass (2026-12-14):

- api#744: role-application and identity-verification decisions write no audit event. **Fixed in PR [api#757](https://github.com/FORHU/fox-passport-republic-api/pull/757)** (open).
- Listing rejections (venue, service, gear) and role-application rejections accept no reason; only package rejection requires one (rule is only in a draft requirement). **Owner decision D6** in the [register](../../owner-decisions-and-actions.md).
- Submit message says "Waiting on <name>" for a Supplier who already declined. **api#748**, fixed in PR [api#765](https://github.com/FORHU/fox-passport-republic-api/pull/765) (open).
- The admin package queue is cached 30 s and submit doesn't clear it. **api#749**, fixed in PR [api#764](https://github.com/FORHU/fox-passport-republic-api/pull/764) (open); affected venues, gear, services and role applications too.
- A Supplier leaving an approved package leaves existing bookings untouched and the Citizen uninformed (covered by DEC-006 / api#725).
- Sign-in allows 3 tries per 10 s per IP (Better Auth default); many guests behind one venue Wi-Fi could hit it. Revisit if door sign-ins are reported failing.
- Test tooling: `pnpm seed:organizers` cast couldn't sign in and its Organizers weren't Event Coordinators. **api#747**, fixed in PR [api#763](https://github.com/FORHU/fox-passport-republic-api/pull/763) (open).

Earlier:

- api#724: pending-deletion state (deferred).
- api#725: supplier replacement (deferred).
- api#716: two bad-input 500s.
- web#552: waitlist page broken.
- web#553: categories page broken.
- web#555: accessibility labels.
- OBS-020: mobile home fetches up to 18 feed pages when there are no video posts.
- OBS-021: Facebook SDK warning in debug builds.
- Flaky `favorite.integration.test.ts` "adds race" test: a real defect, concurrent adds failed with P2002 (158 of 200 in a repro). **api#759**, fixed in PR [api#762](https://github.com/FORHU/fox-passport-republic-api/pull/762) (open).
- Test databases shared between agents (one flaky collision seen): give each agent its own database when it becomes a real cost.
