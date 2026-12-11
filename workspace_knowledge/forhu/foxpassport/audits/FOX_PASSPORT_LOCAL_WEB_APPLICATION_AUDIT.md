---
title: FoxPassport Local Web Application QA, Business Flow & Security Audit
status: in progress
updated: 2026-12-11
created_by: rmValdez
updated_by: [rmValdez]
---

# FoxPassport Local Web Application QA, Business Flow & Security Audit

> **Status: PARTIAL — isolated staging audit completed for reachable UI, selected role permissions, and regression suite.** Core commerce, payment, cross-account ownership, data consistency, and several security areas remain untested. This is not a release certification.

## Executive summary

The audit resumed against detached worktrees at the latest `origin/staging` commits using an ephemeral PostgreSQL 15 database bound to loopback. No shared or production database was contacted. The official migrations and seed completed successfully. Local API and web services responded on ports 6002 and 6001. Stripe credentials were verified as test-mode prefixes; email was captured locally and external storage/notification integrations were disabled or pointed at non-existent local endpoints.

The first Playwright run completed with **36 passed, 1 failed, 1 skipped (38 total)**; the Admin Dashboard timeout passed in a standalone retry. A fresh full run on the same staging commits collected **38 tests: 37 passed, 1 skipped, 0 failed**. The one skip remains the Venue Studio edit case because the multirole account has no venue. Selected API regression checks totaled **457 passed across 30 files**. A pre-hydration login submission was reproduced on desktop and mobile as a GET containing credential field names in the query string, using dummy-only inputs. Registration/email verification, role application/withdrawal, a Place privacy probe, disposable Service/Venue/package draft ownership journeys, real unpaid direct Venue and package booking/cancellation, and a package match-request submit/cancel flow were also exercised. No application source was changed and no issue or PR was created.

**Readiness: NOT READY for release sign-off from this audit.** This reflects one confirmed security finding and substantial untested financial, ownership, and data-integrity flows; it is not a claim that every untested area is defective.

## Environment and scope

| Item | Observed |
|---|---|
| Web branch / commit | Detached `origin/staging`, `566cce895e5853eba604fc07c0d6cfcc93ba86dc` |
| API branch / commit | Detached `origin/staging`, `83f861fbeac8b9b0442db64c000bc2b04aaf13a6` |
| Additional registered repository | `fox-passport-republic-partners-app` (Investor/Provider portal) is not covered by these results; audit remains pending. Existing clone is on feature branch `chore/next-16-tailwind-4` at `06f0945`, with PR #11 open to `staging`. Continue from a separate staging worktree; preserve the existing branch and PR. See its [repository guide](../repositories/fox-passport-republic-partners-app/README.md). |
| Existing feature worktrees | Preserved; not modified |
| Web/API URLs | `http://localhost:6001` / `http://localhost:6002` |
| API base | `http://localhost:6002/api/v1` |
| Database | Disposable PostgreSQL 15, `127.0.0.1:55432`, database `foxpassport_audit`; ephemeral container, no volume |
| Test database | Separate `foxpassport_audit_test` database on the same loopback-only container; used only for database-backed API tests |
| Migrations / seed | 202 migrations deployed to both disposable databases; official development seed completed only on `foxpassport_audit` |
| Other local services | Redis at `127.0.0.1:56379`; Mailpit SMTP/UI at `127.0.0.1:11025` / `127.0.0.1:18025` |
| External effects | Test Stripe keys only; no real charge/refund/payout attempted. Email captured locally. External object storage, map, Google, and live notification integrations unavailable/disabled. |
| Browser | Playwright Chromium; headless launch required elevated execution. |

The audit worktrees are `active_workspace/_wt-foxpassport-audit-web` and `active_workspace/_wt-foxpassport-audit-api`. Their local `.env`, dependencies, and test artifacts are isolated to those worktrees. Original feature worktrees and branches were preserved. Six duplicate screenshot artifacts in the web worktree were verified byte-for-byte against the canonical evidence images in this library and removed from the worktree; all screenshot evidence remains in this report's library folder. The original blocked-only record is preserved separately as `FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT_BLOCKED_2026-12-11.md`.

## Inventory and role/permission checks

The staging implementation exposes public/catalog and authentication pages, Citizen/community and booking areas, creator dashboards for Event Foxer, Venue Foxer/Mayor, Provider, Event Coordinator and Investor specialties, and an Admin console with secretary/admin permission separation. The current API/ADR model treats Event Coordinator as a Provider specialty with permissions scoped by accepted Appointments, and Investor as a Provider Foxer retaining a distinct backend Investor role. The Library role summary is stale/ambiguous on these points (DOC-001). Admin Secretary is limited to queue/moderation access without user administration.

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
| Landing page scroll / local network / console | PASS for inspected homepage | Scrolled desktop and mobile page; 0 failed localhost requests and 0 console errors. Scroll-reveal stats/images appeared after scrolling. |
| Home journey discoverability | UX OPPORTUNITY | At 390×844, the scroll-story hero extends to about 6,218 CSS px before “What are you planning?”; a “Skip to events” affordance is present. No functional defect confirmed. |
| Authentication pre-hydration | FAIL | Reproducible credential-bearing GET documented under SEC-001 |
| Registration and email verification | PASS (one synthetic account) | Browser registration, local Mailpit OTP, and verification submission; account/data exist only in disposable DB |
| Identity verification and role approval | PARTIAL / BLOCKED | Synthetic Citizen submitted and withdrew an Event Foxer application (201 then 200, final status withdrawn). Admin role approval and resulting permissions were not tested. Authenticated identity status GET returned 200; an invalid synthetic text ID upload was rejected before storage. Valid private-document submission and identity approval were not run because external object storage is disabled. |
| Place create/read/privacy | PASS (scoped probe) | Citizen created a disposable Place; owner and Admin read full address; unrelated account got 404; unauthorized edit got 404 and left record unchanged; test Place deleted |
| Service draft CRUD; Venue/package draft create/read/delete | PASS (scoped API journeys) | Service draft create/update/read/delete returned 201/200/200/200; unrelated Citizen read returned 404 and updated fields persisted. Venue and non-public package drafts were created, owner-read 200, unrelated Citizen read 404, deleted 200, and then returned 404. No publish, moderation approval, gear, or cross-role workflow was exercised. |
| Event creation/management and gear CRUD | NOT TESTED | Event route access only; no event or gear mutations performed |
| Package booking and unpaid cancellation | PASS (scoped API journey) | Public package booking created `pending`; owner GET 200, unrelated account GET 404; canceled unpaid booking returned 200 and final status `cancelled`. Stopped before checkout; no payment attempted. |
| Direct Venue booking and unpaid cancellation | PASS (scoped API journey) | Available public seeded Venue booking created `pending`; owner GET 200, unrelated account GET 404; unpaid cancellation returned 200 and final status `cancelled`. No checkout/payment attempted. |
| Match request submission/cancellation | PASS (scoped API journey) | Citizen submitted a package match request (201; `awaiting_mayor`) and canceled it (200; final state `cancelled`); payment was not requested. |
| Dynamic priority-window enforcement, Mayor/Foxer approvals and quotations | NOT TESTED end to end | Focused booking-window and match-request API suites passed; no live priority-window journey, response by Mayor/Foxer, or quotation flow performed. |
| Charges, cancellations, refunds, payout holds, revenue sharing | BLOCKED / NOT TESTED | Test mode only; no Stripe webhook/Connect lifecycle configured or exercised |
| Guest list, invitations, ticket codes and door-access API rules | PARTIAL | Five focused guest-list/invitation/ticket-code/door-access HTTP/API suites passed (87 tests); no full user journey was performed. |
| Live QR scan/check-in, Passport stamps, Tokens, vouchers and reviews | NOT TESTED | No browser/device scan or reward lifecycle performed; automated door/ticket checks do not establish this end-to-end flow. |
| Investments, partnerships, withdrawals | NOT TESTED | Investor pages/API restrictions only |
| Admin audit trails and moderation mutations | NOT TESTED | Route/UI coverage only |
| Place ownership / private address IDOR | PASS (scoped probe) | Cross-account direct GET/PATCH checks; see Place result above |
| Booking ticket ownership, visibility and status API behavior | PASS (automated, scoped) | Three existing HTTP suites passed against the isolated test database; no browser ticket/QR lifecycle performed |
| Other IDOR (event/listing), live duplicate-payment behavior | NOT TESTED | No controlled object probes for those resource classes or concurrent browser/API booking attempts. Booking object ownership is covered by the package journey above; selected checkout concurrency and duplicate-checkout behavior is covered by mocked-Stripe database-backed tests only. |
| Read-only database consistency inspection | PARTIAL | Read-only query confirmed the synthetic registration's email-verified flag; no broad before/after integrity audit |
| Rate limiting and session lifecycle | PARTIAL | Focused auth/rate-limit/session suites passed; broader live abuse/session lifecycle review remains open |
| Upload validation | PARTIAL | Identity endpoint rejected an authenticated synthetic `text/plain` upload with HTTP 400 before storage; size limits, image/PDF edge cases, malware/content validation, and other upload endpoints remain untested. |

## Findings register

| ID | Severity | Type | Finding | Status |
|---|---|---|---|---|
| SEC-001 | HIGH | Confirmed security vulnerability | Desktop and mobile login forms can submit credentials in URL query before hydration | Reproduced on both viewports |
| QA-001 | LOW | Test harness / runtime observation | One Admin Dashboard E2E sequence timed out on first run, then passed standalone | Not reproduced on retry |
| ENV-001 | Resolved | Environment blocker | Previous audit had no verified local environment; isolated loopback-only environment now prepared | Resolved for this run |
| DOC-001 | INFO | Documentation inconsistency | Library role summary predates approved ADR 0005/0013 role architecture | Confirmed against API CONTEXT and staging |
| UX-001 | INFO | UX opportunity | Mobile landing story is long before the event-category section | Observed; not a confirmed defect |

### SEC-001 — Pre-hydration login sends credentials in the URL

- **Severity:** HIGH (credential disclosure if a user submits before hydration; practical exposure depends on request logging/history/referrer context).
- **Role / environment:** Any unauthenticated user, local staging web build.
- **Reproduction:** Open `/auth`; delay Next.js static script requests; enter dummy credentials and submit while the form is visible before React hydration.
- **Actual:** On both 1280px desktop and 390px mobile viewports, Chromium issued `GET /auth` with `email` and `password` query keys. Values were dummy-only and are intentionally excluded from this report. After hydration, the control submission used `POST /api/auth/sign-in/email` without credential query parameters.
- **Expected:** Login credentials must never be sent in a URL, including before client hydration.
- **Evidence:** Playwright request capture with an 8-second delay on `/_next/static/**`; both viewports reproduced the GET. The hydrated control used POST. Source review: `src/features/auth/components/LoginForm.tsx` and `src/features/auth/components/MobileAuthPage.tsx` initial login forms omit an explicit method.
- **Impact:** URLs can be retained in browser history and may be recorded by server/proxy logs or exposed through referrer handling. Treat as a confirmed security defect pending remediation.
- **Related form review:** The initially server-rendered desktop and mobile login forms contain named email/password inputs and have no method, so both share the pre-hydration behavior. Signup, forgot/reset-password and email-verification views are switched in client state after hydration; they are not present in the initial `/auth` HTML. The protected account-setup form is also client-state gated. The password-change form is rendered only in the client-selected security section and its controlled inputs have no `name` attributes. These code inspections did not reproduce a credential-bearing GET for those other flows; their ordinary successful operation was not audited here.
- **Scope:** No real account credentials were captured or written to evidence.

### QA-001 — Admin Dashboard first-run timeout

The Admin Dashboard sequence timed out under the suite’s 45-second limit while the app was cold/compiling and some proxied requests returned temporary 503 responses. Retrying that sequence alone with a 120-second timeout passed. Direct API probes also returned 200 afterward. This is recorded as a test/environment reliability issue, not a confirmed product defect.

### DOC-001 — Library role summary is behind the approved role model

The FoxPassport Library's `roles-and-relationships.md` predates accepted ADR 0013 and the 1 Dec 2026 update to ADR 0005. It presents Event Coordinator and Investor too much like independent marketplace roles. Staging/API documentation clarifies that Event Coordinator is a Provider specialty whose holders may be appointed; scoped permissions come from the accepted Appointment. `organizer` remains only as a compatibility enum during retirement. Investor keeps the distinct `investor` authorization role and also holds `providerFoxer`; its product presentation can be under Provider Foxer. Admin Secretary/Admin boundaries in the library summary matched the reviewed permission checks. This is a documentation issue only; no product defect or business rule change is inferred.

### UX-001 — Long mobile landing story

At 390×844, the mobile home hero's scroll-driven sequence extends to about 6,218 CSS px before the “What are you planning?” category section. A “Skip to events” affordance is present and the reviewed home page had no failed local requests or console errors. Record as a UX review opportunity, not a functional failure.

## Regression results and evidence

- Initial staging E2E: **36 passed, 1 failed, 1 skipped**. The correct total is **38**, not 39; the arithmetic reconciles, and the fresh Playwright output independently stated “Running 38 tests”. The Admin Dashboard timeout passed in a standalone retry.
- Fresh full staging E2E rerun: **37 passed, 1 skipped, 0 failed (38 total)** in 4.2 minutes. The Admin Dashboard and other routes passed; Venue Studio edit was skipped because the multirole account had no venue.
- Focused API rules: **53 passed across 5 files**, covering package booking-window decisions/configuration, match-role rules, and Place delete-race behavior.
- Database-backed API integration: **62 passed across 3 files** (Place privacy/ownership, event-place access, match requests) and **14 passed across 3 files** (checkout concurrency, payment lifecycle, refunds/payouts), all against `foxpassport_audit_test`.
- Role/application/Appointment/Investor rules: **156 passed across 7 files**. Authentication verification, rate limit, session replacement, and brute-force focused tests: **38 passed across 4 files**, using the isolated test database and Redis where applicable.
- Booking ticket ownership, booking visibility and booking status HTTP suites: **47 passed across 3 files**, on the separate isolated test database.
- Guest-list, guest-list view, invitation, ticket-code and personal door-code API suites: **87 passed across 5 files**, on the separate isolated test database.
- In total, the selected API regression scope was **457 passed across 30 files** (53 + 62 + 14 + 156 + 38 + 47 + 87). This is a targeted subset, not the full API test suite.
- The payment/refund/payout API tests mock Stripe. Checkout-concurrency tests verify internal duplicate-checkout/availability behavior and Stripe-call sequencing under the mock; they do not prove live Stripe connectivity or an actual external charge, refund, webhook, or payout.
- Nine mobile viewport route checks passed without horizontal overflow at 390×844.
- The SEC-001 pre-hydration reproduction and post-hydration control were observed in Chromium.
- Registration and email OTP verification used a synthetic disposable account; message delivery was captured by local Mailpit. No email was sent externally.
- Identity verification's authenticated status endpoint returned 200. A synthetic `text/plain` identity document upload was rejected with HTTP 400 and the expected image/PDF-only response before storage; no document or identity state was created/changed. A valid private document could not be submitted because object storage is disabled.
- A seeded synthetic Citizen submitted an Event Foxer application (HTTP 201), then withdrew that same application (HTTP 200; final status `withdrawn`). No role approval was performed and the existing account's roles were not changed by this flow.
- Using the isolated multirole session, created, updated, read, and deleted a Service draft (`catering`): HTTP 201/200/200/200, persisted update confirmed, unrelated Citizen read 404. Also created and deleted one Venue draft and one non-public Event Template/package; each create returned HTTP 201, owner reads returned 200, unrelated Citizen reads returned 404, deletes returned 200, and follow-up reads returned 404. These checks did not publish or approve the supply records and did not create Event bookings.
- A Citizen booked one existing public package through `POST /bookings/from-template`; the resulting booking was `pending`. Owner `GET /bookings/:id` returned 200 and unrelated account received 404. The Citizen canceled before checkout; cancellation returned 200 and follow-up state was `cancelled`. No checkout, Stripe request, charge, refund, or payment success was performed. This exercised a genuine API/database booking transition, not a live payment integration.
- A Citizen booked an available public seeded Venue through `POST /bookings/draft`; the resulting booking was `pending`. Owner `GET /bookings/:id` returned 200 and unrelated account received 404. The Citizen canceled while unpaid; cancellation returned 200 and status became `cancelled`, releasing the test reservation. No checkout or payment was attempted.
- A Citizen submitted a match request for a public package; API returned HTTP 201 with initial state `awaiting_mayor`. The Citizen read it (200) and canceled it (200; final state `cancelled`). No Mayor/Foxer decision, quote, or payment was made.
- Place privacy probe verified creator full-address access, unrelated-user 404, Admin full-address access, and an unrelated-account PATCH 404; the Place was deleted afterward. No unrelated record changed.
- Focused API automated coverage included package booking-window boundaries and Citizen/Event Foxer match-request roles; database-backed specs used only the separate `_test` database.
- Screenshots: `evidence-admin-retry.png`, `evidence-home-desktop.png`, `evidence-home-laptop.png`, `evidence-home-tablet.png`, `evidence-home-mobile.png`, `evidence-home-desktop-scrolled.png`, `evidence-home-mobile-scrolled.png`.
- Temporary seeded test data exists only in the disposable local database.

## Priorities and release readiness

1. **P0:** Review and remediate SEC-001, then add a regression check for submission before hydration.
2. **P0:** Complete authenticated cross-account ownership and authorization checks for booking, listing, event, place, and ticket objects.
3. **P0:** Exercise payment confirmation, webhook idempotency, cancellation/refund, payout holds, and database transaction consistency with test-mode integrations.
4. **P1:** Complete role application/approval and cross-role event/package flows, including booking windows and match requests.
5. **P1:** Verify privacy, upload validation, rate limits, session behavior, and administrative audit trails.
6. **P2:** Finish visual, loading/error/empty-state review at desktop, tablet, and mobile sizes.

**Verdict: NOT READY for release sign-off based on the evidence collected.** One high-severity security finding is confirmed, and core financial and object-ownership workflows remain untested. Passing page and regression checks must not be interpreted as passing those workflows.

## Documentation consistency review

The library's `roles-and-relationships.md` was checked against API `CONTEXT.md`, accepted ADR 0013 (`docs/adr/0013-investor-is-a-provider.md`), updated ADR 0005 (`docs/adr/0005-organizer-role-and-appointments.md`), and staging authorization code. The library document is stale/ambiguous, not evidence of an application defect:

- **Product-facing hierarchy:** Event Coordinator is a vetted Provider Foxer specialty. Its specialty makes a person eligible for appointment; permissions come only from accepted event/venue Appointments.
- **Legacy backend role:** `organizer` remains as a compatibility enum for older clients while migration removes it; it is not the current product-facing role or application mechanism.
- **Investor:** A Provider Foxer who also retains the distinct `investor` backend RoleType (`providerFoxer` + `investor`). Investor-specific permission checks remain distinct under ADR 0013. The Partner Foxer presentation differs by client; the library row predates ADR 0013.
- **Admin Secretary/Admin:** The library's queue/moderation versus platform administration boundary matches the current permission checks reviewed in this audit.

No business rule or source documentation was changed as part of this audit.

## UI/UX observations

- The home page was scrolled through at 1366×768 and 390×844 after network idle; no uncaught console errors or failed localhost requests were observed. Seeded statistic counts and image cards render after their scroll-triggered reveal, so the initial unscrolled full-page screenshot is a poor visual baseline by itself.
- The mobile landing hero is an intentional long scroll-driven story. The “Skip to events” affordance provides a route to the listings, but the “What are you planning?” section begins about 6,218 CSS px down at 390px width (roughly 7.4 viewport heights). This is an **UX opportunity** to review discovery speed, not a confirmed functional defect.
- UI review remains limited to the home page and existing route smoke tests. Accessibility, keyboard-only use, form loading/error states, and end-to-end workflow usability remain unverified.

## Proposed GitHub issue draft — SEC-001 (approval required)

**Repository:** `FORHU/fox-passport-republic-app`
**Title:** `[security] Prevent credentials from being sent in the login URL before hydration`
**Labels:** `security`, `bug` (confirm available repository labels when filing)

**Description**

The initial desktop and mobile login forms rendered by `/auth` omit an explicit form method. Before React hydrates, native browser submission therefore uses GET and serializes the named email and password inputs into the `/auth` query string. This was reproduced on the recorded staging commit `566cce895e5853eba604fc07c0d6cfcc93ba86dc` at 1280px and 390px, with Next static scripts delayed and dummy values only. After hydration the normal handler sends a POST to the Better Auth sign-in endpoint.

**Impact:** Credential-bearing URLs can be retained in browser history and may be exposed to request/proxy logs or referrer handling. No real credentials were used in reproduction.

**Reproduction:**
1. Open `/auth` with a slow connection or delay `/_next/static/**` scripts.
2. Before hydration completes, fill the visible email and password fields with dummy values and submit.
3. Observe a native `GET /auth` containing `email` and `password` query keys. Do not use real credentials.

**Affected components:** `src/features/auth/components/LoginForm.tsx` and the initial mobile login form in `src/features/auth/components/MobileAuthPage.tsx`.

**Suggested remediation:** Ensure the native pre-hydration submission path cannot place credentials in a URL, while preserving the intended hydrated sign-in behavior and an appropriate no-JavaScript response.

**Acceptance criteria:**
- A regression test delays or blocks hydration and proves that submitting either viewport's login form never issues a GET with credential parameters.
- The hydrated login path continues to submit credentials via POST and authenticates normally.
- No credential value is emitted in URLs, screenshots, test logs, or error output.

**Duplicate check:** Read-only `gh issue list` search on the web repository for `password`, `password credentials URL`, and `login GET method` returned no matching issue. Existing password issues found are unrelated. Local Development Library records contain no prior SEC-001 for this finding. No issue has been created.

## Audit checkpoint / resume point

The disposable services were recreated after the previous `--rm` containers had been stopped; migrations and seed were rerun from scratch. The current live audit state is at the two commit hashes in Environment and Scope. Registration/email verification, Event Foxer application/withdrawal, Service/Venue/package draft create/owner-read/unrelated-read/delete, public package and direct Venue pending-booking/cancel lifecycles, package match-request submit/cancel, Place privacy, booking ticket ownership/visibility/status and guest/invitation/ticket-code/door-access API suites, focused role/application/appointment/investor rules, and focused auth/session/rate-limit tests are covered. The selected API regression scope totals **457 passed across 30 files**, in addition to the web E2E results above. Resume with admin role approval and resulting permission checks, published listing moderation, event creation, dynamic priority-window enforcement, Mayor/Foxer responses and quotations, and further state transitions; then test Stripe test-mode/webhook behavior where the integration permits, and continue live QR check-in and Passport stamps, administrative audit trails, additional upload validation, database integrity, and broader UI/UX review. The registered partners portal (`fox-passport-republic-partners-app`) is an additional repository that still needs its own isolated staging audit; its existing feature clone and PR #11 must remain untouched. Do not repeat completed baseline E2E, role/auth-focused suites, booking ownership/status and guest/ticket/door API suites, or the SEC-001 desktop/mobile reproduction unless code changes change the audited commit.

### Windows workspace resume

Recreated the detached web and API worktrees at the recorded commits and restored disposable loopback-only PostgreSQL, Redis, and Mailpit. All 202 Prisma migrations applied. Redis uses port 46379 on this machine because Windows blocked the original port.

**Event Foxer role approval: PASS for assignment.** A seeded Citizen submitted an Event Foxer application (HTTP 201), a seeded Admin approved it (HTTP 200), and a fresh Citizen session returned the eventFoxer role from the profile endpoint (HTTP 200). Enforcement of the resulting permissions still needs a workflow check. The Partners portal clone is absent from this checkout.

### Role approval and permission enforcement checkpoint

**PASS for package draft permission enforcement.** An approved Event Foxer is expected to manage their own packages. The newly assigned account returned template:manage, created a draft (201), and read it back (200). The persisted draft identified that account as owner. A seeded Provider without Event Foxer permission received 403 for the same normal create action. Deleting the disposable draft returned 200, and the owner read then returned 404. Evidence is from authenticated API responses. Browser and independent SQL verification remain pending.

**DOC-001 corrected.** The Library role guide now explains the vetted Provider specialty and Appointment scopes from ADR 0005, and the Investor and Provider role requirements from ADR 0013.

**Readiness remains not ready.** Listing moderation and publishing, booking eligibility and quotation, payment and settlement, and the end-to-end attendance and rewards journey still require evidence. The Partners portal is a separate audit. Its clone is missing on this machine and its current product scope remains to be confirmed.

### Package publication and booking-window checkpoint

| Workflow | Status | Evidence |
|---|---|---|
| Event Foxer package creation, Mayor acceptance and Admin publication | PASS | The newly approved Event Foxer created a draft and attached a seeded Mayor's available venue. Submission while the venue request was pending returned 409 with SUPPLIERS_NOT_READY. The Mayor accepted, the Event Foxer submitted for review, and public detail returned 404 until Admin approval. Public detail then returned 200, and the package title appeared in the browser booking UI. PostgreSQL confirmed published, public, and an accepted venue line. |
| Booking-window validation and unverified booking eligibility | PASS for the tested account | The API rejected a public opening earlier than priority opening (400 BOOKING_WINDOW_INVALID). As the owner changed the window, the same unverified account received 403 BOOKING_NOT_OPEN before priority and during verified-only access, then received 201 after public opening. PostgreSQL contained one pending event and one pending booking for the fixture. |
| Verified priority acceptance | PASS for synthetic verified fixture | A seeded Citizen with a temporary local identity flag received 403 before priority opening and 201 during priority access. The Citizen cancelled the unpaid booking (200). SQL confirmed a cancelled booking and event. The fixture identity flag was restored. Identity document review was outside this check. |
| Payment and settlement | BLOCKED | The audit Stripe configuration contains a placeholder test key, with no webhook signing secret or Connect test setup. The created booking remains unpaid. |

The staged lifecycle fixture remains in the disposable database so later booking checks can continue from its known state. Public browser discovery and package submission were exercised through browser and API checks respectively. Admin review UI, event publishing, Venue, Service and Gear moderation, quotation, and administrative audit-trail evidence remain open.

### Door check-in and remediation checkpoint

**Guest ticket check-in: PASS for seeded confirmed bookings.** The Event Owner checked in a guest through the ticket endpoint (200), a repeat scan returned 409, and the venue Mayor checked in a second guest (200). PostgreSQL showed both guest records checked in. The standard door seed supplied confirmed bookings. Camera scanning, invitation delivery, Passport stamps and payout integration remain unverified by this test.

**SEC-001 remediation:** [issue #544](https://github.com/FORHU/fox-passport-republic-app/issues/544) and [PR #545](https://github.com/FORHU/fox-passport-republic-app/pull/545), open to staging for manual review. Both viewport sizes passed delayed hydration and disabled JavaScript checks (four browser cases) and normal login against the disposable API. The hydrated smoke check observed no fixture credential values in request URLs, browser console messages or page errors. No screenshots or traces were captured during credential entry. Architecture validation, type checking, production build and all 1,968 unit/component tests passed using the matching API staging permission reference. Lint passed with 85 warnings across the repository. CI was pending when checked.

**Partners scope:** The [Republic Events epic](https://github.com/FORHU/fox-passport-republic-partners-app/issues/1) confirms an Investor and Provider workspace backed by the FoxPassport API, with foundation work still tracked. Use ADR 0013 for the current role model. The clone is absent and launch inclusion still needs confirmation.

**Release readiness: not ready.** The sign-in fix awaits review and staging delivery. Remaining supply and moderation journeys, invitations, Passport rewards, audited settlement and the Partners portal still require evidence.


### Match and quotation checkpoint

**PASS for an unpaid venue-only match and quotation.** A Citizen submitted the venue request (201, awaiting Mayor). The Mayor accepted (200, awaiting Event Foxer), the Event Foxer accepted (200, awaiting quotation) and issued the venue-only quote (201). The Citizen accepted it (200). SQL confirmed the accepted request and quote, one venue line and no linked event before payment. The API and database phases were verified. Browser acceptance, quotations with Gear or Service lines, and payment confirmation remain open.

**Readiness remains not ready.** The accepted quote is kept in the disposable database for follow-up. Genuine payment, webhook replay, refunds and payout checks are blocked by the missing Stripe test and Connect configuration.
