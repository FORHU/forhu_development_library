---
title: FoxPassport full-system audit — progress log
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# Progress log

Dated checkpoints for the full-system audit, kept here rather than in the daily report while another agent edits that report (IDE work split: one agent per file).

## 2026-12-12 — Claude Code

**Environment:** local isolated stack (API `staging` `25161fbe` on port 6012, web `staging` `3d36bc93` on port 6011, database `foxpassport_e2e`, LocalStack S3, Mailpit).
- The e2e API `.env` now uses the shared Stripe **test** key, plus a local-only `STRIPE_WEBHOOK_SECRET` (`whsec_e2elocal…`). Real Stripe events are forwarded to the local webhook signed with that secret, as `stripe listen` does.
- Both files are ignored, never committed.

**Done**
- **Phase 1 browser pass:** 12 accounts × 73 static pages. Results and the per-role access summary are in [coverage-matrix.md](coverage-matrix.md).
- **Flows:**
  - registration, OTP verification, OTP lockout, password reset;
  - package booking and genuine Stripe sandbox payment;
  - webhook signature, replay and idempotency;
  - 6-way same-slot race; cancel and slot release;
  - door check-in on a simulated event day;
  - identity verification with private storage.
- **Security:**
  - upload content validation;
  - cookie flags, CORS/CSRF, API and web headers;
  - cross-account writes on assets, services, packages, venues and blocked dates.
- **Filed:** web#552 (waitlist routes), web#553 (categories 404), web#554 (web security headers), api#705 (duplicate pending invoice), api#706 (raw 500 errors). Commented on api#684 (deletion crash re-confirmed).

**Local test data left in place** (isolated database only):
- booking `570d7e06…`: paid, then checked in, now `completed`; its start time was moved to today for the check-in test;
- cancelled bookings from the race test;
- an account `audit.reg.*@example.test`;
- uploaded test files in the LocalStack buckets.

**Next, in order:**
1. Item (asset/service) bookings.
2. Match requests and quotes.
3. Guests and invitations.
4. Foxer application submission → admin approval → role granted.
5. Venue CRUD as owner.
6. Admin moderation and refunds.
7. Investor flows.
8. Notifications.
9. UI/UX at 3 widths.
10. Database checks (orphans, duplicates, constraints).
11. Mobile, final report.

## 2026-12-12 (later) — Claude Code

**Done:**
- item bookings: payment forgery, stock race;
- listing creation and moderation; Place creation;
- own-idea match request → quote → accept → PaymentIntent paid with a Stripe test card, webhook confirmed;
- paid-booking cancel; admin bookkeeping refunds;
- investor offers;
- DB integrity queries;
- responsive scan (4 role/width combinations × 73 pages);
- keyboard sign-in;
- notifications and email check.

**Filed or updated:** api#705 widened to both payment paths; api#707 (no confirmation notice on webhook confirmation); web#555 (accessibility). DEC-004 recorded (bookkeeping refunds unbounded).

**Local test data added:**
- service `6b9988e1…` (Audit Catering Service, approved);
- Place "Audit Home Garden";
- match requests `e47d1622…` (booking `7bf6f911…` paid, then cancelled) and `488ec2e9…`;
- 7 bookkeeping refund rows on `7bf6f911…`;
- a cancelled investment offer `4a99f273…`.

**Still NOT TESTED:**
- guests and invitations;
- venue CRUD and blocked dates as owner;
- package creation and approval;
- supplier requests;
- Foxer application submission → approval;
- admin moderation beyond services;
- reviews / Foxer Score data;
- stamps on a non-seed event;
- Stripe Connect onboarding;
- a refund that pays out (no package has a cancellation policy);
- rate limiting (needs production mode);
- mobile.

## 2026-12-12 (evening) — Claude Code

**Done:**
- Event Foxer application → approval;
- venue creation, moderation and blocked dates;
- direct venue booking with a genuine Stripe test payment, server-set amount (₱1 refused), and a 100% policy refund through Stripe;
- guests, invitation email, guest check-in;
- passport stamp for a non-seed Citizen.

Interim consolidated report: [report.md](report.md).

**Local test data added:**
- venue `75b44837…` (Audit Garden Hall, Flexible 100%/24 h);
- fresh accounts `audit.booker.*`, `audit.guest.*`, `audit.apply.*`;
- bookings on 2027-11-20, 2027-11-24, 2027-12-04, 2027-12-08 and 2027-12-12. Several of these were moved to "today" for check-in tests.

**Next, in order:**
1. Package creation and approval, then supplier requests.
2. Reviews / Foxer Score data; Tokens and rewards.
3. Partnership proposals, revenue share, withdrawals.
4. Admin moderation of events, reports and users.
5. Provider, Venue and Investor applications.
6. Stripe Connect onboarding in a browser.
7. Production-mode run for rate limiting.
8. Mobile on an emulator.
9. Heuristic UX review.

## 2026-12-12 — Passport privacy and local E2E configuration

- The updated web `.env` exists and its API target is loopback. `E2E_PASSWORD` is absent from that file and the current process environment; signed-in browser flows remain blocked.
- Reproduced SEC-006 on API baseline `25161fbe`: anonymous and another-Citizen route requests to `GET /api/v1/passport/:userId` returned HTTP 200 with synthetic `coins` and `purchasedCoins`. The approved rule permits balances only to the owner and admins with `users:read`.
- Favorites DEC-003 verified at the route: anonymous requests return 401; a cross-account `:userId` path still calls the service with the signed-in caller's ID and returns only that caller's list.
- Existing api#711 already tracks SEC-006. A duplicate audit issue api#712 was created after the initial search missed #711. API PR #714 links both records; it is open to `staging` at commit `c0a41d917a1aa2be809e9aebd134a8ee70a4b7a9`, mergeable, with required CI pending and no review decision. The work associated with #711 was left untouched; no PR was merged.
- PR #714 implements per-request filtering: public/non-privileged views omit `coins` and `purchasedCoins`; the owner and existing `users:read` admins retain them. Favorites caller-scoping is covered by a regression test.
- Focused HTTP suites passed 22/22; TypeScript check, Prettier, architecture validation (408 files), and lint passed (0 errors, 6 existing `venue.controller.ts` warnings). RBAC validation passed with 0 banned-guard hits and 172 existing authenticated routes without explicit permission/allow-list annotations.
- The initial source reproduction imported app startup and initialized loopback PostgreSQL/Redis connections; its Passport service was mocked. Follow-up focused suites mock app setup and emitted no database/Redis connection logs. No Stripe request or financial transaction was made.

## 2026-12-12 — PR #714 CI completion

- GitHub required check `Lint, Build & Test` passed on API PR #714 (run [48942299051](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48942299051)); Vercel and Preview Comments checks also passed.
- PR #714 remains OPEN, mergeable, based on `staging` at head `c0a41d91`; no review decision is recorded. No merge or deployment occurred.
- PR #714 links the existing api#711 finding and duplicate audit record api#712. The existing #711 work remains untouched.

## 2026-12-12 (night) — Claude Code: remediation PRs and production-mode run

**Remediation branches** (API, each in its own worktree under `active_workspace/_wt-*`, all to `staging`, none merged):

| Issue | Branch | PR | State |
|---|---|---|---|
| #708 manual refund cap (DEC-004) | `fix/manual-refund-cap` | #713 | Open. Follow-up `c8779c8f` reports "remaining 0.00", never a negative, on legacy over-refunded payments. 10/10 focused tests. |
| #705 paid booking keeps unpaid invoice | `fix/paid-booking-invoice-settled` | #715 | Open, CI passed. |
| #704 cancelled event still admits guests | `fix/cancelled-event-cancels-bookings` | #717 | Open. Full suite 4,360 passed / 0 failed. |
| #706 internal error text returned | `fix/safe-error-responses` | — | Full suite running; PR next. |
| #709 no-policy 0% refund (DEC-001) | `fix/no-policy-full-refund` | — | Full suite running; PR next. |
| #684 account deletion | `fix/account-deletion-anonymise` | — | Full suite running; PR next. Needs DEC-005 (Foxer with future paid bookings). |
| #711 passport balance (DEC-002) | — | other agent's #714 | My duplicate branch `fix/private-passport-balance` was dropped, not pushed. |

**Combined-fixes end-to-end** (`_wt-e2e-fixes`: staging plus all fix branches above except the dropped one; local only, never pushed; API on port 6013; genuine Stripe test PaymentIntents and signed webhooks): **17/17 PASS**.
- DEC-004: Citizen 403, Secretary 403, ₱99,999 on ₱12,960 refused 409; partial refund OK; an Idempotency-Key replay is recorded once; 4 concurrent ₱4,000 refunds → 2 succeeded; audit rows written.
- #704: event cancel refunded ₱12,960 in Stripe, booking cancelled, ticket refused 409.
- DEC-001: the preview shows 100%, and the cancel refunded ₱12,960 in Stripe.
- #684 live: admin delete 200; user row kept but scrubbed; booking kept; 10 sessions → 0; old token has no session; sign-in with the old email 401.

**Production-mode run** (combined fixes, `NODE_ENV=production`, port 6014, isolated e2e DB, own Redis `foxpassport-prodmode-redis` on 55442, a freshly generated auth secret; no deployed infrastructure touched):
- **Headers:** CSP, HSTS, `X-Frame-Options: SAMEORIGIN`, `nosniff`, `Referrer-Policy: no-referrer`, COOP/CORP all set; no `X-Powered-By`. PASS.
- **CORS:** the allowed origin passes. Foreign, unlisted loopback, LAN and `null` origins get 403 (dev mode would accept loopback/LAN; production does not). PASS.
- **Cookies:** the session cookie is `HttpOnly; SameSite=Lax`. `Secure` is absent only because the local base URL is `http`. Better Auth sets it, with the `__Secure-` prefix, on an `https` base URL. Deployed cookies were not inspected.
- **CSRF:** a session-cookie `PUT /profile` from a foreign origin got 403; sign-in from a foreign origin got 403. A request without an `Origin` header is accepted, which is normal for non-browser clients; browsers always send `Origin` on a cross-site PUT/POST, and `SameSite=Lax` withholds the cookie. PASS.
- **Rate limits:** sign-in with a wrong password got 429 on the 4th attempt per account, with and without `X-Forwarded-For`. The global 1,000/15 min limiter is active only in production. Better Auth logs "could not determine a client IP" for requests with no forwarded header and falls back to one shared per-path bucket. Deployed traffic passes through a proxy that sets the header, but this was not verified on the deployed stack.
- **Error sanitisation (#706):** malformed input (bad ids, wrong types, negative pages) on every endpoint except sign-out/delete-account/webhook, as Citizen and Admin and anonymously for public ones: 1,079 requests. **No response contained Prisma, SQL, stack or file-path text.** The 4 regex hits were false positives: normal listing text, and an HTML redirect page. PASS.
  - 5xx responses found: `GET /payouts/me?page=-1` (Prisma negative `skip`), and `GET /follows/:userId/{counts,followers,following}` with an unknown user returned 500 "User not found". Both responses were sanitised. Filed **api#716** (low).
- **Config validation:** a 5-character auth secret, a malformed Stripe key and an empty Stripe key each refuse to start. Improvement, not a defect: the public 43-character CI/test fallback secret passes the production check; adding it to the placeholder list would close that.

**Runtime checks on staging API (6012, unchanged code):**
- **DEC-003 favourites:** user A favourited a venue. User B reading `/favorites/user/<A>` got 200 with B's own empty list; anonymous got 401; `/favorites/check` as B said false; B's view of A's `/users`, `/profile` and `/passport` had no favourites. PASS.
- **Door window on natural dates (no fixture edits):** host scan of `seed-booking-jasmine-02` (ended 2026-07-30) → 409 "This event is over."; `seed-booking-birthday-01` (2026-12-18) → 409 "too early"; a non-host → 403; nothing checked in. PASS. Guest-ticket door edges are still untested; those bookings have no attendee tickets.

**Local test-data changes (isolated `foxpassport_e2e` only):**
- `flow-delete` anonymised the seed `coordinator@example.com` (id `33549758…`). Restored in place: email, name, username, roles and a new credential account; `deletedAt` cleared. Sign-in works again on 6012 and 6013. Anything the anonymisation removed (sessions, follows, notifications, archived listings) was **not** restored.
- Migration `20261212150000_user_deleted_at` (from the #684 branch) was applied to `foxpassport_e2e`. The staging API on 6012 ignores the extra column.
- `user@example.com` bio set to `csrf-probe` by the CSRF test; favourite added on a seed venue.
- Over-refunded legacy rows on booking `db3559d2…` (₱117,999 recorded against ₱12,960) come from pre-fix runs. Kept as evidence that such data can exist.

**Next, in order:**
1. PRs for #706, #709 and #684 once their full suites finish.
2. Package and supplier workflows in the browser.
3. Event Coordinator flows.
4. Reviews and rewards.
5. Investor flows.
6. Admin workflows.
7. Native mobile on an emulator.
8. UX audit.
