---
title: FoxPassport full-system audit — coverage matrix
status: in progress
updated: 2026-12-14
created_by: rmValdez
updated_by: [rmValdez]
---

# Coverage matrix

Every role and workflow has a status: **PASS**, **FAIL**, **PARTIAL**, **BLOCKED**, **NOT TESTED** or **N/A**. Evidence levels:
- **E2E**: real browser or real API calls against the running system, with database checks.
- **API**: direct HTTP calls against the running API, with database checks.
- **Code**: source reading only.
- **Prior**: carried from the 2026-12 local audit and not re-run.

Environment unless noted: local isolated stack, API `staging` `25161fbe`, web `staging` `3d36bc93`, database `foxpassport_e2e`, seeded synthetic accounts. "Dev" means `dev.foxpassport.com` (`main`), with synthetic accounts and Stripe test mode.

## 1. Role matrix

Browser pass: each account signed in through the web form, then opened all 73 static pages. Raw results are in `scratchpad/e2e/out/role-*.json` (not kept in the library); the access summary is below.

| Role (seed account) | Sign-in (web) | Lands on | Route guards | Failed API calls seen | Role-specific flows | Status |
|---|---|---|---|---|---|---|
| Guest | n/a | `/` | PASS: 59 private pages redirect home | SYS-003, OBS-008 | Browse, search, packages, map: page loads | PARTIAL (no flow testing yet) |
| Citizen (`user@`) | PASS 200 | `/search` | PASS: `/admin`, Foxer dashboards redirect; Foxer create pages show apply gate | SYS-003, SYS-004 | Package booking + Stripe payment PASS; concurrency PASS; cancel PASS; identity verification PASS | PARTIAL |
| Event Foxer (`host@`) | PASS 200 | `/creator-dashboard` | PASS | SYS-003, SYS-004, QA-003 | Event creation, quotes, check-in: NOT TESTED | PARTIAL |
| Venue Foxer / Mayor (`mayor@`) | PASS 200 | `/creator-dashboard` | PASS | SYS-003, SYS-004, QA-003 | Venue CRUD, blocked dates, bookings: NOT TESTED | PARTIAL |
| Provider: Service (`servicefoxer@`) | PASS 200 | `/creator-dashboard` | PASS | QA-003 | Service listing, supplier requests: NOT TESTED | PARTIAL |
| Provider: Gear (`gearfoxer@`) | PASS 200 | `/creator-dashboard` | PASS | QA-003 | Asset listing, item bookings: NOT TESTED | PARTIAL |
| Provider: Performer (`performerfoxer@`) | PASS 200 | `/creator-dashboard` | PASS | QA-003 | NOT TESTED | PARTIAL |
| Event Coordinator (`coordinator@`) | PASS 200 | `/creator-dashboard` | PASS | QA-003 | Appointment-based check-in: NOT TESTED | PARTIAL |
| Investor (`investor@`) | PASS 200 | `/creator-dashboard` | PASS: only role reaching `/foxer/create-investment` | QA-003 | Partnerships, revenue share, withdrawals: NOT TESTED | PARTIAL |
| Multi-role (`multirole@`) | PASS 200 | `/creator-dashboard` | PASS: union of Event/Venue/Provider pages | QA-003 | NOT TESTED | PARTIAL |
| Admin Secretary (`secretary@`) | PASS 200 | `/admin` | PASS: no `/admin/refunds`, no creator dashboard | none beyond aborted navigations | Identity review: NOT TESTED as Secretary | PARTIAL |
| Admin (`admin@`, also holds Foxer roles, OBS-005) | PASS 200 | `/admin` | PASS | none beyond aborted navigations | Identity review approve PASS; moderation, refunds: NOT TESTED | PARTIAL |

API-level role checks (all roles):

| Check | Result |
|---|---|
| 493 authenticated endpoints with no session | PASS: all 401 |
| 166 permission endpoints as a Citizen | PASS: all 403 |
| Admin-only endpoints as the Admin Secretary | PASS: all 403 |
| Other users' private records (54 requests) | PARTIAL: the prior 54 probes were denied; Passport `coins`/`purchasedCoins` were newly reproduced as public to anonymous and cross-account callers (SEC-006, api#711/#712; PR #714 open). Favorites remain caller-scoped (DEC-003). |

## 2. Business-flow matrix

| # | Workflow | Status | Evidence | Notes / findings |
|---|---|---|---|---|
| 1 | Registration + email verification (Mailpit) | PASS | E2E API + Mailpit | Includes OTP lockout and password reset; OBS-010 |
| 2 | Sign-in, session, sign-out | PASS | E2E, 12 accounts | Sign-in posts after hydration (SEC-001 holds) |
| 3 | Account settings / profile edit | NOT TESTED | | |
| 4 | Identity verification with private storage | PASS | E2E local (LocalStack S3) | File lands in private bucket only; admin approve sets `identityVerifiedAt` |
| 5 | Foxer applications (Event, Venue, Provider, Investor) | PASS (Event Foxer) | API local + Mailpit | Fresh verified Citizen applies; duplicate open application refused; Citizen and Admin Secretary can't review (403); another user can't withdraw; admin approves → role granted, same session gains Event Foxer access, `role_request_approved` notification; decided request can't be re-reviewed. An empty application is accepted by design (OBS-011); identity documents not required yet (decision 2a, api#680). Venue/Provider/Investor applications NOT TESTED |
| 6 | Venue / Place CRUD, blocked dates | PASS | API local | Citizen and Event Foxer can't create venues (403); Venue Foxer creates (needs province, city, barangay); client `available` forced to `pending`; owner can't self-approve; Admin Secretary approves; owner blocks/unblocks a date; another user can't (403). Citizen Places: create, other user can't edit |
| 7 | Service / Gear listings | PASS | API local | Provider creates a service (with image); client-sent `available` forced to `pending`; owner can't publish by update (403); Citizen can't approve (403); Admin Secretary approves (200, `queue:decide`) |
| 8 | Package (template) creation and approval | NOT TESTED | | |
| 9 | Supplier requests: accept, reject, withdraw | NOT TESTED | | |
| 10 | Discovery, search, filters, categories | PARTIAL | E2E pages load | SYS-003 categories call 404 |
| 11 | Match requests, quotes, negotiation | PASS | API local + genuine Stripe test PaymentIntent | Own-idea request needs one of the Citizen's Places; unrelated Foxer can't read/accept/quote (404); quote with another provider's listing refused; other Citizen can't accept or pay; double accept 409; pay creates booking + PaymentIntent (`metadata.bookingId` matches); same Foxer same day refused 409; webhook confirms booking with ticket. Invoice stays `pending` (api#705) |
| 12 | Book a package (from template) | PASS | API local + dev | |
| 13 | Same slot booked concurrently | PASS | API local, 6 parallel | 1 succeeds, 5 get 409 |
| 14 | Hosted Checkout payment → confirmation | PASS | E2E dev (api#635) and local; genuine Stripe sandbox | SYS-005 second pending invoice |
| 15 | Webhook signature, replay, idempotency | PASS | API local, real Stripe event | |
| 16 | Cancel a pending booking; slot released | PASS | API local | |
| 17 | Cancel a paid event; refunds | FAIL | E2E dev + API local | SYS-001 (api#704) booking stays confirmed; SYS-002 ₱0 refund marks invoice partially refunded; paid booking cancel 10 months ahead refunds 0% (DEC-001); admin bookkeeping refund unbounded (DEC-004). Refund that pays out PASS: venue with Flexible 100%/24 h policy, ₱21,000 paid by test card, cancel → Stripe refund ₱21,000 `succeeded`, payment `refunded`, repeat cancel issues nothing; client-sent ₱1 amount refused (409); another user can't start the payment (403) |
| 18 | Item (asset/service) bookings | PASS | API local | Book, cancel; fake PI 502, real PI from another booking 403, cash 400, other user 400/404, renter can't set `confirmed` (409); 4-way stock race → 1 succeeds |
| 19 | Waitlist: join, view, claim | FAIL | E2E browser + API routes | SYS-004 (web#552) |
| 20 | Guests, invitations, tickets | PASS | API local + Mailpit, genuine Stripe test payment | Booker adds a guest by email; invitation email delivered; another user can't add guests (403); guest gets a ticket; unrelated Foxer can't check the guest in (403); venue Mayor checks the guest in; re-scan 409. Guest-count limit inconclusive (whether the booker counts is unclear). Adding a registered guest by `userId` rejects real account ids (OBS-012) |
| 21 | Check-in, attendance, completion | PASS | API local; event day simulated by moving one local booking's start time | Unrelated Foxer 403, ticket holder 403, unknown ticket 404, organizer 200 → booking `completed`; re-scan answers 200 "already settled" with no side effects (idempotent by design); 3 concurrent re-scans add nothing |
| 22 | Passport stamps, Tokens, badges, vouchers, rewards | PARTIAL | API local | A fresh non-seed Citizen who paid and was checked in earns one stamp (0 → 1); seed accounts earn none by design. Tokens, badges, vouchers and rewards redemption NOT TESTED |
| 23 | Reviews, Foxer Score | PARTIAL | E2E pages | QA-003 Foxer Score 404 (fix held in web#551) |
| 24 | Investor partnerships, revenue share, withdrawals | PARTIAL | API local | Create offer: Citizen and Event Foxer refused (400 "Only Partner Foxers"; nit: should be 403), Investor 201; another user can't cancel/archive/delete (403) or accept (only target Mayor/Owner); public detail exposes only public partner fields; owner cancel 200. Partnership proposals, Stripe partnership checkout, revenue share payouts and withdrawals NOT TESTED |
| 25 | Ledger, transfers, payouts, settlement | PARTIAL | dev payment ledger checked | Payout reversal on refund: api#702 |
| 26 | Notifications, email delivery | FAIL | API local + Mailpit | Verification, reset, approval and cancellation notices/emails arrive; booking confirmation is silent when the webhook confirms (api#707) |
| 27 | Admin moderation, audit trail | NOT TESTED | | |
| 28 | Account deletion / anonymization | FAIL | API local | Admin delete of a user with a booking: 500, nothing removed, session still valid (api#684); raw Prisma error in response (api#706). No self-service deletion endpoint |
| 29 | Stripe Connect onboarding (Foxer) | BLOCKED | | Needs a Connect test account walk-through in a browser; e2e key fixed late (OBS-009) |

## 3. Security areas

| Area | Status | Notes |
|---|---|---|
| Authentication on the 493 sign-in-required endpoints | PASS | 401 sweep; 78 public endpoints are open by design |
| Role guards (166 `perm:*` endpoints) | PASS for Citizen and Admin Secretary | 403 sweep; other roles not swept route by route |
| Resource ownership (IDOR) | PARTIAL | 43 read and 19 write endpoints runtime-tested, all denied; 474 endpoints have only the guard check (endpoints.md) |
| Role permissions | PASS | Citizen and Secretary sweeps |
| Object-level access (IDOR), seeded records, reads and listing writes | PASS | Records the seed lacks (conversations, match requests, places, proposals, funding, redemptions) NOT TESTED |
| Private documents / storage | PARTIAL | Local fix verified; deployed exposure BLOCKED (infra admin); PR #700 owned by the other agent |
| Webhook signature and replay | PASS | |
| Payment races (double booking) | PASS | |
| Upload validation (type, size, content) | PASS | Content-sniffed on public and private routes |
| Rate limiting | BLOCKED | Off when `NODE_ENV=development` (OBS-002); needs dev or a production-mode local run |
| Headers / CSP, CSRF, cookies, CORS | PARTIAL | API headers, cookies, CORS, CSRF PASS; web headers missing (web#554) |
| Sensitive data in responses | FAIL (fixes in review) | Raw errors api#706; Passport Token balances api#711/#712, fix in PR #714 (required CI and Vercel passed; review pending); Favorites list privacy verified (DEC-003). |
| Audit logging | NOT TESTED | |

## 4. Other phases

| Phase | Status |
|---|---|
| Database and architecture | PARTIAL: integrity queries on the e2e DB pass (135 tables, all with PKs, 291 FKs; no orphan bookings, duplicate tickets or ticketed pending bookings; unique indexes on payment references, Stripe event ids, ticket codes). 3 pending invoices hold paid payments (api#705). Transaction/rollback review, job reliability and performance NOT TESTED |
| UI/UX at 3 widths, accessibility | PARTIAL: 73 pages at 1366/820/390 px with no overflow; keyboard sign-in PASS; naming gaps web#555; console/API failures per role in findings (SYS-003, SYS-004). Manual heuristic review of each journey (friction, empty/error states) NOT TESTED |
| Mobile (Flutter) | PARTIAL: Android emulator (Pixel 7, API 36), debug build of mobile staging `cfd94e8` against the local staging API. Welcome, email sign-in (seed Citizen), location prompt, home tour, Bookings (needs-you, upcoming, history with cancelled bookings), own profile (coins shown only to the owner, Saved marked private) and the booking pass with QR all PASS and match API data. Card payment BLOCKED (no `pk_test` key locally). iOS and physical device NOT TESTED; Android SDK licences unaccepted (owner action) |
| Partners app | N/A: paused by owner decision 9c |

### Web section pass (2026-12-12 evening, local staging web 6011 / API 6012)

- **Admin:** all 21 `/admin/<section>` pages load. 0 console errors, 0 failed API calls. PASS.
- **Admin Secretary:** redirected to `/admin` from 7 sections:
  - citizens, bookings, disputes, payouts, refunds, platform-fees, promotions.
  - Matches the Secretary's narrower permissions; the API 403s are covered in row "Admin-only endpoints as the Admin Secretary". PASS.
- **Foxer dashboards:** checked 15 creator-dashboard and Foxer pages each for Event Foxer, Mayor, Coordinator (Provider) and Investor.
  - Each role is redirected from sections it doesn't hold:
    - the Event Foxer from services, assets, venues, promotions and marketplace requests;
    - the Mayor from events, services and assets;
    - Providers from events and venues;
    - only the Investor reaches `/foxer/create-investment`; the others go to `/foxer/apply-investor`.
  - PASS for gating.
  - The only failed request is `GET /api/proxy/v1/foxer-score/me` 404 on the dashboard. It's the known Foxer Score path bug fixed by web#551, kept open by the owner.
- **Not covered:** this pass checks loading and gating, not every form submission. Those flows were run through the API (see findings "Security controls verified").

## 5. Fixture manipulation (read before trusting a check-in result)

Some results were reached by **changing dates directly in the isolated test database** (`foxpassport_e2e`), not through the product:

| Test | What was changed | Why |
|---|---|---|
| Guest check-in and stamps (`flow-guests`, `flow-stamp`) | `bookings."startAt"` set to 5 minutes ago and `"endAt"` to 3 hours ahead, for the booking under test | The door only opens from 3 h before the start to 3 h after the end; the bookings were months away |
| Booking `570d7e06…` check-in (`flow-checkin`) | Its start time moved to today | Same |
| Other bookings dated 2027-11-20 to 2027-12-12 | Several moved to today | Same |

Only the booking row was moved, not its event, so these runs show what the door does **inside** the window. They do not prove the window itself. That logic (`assertDoorOpen`) has one existing HTTP test for "too early" (`booking.door-personal-code.http.spec.ts`) and none for "event is over". A live check of both edges, without moving any dates, is in the next round.


## 6. Final release-validation pass (2026-12-14)

Environment: rebuilt on DESKTOP-RSF6OLI. API `staging` `089cff1` (= `main`), web `staging` `dbf4d1f0`, database `foxpassport_e2e` freshly migrated and seeded, plus `pnpm seed:organizers` for task 6. Evidence level **API** throughout (direct calls with database checks); no browser pass this round. Scripts: scratchpad `e2e/t1a`–`t7.mjs` (not kept in the library). No dates were moved in the database: Jazz Night (organizer scenario) is seeded as happening now.

| # | Workflow | Result | Evidence and notes |
|---|---|---|---|
| 1 | Package lifecycle | **PASS** | Citizen can't create; submit refused until every required Supplier accepts (`SUPPLIERS_NOT_READY`); decline needs a reason; another Supplier can't answer; declined line must be removed by the Event Foxer; admin approves only a submitted package (#718); browse shows it; Citizen booking persisted with three line transactions; a same-day venue clash refused. Listings that accepted this Event Foxer before are accepted automatically (by design). |
| 2 | Supplier withdrawal | **PASS** (access); behaviour recorded | Only the line's Supplier can leave, with a reason, once; the package returns to draft and leaves browse; new bookings refused; Event Foxer notified. Existing booking untouched and the Citizen not told (DEC-006, api#725). |
| 3 | Admin moderation | **PASS** / identity decision **PARTIAL** | Package reject needs a reason; Secretary approves and rejects packages and listings; all `moderation.*` audited; #735 document rule holds (files in the private bucket); Secretary refused role applications and identity review. Admin identity decision not exercised (no record in seed). Gap: role-application and identity decisions unaudited (api#744). |
| 4 | Account settings and profile (Citizen, Service Foxer) | **PASS** | Edit persists; `systemRole`/`email`/`coins` refused (400); bio limit; username taken refused; wrong current password and mismatch refused; commission 403 for Citizen, 200 for Event Foxer. |
| 5 | Create and edit Venue, Service, Gear; no self-approval | **FAIL (Gear)** / PASS (Venue, Service); **re-run 2026-12-14 on `staging` `273daf3`: PASS (all three)** | Venue: `status: available` kept `pending` on create and edit. Service: created `pending`; edit to `available` 403 `INVALID_STATUS_TRANSITION`. **Gear: created and edited straight to `available`, public in the gear list, no moderation record** (`asset.service.ts` has no status rule). Other owners refused (403). |
| 5 (re-run) | Same, after api#746 | **PASS** | On `staging` `273daf3`: gear created with `status: available` is stored `pending`; an owner edit to `available` returns 403 "This gear needs approval before it can go live"; the pending gear is absent from the public gear list; another Provider cannot edit it (403). Service and Venue unchanged (pending, owner cannot publish). Gear made live before the fix stays live (test data `b3e58ed5…`): the fix does not touch existing rows. |
| 6 | Event Coordinator appointment and check-in | **PASS** | Only approved Event Coordinators can be appointed or accept (Provider + specialty + approved clearance); invited-but-not-accepted refused at the door; accepted coordinator checks in; removed coordinator refused; Check-in Helper works; Citizen, other Event Foxer, unteamed Organizer and guest refused. Venue-team staff may check in on the event's day (Ben, by design). |
| 7 | Rate limiting, production mode (port 6014, `foxpassport_e2e`, throwaway secret) | **PASS** | Global 1,000/15 min per IP (429 at the 1,000th); sign-in: Better Auth 3 per 10 s per IP (default, keyed on `X-Forwarded-For`), app limit 30 failures per account per 15 min (429 on the 31st, across IPs), `Retry-After` set. |

**Tooling found broken (not product):** `pnpm seed:organizers` writes the password on `users` but sign-in reads `accounts`, so its cast can't sign in; its Organizers also predate the Event Coordinator rule (specialty and clearance), so Ben can't accept his invitation. Credential rows were added by hand in `foxpassport_e2e` for this run.
