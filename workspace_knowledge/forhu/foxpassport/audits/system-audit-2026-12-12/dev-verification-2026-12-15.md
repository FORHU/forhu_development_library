---
title: Dev verification of deployed fixes (2026-12-15)
status: done
updated: 2026-12-15
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Claude Code
---

# Dev verification of deployed fixes, 2026-12-15

Owner-authorized runtime QA of the fixes released to `main` on 2026-12-15 (API #776 `77a0d799`, Web #567 `37155d5e`, API #778 `b60e9fff`) and running on dev.foxpassport.com. CI and deployment were not taken as proof: each item was exercised through the dev API (and the web page for F10).

- **Environment:** dev.foxpassport.com (API `main` `b60e9fff`, web `main` `37155d5e`), 2026-12-15, scripts run from Claude Code (VS Code) on DESKTOP-RSF6OLI.
- **Accounts (seed test accounts, no real users):** Citizen `user@example.com`; Admin `admin@example.com`; Provider `servicefoxer@example.com`; Gear Provider `gearfoxer@example.com`; Event Foxer `ef-01@foxers.ph`; Venue owner `mayor@example.com`. `coordinator@example.com` and `partner@example.com` can't sign in on dev (401). Cause not established (see Test accounts below).
- **Data:** synthetic only, named "QA … (delete me)": 1×1 images, gear listings, packages. Everything created was removed (see Cleanup). No payments, no real documents.
- **Sign-in rate limit:** dev answers 429 after several sign-ins in a short window (the production limit, F7 of the audit); sessions were reused and sign-ins spaced.

## Results

| Row | Issue | Expected (acceptance criteria) | Observed on dev | Result |
|---|---|---|---|---|
| F1 | api#745 | New gear is draft or pending; only admin approval makes it live; approved gear toggles among live states | Gear created asking for `available` stored as `pending`; not in public browse; owner `PUT status: available` → 403 `INVALID_STATUS_TRANSITION` "This gear needs approval before it can go live"; admin approve → 200, `available`; owner `archived` → 200, back to `available` → 200 (run twice) | **Pass** |
| F3 | api#744 | Each role-application / ID decision recorded: admin, applicant, role, before and after status | Admin (`admin@example.com`) rejected the test Citizen's own pending ID check `2f24f6b0…` → 200. Then (owner-authorized, read-only transaction, rolled back, no values printed beyond the fields below) the dev `audit_logs` row for that target: action `moderation.identityVerification.rejected`, outcome `allowed`, 2026-12-15 03:58:43 UTC, actor is an admin, metadata `identityVerification` / `rejected` / previous `pending` → `rejected`, applicant matches the ID check's owner | **Pass** (ID-check path on dev; role-application path verified on isolated `staging` `6f2299a8` by integration test 2026-12-14) |
| F4 | api#702 | Refund of a completed item booking: unsent payout cancelled or held; sent payout recorded as owed | Not run: needs a paid, completed booking and a payout (Stripe sandbox), which the owner keeps pending | **Blocked** (owner: Stripe sandbox) |
| F5 | api#707 | Booking-confirmed notification and email when Stripe confirms, once only | Not run: needs a Stripe test payment and its webhook on dev | **Blocked** (owner: Stripe sandbox) |
| F6 | api#716 | Bad page number on payouts and follow lists for an unknown user answer 400 / 404, not 500 | Provider `GET /payouts/me?page=-1` → 400, `?page=abc` → 400, `?page=1` → 200; Citizen `GET /follows/<unknown>/followers` → 404, `/following` → 404 | **Pass** |
| F8 | app#552 (Phase 1) | Per-package join, leave and membership; no unsupported claims | Status check works signed in and signed out (200, `isOnWaitlist`, `position`, `totalWaiting`); join refused correctly for a package with no capacity limit (400) and for capacity-limited packages not at capacity (`seed-template-multi-corporate`, `seed-template-hero-kids-bday`, both 400 "not at capacity"); join signed out → 401. Join and leave themselves not exercised: dev has no **full** capacity-limited package (only 2 of 87 published packages have a limit, both 100 and not full), and filling one would mean creating ~100 bookings. Leaving an unknown entry answers 400 "Waitlist entry not found". No documented contract covers this: in the deployed code (`waitlist.service.ts` `leaveWaitlist`) both an unknown entry and someone else's entry throw a plain `Error` ("Waitlist entry not found" / "Unauthorized"), which the controller answers as 400. Consistent with the deployed code, so **not classified as a defect**; reported to Codex (api#751, safeguards) to decide whether 404 / 403 is wanted | **Partial** |
| F10 | app#553 | `/categories` uses the existing venue list filter | `/categories` → 200; the deployed page chunks no longer contain `/venues/category`; old route → 404; `GET /venues?category=beach_resort` → 10 of 10 `beach_resort`, `?category=mix` → 16 of 16 `mix` | **Pass** |
| F12 | api#748 | Submit message names a declined line as declined; a declined required line still blocks submit | Gear supplier declined the QA line (reason `other`) → 200; Event Foxer submit → 409 `SUPPLIERS_NOT_READY`: "QA test gear 2026-12-15 (delete me) declined: remove or replace it. Waiting on The Loft BGC. Every required Supplier must accept before review." (the venue line was genuinely still pending); after removing the declined line, submit still 409 until the venue accepted | **Pass** |
| F13 | api#749 | A newly submitted item appears in the admin queue as soon as admins refresh (30 s cache cleared by the write) | Gear: admin pending queue loaded first, then gear created → listed at once. Package: admin queue loaded first (0 items), then submit → listed 111 ms later | **Pass** |
| F14 | api#759 | Simultaneous favourite adds all succeed; one favourite kept | 20 simultaneous `POST /favorites/add` for one venue → all 201; exactly 1 favourite row; check → `isFavorite: true` | **Pass** |

**Confirmed regressions or defects:** none. One small note for Codex's api#751 scope: leaving an unknown waitlist entry answers 400 rather than 404.

## Cleanup

- F14 test favourite removed (200).
- QA gear listings (4 created across runs) all deleted (200); QA packages (5 created across runs) all deleted (200), the two submitted ones rejected first with reason "QA test package, not a real listing".
- F3: the test ID check `2f24f6b0…` was rejected with a QA reason (it was synthetic, created during the storage smoke test).
- Left in place: 1×1 image uploads by `gearfoxer@example.com` (one from a run that stopped before creating gear, plus those of the deleted QA gear, if deletion keeps files); the seed Citizen's earlier `providerFoxer` application (pre-existing, untouched).
- The venue owner `mayor@example.com` accepted two QA venue requests from `ef-01@foxers.ph` (their packages are deleted).

## Test accounts that can't sign in (cause not established)

Both answered 401 to `POST /api/auth/sign-in/email` on dev on 2026-12-15 (origin header set; other seed accounts signed in normally in the same run). Not classified as a defect. From the seed code only (dev database not checked):

- `partner@example.com`: created by `prisma/seeder/partner.seeder.ts`, which sets the old `user.password` column but creates **no** Better Auth credential row (`account`, `providerId: "credential"`). If so, it was never able to sign in: a seed gap, not an authentication fault.
- `coordinator@example.com`: in `user.seeder.ts` (added 2026-12-04, api#608), which does create a credential. Most likely the dev seed has not been re-run since, so the account doesn't exist on dev.
- To confirm: a read-only check on dev that each user row exists and whether it has a credential row (not authorized yet). No credentials reset, no roles changed.

## Still needed

- F4, F5: Stripe sandbox payment (owner), with api#738.
- F8 join/leave on dev: a full capacity-limited package (owner to decide whether to create one; Codex's waitlist work continues separately).
