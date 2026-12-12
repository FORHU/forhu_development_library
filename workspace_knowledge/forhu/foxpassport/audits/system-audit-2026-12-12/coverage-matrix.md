---
title: FoxPassport full-system audit — coverage matrix
status: in progress
updated: 2026-12-12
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
| Other users' private records (54 requests) | PASS: denied. Open questions DEC-002 and DEC-003 |

## 2. Business-flow matrix

| # | Workflow | Status | Evidence | Notes / findings |
|---|---|---|---|---|
| 1 | Registration + email verification (Mailpit) | PASS | E2E API + Mailpit | Includes OTP lockout and password reset; OBS-010 |
| 2 | Sign-in, session, sign-out | PASS | E2E, 12 accounts | Sign-in posts after hydration (SEC-001 holds) |
| 3 | Account settings / profile edit | NOT TESTED | | |
| 4 | Identity verification with private storage | PASS | E2E local (LocalStack S3) | File lands in private bucket only; admin approve sets `identityVerifiedAt` |
| 5 | Foxer applications (Event, Venue, Provider, Investor) | PARTIAL | Code | Identity documents optional for Event/Venue/Provider today (only Organizer requires them); decision 2a tracked in api#680. Submission and approval NOT TESTED |
| 6 | Venue / Place CRUD, blocked dates | NOT TESTED | | |
| 7 | Service / Gear listings | NOT TESTED | | |
| 8 | Package (template) creation and approval | NOT TESTED | | |
| 9 | Supplier requests: accept, reject, withdraw | NOT TESTED | | |
| 10 | Discovery, search, filters, categories | PARTIAL | E2E pages load | SYS-003 categories call 404 |
| 11 | Match requests, quotes, negotiation | NOT TESTED | | |
| 12 | Book a package (from template) | PASS | API local + dev | |
| 13 | Same slot booked concurrently | PASS | API local, 6 parallel | 1 succeeds, 5 get 409 |
| 14 | Hosted Checkout payment → confirmation | PASS | E2E dev (api#635) and local; genuine Stripe sandbox | SYS-005 second pending invoice |
| 15 | Webhook signature, replay, idempotency | PASS | API local, real Stripe event | |
| 16 | Cancel a pending booking; slot released | PASS | API local | |
| 17 | Cancel a paid event; refunds | FAIL | E2E dev | SYS-001 (api#704) booking stays confirmed; SYS-002 ₱0 refund marks invoice partially refunded; DEC-001 |
| 18 | Item (asset/service) bookings | NOT TESTED | | |
| 19 | Waitlist: join, view, claim | FAIL | E2E browser + API routes | SYS-004 (web#552) |
| 20 | Guests, invitations, tickets | NOT TESTED | | |
| 21 | Check-in, attendance, completion | PASS | API local; event day simulated by moving one local booking's start time | Unrelated Foxer 403, ticket holder 403, unknown ticket 404, organizer 200 → booking `completed`; re-scan answers 200 "already settled" with no side effects (idempotent by design); 3 concurrent re-scans add nothing |
| 22 | Passport stamps, Tokens, badges, vouchers, rewards | NOT TESTED | | Pages load for all signed-in roles. Seed events award no stamp by design ("Seeded activity, no stamp"), so stamps need a non-seed event |
| 23 | Reviews, Foxer Score | PARTIAL | E2E pages | QA-003 Foxer Score 404 (fix held in web#551) |
| 24 | Investor partnerships, revenue share, withdrawals | NOT TESTED | | |
| 25 | Ledger, transfers, payouts, settlement | PARTIAL | dev payment ledger checked | Payout reversal on refund: api#702 |
| 26 | Notifications, email delivery | NOT TESTED | | |
| 27 | Admin moderation, audit trail | NOT TESTED | | |
| 28 | Account deletion / anonymization | FAIL | API local | Admin delete of a user with a booking: 500, nothing removed, session still valid (api#684); raw Prisma error in response (api#706). No self-service deletion endpoint |
| 29 | Stripe Connect onboarding (Foxer) | BLOCKED | | Needs a Connect test account walk-through in a browser; e2e key fixed late (OBS-009) |

## 3. Security areas

| Area | Status | Notes |
|---|---|---|
| Authentication on every endpoint | PASS | 571-endpoint sweep |
| Role permissions | PASS | Citizen and Secretary sweeps |
| Object-level access (IDOR), seeded records, reads and listing writes | PASS | Records the seed lacks (conversations, match requests, places, proposals, funding, redemptions) NOT TESTED |
| Private documents / storage | PARTIAL | Local fix verified; deployed exposure BLOCKED (infra admin); PR #700 owned by the other agent |
| Webhook signature and replay | PASS | |
| Payment races (double booking) | PASS | |
| Upload validation (type, size, content) | PASS | Content-sniffed on public and private routes |
| Rate limiting | BLOCKED | Off when `NODE_ENV=development` (OBS-002); needs dev or a production-mode local run |
| Headers / CSP, CSRF, cookies, CORS | PARTIAL | API headers, cookies, CORS, CSRF PASS; web headers missing (web#554) |
| Sensitive data in responses | FAIL | Raw 500 errors (api#706); DEC-002 coins, DEC-003 favorites |
| Audit logging | NOT TESTED | |

## 4. Other phases

| Phase | Status |
|---|---|
| Database and architecture | NOT TESTED (SYS-005 found incidentally) |
| UI/UX at 3 widths, accessibility | NOT TESTED (desktop width only so far) |
| Mobile (Flutter) | BLOCKED: no emulator run yet; physical device needs a person |
| Partners app | N/A: paused by owner decision 9c |
