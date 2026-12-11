# FoxPassport Local Web Application QA, Business Flow & Security Audit

> **Status: PARTIAL — isolated staging audit completed for reachable UI, selected role permissions, and regression suite.** Core commerce, payment, cross-account ownership, data consistency, and several security areas remain untested. This is not a release certification.

## Executive summary

The audit resumed against detached worktrees at the latest `origin/staging` commits using an ephemeral PostgreSQL 15 database bound to loopback. No shared or production database was contacted. The official migrations and seed completed successfully. Local API and web services responded on ports 6002 and 6001. Stripe credentials were verified as test-mode prefixes; email was captured locally and external storage/notification integrations were disabled or pointed at non-existent local endpoints.

The existing Playwright suite completed with **36 passed, 1 failed, 1 skipped**. The one timeout occurred on the cold/loaded Admin Dashboard sequence; a standalone retry passed. A pre-hydration login form submission was reproduced as a GET containing credential fields in the query string. This is a confirmed security issue requiring remediation review. No application source was changed and no issues or PRs were created.

**Readiness: NOT READY for release sign-off from this audit.** This reflects one confirmed security finding and substantial untested financial, ownership, and data-integrity flows; it is not a claim that every untested area is defective.

## Environment and scope

| Item | Observed |
|---|---|
| Web branch / commit | Detached `origin/staging`, `566cce895e5853eba604fc07c0d6cfcc93ba86dc` |
| API branch / commit | Detached `origin/staging`, `83f861fbeac8b9b0442db64c000bc2b04aaf13a6` |
| Existing feature worktrees | Preserved; not modified |
| Web/API URLs | `http://localhost:6001` / `http://localhost:6002` |
| API base | `http://localhost:6002/api/v1` |
| Database | Disposable PostgreSQL 15, `127.0.0.1:55432`, database `foxpassport_audit`; ephemeral container, no volume |
| Migrations / seed | 202 migrations deployed; official development seed completed on the disposable DB |
| Other local services | Redis at `127.0.0.1:56379`; Mailpit SMTP/UI at `127.0.0.1:11025` / `127.0.0.1:18025` |
| External effects | Test Stripe keys only; no real charge/refund/payout attempted. Email captured locally. External object storage, map, Google, and live notification integrations unavailable/disabled. |
| Browser | Playwright Chromium; headless launch required elevated execution. |

The audit worktrees are `active_workspace/_wt-foxpassport-audit-web` and `active_workspace/_wt-foxpassport-audit-api`. Their local `.env`, dependencies, and test artifacts are isolated to those worktrees. Original `.env` files and branches were preserved.

## Inventory and role/permission checks

The staging implementation exposes public/catalog and authentication pages, Citizen/community and booking areas, creator dashboards for Event Foxer, Venue Foxer/Mayor, Provider, Event Coordinator and Investor specialties, and an Admin console with secretary/admin permission separation. The approved role model in `roles-and-relationships.md` treats Event Coordinator as an appointment-scoped role, Investor as a distinct supply role, and Admin Secretary as queue/moderation access without user administration.

Seeded roles were used for page and API checks. All listed page requests returned HTTP 200 without uncaught page errors, except the Admin Secretary direct `/admin/citizens` navigation redirected to `/admin` as expected by the guard. API checks returned `/profile` 200 for each role. Admin Secretary and Admin could read aggregate `/admin/stats` and pending asset queue; ordinary marketplace roles received 403 for those admin APIs. `/users` returned 403 to Admin Secretary and marketplace roles and 200 to Admin. The stats response contains aggregate counts/revenue/category summaries rather than user-level records; its `admin:access` gate is consistent with the implemented role permission. These checks are route/authorization smoke coverage, not exhaustive object-level authorization tests.

| Role | Representative UI routes checked | API authorization observations |
|---|---|---|
| Citizen | bookings, rewards, community, settings, protected admin path | Profile 200; unauthorized admin access covered by E2E |
| Event Foxer | events, check-in | Admin stats/assets/users 403 |
| Venue Foxer / Mayor | venues, earnings | Admin stats/assets/users 403 |
| Provider Foxer | services, assets | Admin stats/assets/users 403 |
| Event Coordinator | team, event studio route | Admin stats/assets/users 403; studio rendering not fully established |
| Investor | partnerships, investments | Admin stats/assets/users 403 |
| Admin Secretary | needs-review; citizens route redirected | Stats/assets queue 200; users 403 |
| Admin | citizens, reports | Stats/assets/users 200 |

## Business-flow results

| Area | Result | Evidence / limit |
|---|---|---|
| Public pages, catalog/search, legal pages | PASS (covered routes) | Existing Playwright suite |
| Login UI validation and unauthenticated guards | PASS (covered cases) | Existing Playwright suite |
| Citizen pages: settings, community, bookings, rewards | PASS (page-level) | Does not establish full purchase/refund lifecycle |
| Creator and admin route visibility | PASS (covered routes) | E2E and role route sweep; not all mutations exercised |
| Admin Dashboard cold run | INCONCLUSIVE / harness timeout | Initial route timed out amid cold compile and transient proxy 503s; standalone rerun passed in 31.5s |
| Mobile route overflow | PASS for covered 390×844 routes | Existing suite checks nine routes |
| Desktop/tablet/mobile visual snapshots | CAPTURED | Home page snapshots at 1920×1080, 1366×768, 768×1024 and 390×844 |
| Authentication pre-hydration | FAIL | Reproducible credential-bearing GET documented under SEC-001 |
| Registration, identity verification, role application/approval | NOT TESTED | No complete end-to-end mutation flow run |
| Event/package/venue/place/service/gear CRUD and cross-role approvals | NOT TESTED | Route access only; no business mutations |
| Booking windows, direct/package bookings, match requests | NOT TESTED | No full journey performed |
| Charges, cancellations, refunds, payout holds, revenue sharing | BLOCKED / NOT TESTED | Test mode only; no Stripe webhook/Connect lifecycle configured or exercised |
| QR tickets, attendance, stamps, Tokens, vouchers, reviews | NOT TESTED | No end-to-end lifecycle verification |
| Investments, partnerships, withdrawals | NOT TESTED | Investor pages/API restrictions only |
| Admin audit trails and moderation mutations | NOT TESTED | Route/UI coverage only |
| IDOR, ownership boundaries, concurrency, duplicate payment prevention | NOT TESTED | No controlled cross-account object probes or concurrent transaction tests |
| Read-only database consistency inspection | NOT TESTED | Migrations and seed verified; no post-workflow integrity claims |
| Rate limiting, session lifecycle, upload validation | NOT TESTED | Beyond the login pre-hydration observation |

## Findings register

| ID | Severity | Type | Finding | Status |
|---|---|---|---|---|
| SEC-001 | HIGH | Confirmed security vulnerability | Login form can submit credentials in URL query before hydration | Reproduced |
| QA-001 | LOW | Test harness / runtime observation | One Admin Dashboard E2E sequence timed out on first run, then passed standalone | Not reproduced on retry |
| ENV-001 | Resolved | Environment blocker | Previous audit had no verified local environment; isolated loopback-only environment now prepared | Resolved for this run |

### SEC-001 — Pre-hydration login sends credentials in the URL

- **Severity:** HIGH (credential disclosure if a user submits before hydration; practical exposure depends on request logging/history/referrer context).
- **Role / environment:** Any unauthenticated user, local staging web build.
- **Reproduction:** Open `/auth`; delay Next.js static script requests; enter dummy credentials and submit while the form is visible before React hydration.
- **Actual:** Browser issued `GET /auth` with `email` and `password` query keys. Values were dummy-only and are intentionally excluded from this report. After hydration, the control submission used `POST /api/auth/sign-in/email` without credential query parameters.
- **Expected:** Login credentials must never be sent in a URL, including before client hydration.
- **Evidence:** Playwright request capture with an 8-second delay on `/_next/static/**`; control after `networkidle` used POST. Source review: `src/features/auth/components/LoginForm.tsx` form lacks an explicit safe method.
- **Impact:** URLs can be retained in browser history and may be recorded by server/proxy logs or exposed through referrer handling. Treat as a confirmed security defect pending remediation.
- **Scope:** No real account credentials were captured or written to evidence.

### QA-001 — Admin Dashboard first-run timeout

The Admin Dashboard sequence timed out under the suite’s 45-second limit while the app was cold/compiling and some proxied requests returned temporary 503 responses. Retrying that sequence alone with a 120-second timeout passed. Direct API probes also returned 200 afterward. This is recorded as a test/environment reliability issue, not a confirmed product defect.

## Regression results and evidence

- Existing staging E2E: **36 passed, 1 failed, 1 skipped** (39 total); the failed Admin Dashboard path passed in isolated retry. Venue Studio edit was skipped because the multirole account had no venue.
- Nine mobile viewport route checks passed without horizontal overflow at 390×844.
- The SEC-001 pre-hydration reproduction and post-hydration control were observed in Chromium.
- Screenshots: `evidence-admin-retry.png`, `evidence-home-desktop.png`, `evidence-home-laptop.png`, `evidence-home-tablet.png`, `evidence-home-mobile.png`.
- Temporary seeded test data exists only in the disposable local database.

## Priorities and release readiness

1. **P0:** Review and remediate SEC-001, then add a regression check for submission before hydration.
2. **P0:** Complete authenticated cross-account ownership and authorization checks for booking, listing, event, place, and ticket objects.
3. **P0:** Exercise payment confirmation, webhook idempotency, cancellation/refund, payout holds, and database transaction consistency with test-mode integrations.
4. **P1:** Complete role application/approval and cross-role event/package flows, including booking windows and match requests.
5. **P1:** Verify privacy, upload validation, rate limits, session behavior, and administrative audit trails.
6. **P2:** Finish visual, loading/error/empty-state review at desktop, tablet, and mobile sizes.

**Verdict: NOT READY for release sign-off based on the evidence collected.** One high-severity security finding is confirmed, and core financial and object-ownership workflows remain untested. Passing page and regression checks must not be interpreted as passing those workflows.
