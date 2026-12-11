---
title: FoxPassport Local Web Application QA, Business Flow & Security Audit
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# FoxPassport Local Web Application QA, Business Flow & Security Audit

> **Current status: PARTIAL. Release sign-off remains open.**

## Executive summary

The isolated audit verified role approval and package permissions, Venue, Service, Gear and Package moderation, supplier acceptance and publication, booking eligibility/cancellation, inventory contention, and browser acceptance of Venue/Service/Gear quotations. API PRs #695/#698/#699 and web PRs #548/#549 have merged into `staging`; post-merge regressions and CI passed for #695 and #698. PR #699's post-merge CI run was still in progress at the last successful status query and could not be rechecked after GitHub access failed. Web PR #551 fixes the Foxer Score path and remains open as directed. API issue #679's private-document storage fix is implemented and fully validated locally; code remains uncommitted under the manual PR workflow, and deployment/storage migration remain blocked pending infrastructure. The user clarified guest timing and approved moderation decision audit records. Genuine payment, webhook, refund, transfer, payout, settlement and paid-attendance rewards remain BLOCKED on the dedicated Stripe sandbox. The separate Partners portal audit is deferred.

### Current staging and verification references (2026-12-12)

| Reference | API | Web | Meaning |
|---|---|---|---|
| Original audited staging | `83f861fbeac8b9b0442db64c000bc2b04aaf13a6` | `566cce895e5853eba604fc07c0d6cfcc93ba86dc` | Baseline used for original defect reproduction; see historical checkpoint below. |
| Remediation branch commits | `f5aa40683b45bb3ed6f6479b41d1789651649ac0` (#695) | `6ad7f8b01c2b4d07385bc0b56736635bd07e9447` (#548); `1de93ab75f7dc5bae4f6620be21f689ecb4c564f` (#549) | Reviewed PR heads. |
| PR merge commits / latest staging | `4dec238747dc5916a479d236b473e3ca33819847` | #548: `49d5b71a4869cdeffbda18697c5a9e759bb56aff`; #549/latest: `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8` | GitHub-confirmed API #695 and web #548/#549 merge commits; the rightmost web SHA is current staging after both merges. |
| Post-merge verification | `4dec238747dc5916a479d236b473e3ca33819847` | `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8` | Isolated worktrees and CI verified these refs. API regression: 2/2 tests passed; web focused regressions: 23/23 passed. Latest staging CI passed for both repositories. |
| Foxer Score fix branch | — | `0b7e15c8e3ef803eaf444b7eb904dfa3cd88b456` | PR #551 targets `staging`; local type-check, lint, diff check, 2 regression tests and GitHub CI passed; PR is clean, open and unmerged as directed. |
| API remediation branch commits | #698 `1176e3e7`; #699 `af0618e5` | - | Separate guest-ticket activation and moderation-audit PRs to `staging`; full local suites/build/validation passed. GitHub required CI passed for both #698 and #699 (runs [48875999711](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48875999711) and [48876510455](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48876510455)). |
| Latest API staging | `25161fbe375016488ad502ab7db9b9fa976311f0` | - | GitHub-confirmed merge of API PR #699, after #698 at `3c45881af238250d8bde2224d9c9aa6823941c3e`. |
| API remediation verification refs | #698 `1176e3e7`; #699 `af0618e5` | - | Branch heads used for full local verification. Both required PR CI runs and preview checks passed. #698 post-merge run 48882113452 passed. #699 post-merge run 48884154495 was in progress at last successful query; subsequent status check failed due to GitHub network/proxy unavailability. |
| Private-document security fix | `fix/private-document-storage-security`, based on API staging `3c45881a` at branch creation | - | Issue #679 implementation fully passed local tests, validation, lint and build; 329 files passed/1 skipped and 4,360 tests passed/17 skipped. API PR is pending manual creation. Deployment remains blocked because a dedicated private bucket and staging variable are not verified. |

API post-merge CI: [run 48857915874](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48857915874). Web post-merge CI: [run 48858128346](https://github.com/FORHU/fox-passport-republic-app/actions/runs/48858128346); [run 48858118650](https://github.com/FORHU/fox-passport-republic-app/actions/runs/48858118650).

## Environment and scope

| Item | Observed |
|---|---|
| Web branch / commit | Detached `origin/staging`, `566cce895e5853eba604fc07c0d6cfcc93ba86dc` |
| API branch / commit | Detached `origin/staging`, `83f861fbeac8b9b0442db64c000bc2b04aaf13a6` |
| Additional registered repository | Partners portal audit deferred. Investor and Provider coverage belongs in the main application for this audit. |
| Existing feature worktrees | Preserved; not modified |
| Web/API URLs | `http://localhost:6001` / `http://localhost:6002` |
| API base | `http://localhost:6002/api/v1` |
| Database | Disposable PostgreSQL 15, `127.0.0.1:55432`, database `foxpassport_audit`; ephemeral container, no volume |
| Test database | Separate `foxpassport_audit_test` database on the same loopback-only container; used only for database-backed API tests |
| Migrations / seed | 202 migrations deployed to both disposable databases; official development seed completed only on `foxpassport_audit` |
| Other local services | Windows Redis at `127.0.0.1:46379`; Mailpit SMTP/UI at `127.0.0.1:11025` / `127.0.0.1:18025` |
| External effects | Local Mailpit and disposable loopback database. Stripe key is a placeholder. Signed webhooks, private object storage and Connect are unavailable. |
| Browser | Playwright Chromium; headless launch required elevated execution. |

The latest remediation browser checks used isolated web/API worktrees at `127.0.0.1:6004` and `127.0.0.1:6005` against the same disposable database. API, web and auth fixes were kept on separate task branches. The temporary listeners were stopped after evidence capture. These worktrees did not use production credentials or shared infrastructure.

The audit worktrees are `active_workspace/_wt-foxpassport-audit-web` and `active_workspace/_wt-foxpassport-audit-api`. Their local `.env`, dependencies, and test artifacts are isolated to those worktrees. Original feature worktrees and branches were preserved. Six duplicate screenshot artifacts in the web worktree were verified byte-for-byte against the canonical evidence images in this library and removed from the worktree; all screenshot evidence remains in this report's library folder. The original blocked-only record is preserved separately as `FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT_BLOCKED_2026-12-11.md`.

## Inventory and role/permission checks

The staging implementation exposes public/catalog and authentication pages, Citizen/community and booking areas, creator dashboards for Event Foxer, Venue Foxer/Mayor, Provider, Event Coordinator and Investor specialties, and an Admin console with secretary/admin permission separation. The current API/ADR model treats Event Coordinator as a Provider specialty with permissions scoped by accepted Appointments, and Investor as a Provider Foxer retaining a distinct backend Investor role. The Library role summary now reflects both ADRs (DOC-001). Admin Secretary is limited to queue/moderation access without user administration.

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
| Authentication pre-hydration | FAIL on baseline; fix verified and merged to staging | PR #545 passed desktop/mobile initialization checks and hydrated POST. Merged into staging in PR #545. |
| Foxer Score dashboard request | FAIL on baseline; fix in review | Baseline Chromium request `/api/v1/v1/foxer-score/me` returned 404. PR #551 removes the duplicate version path and adds two focused tests; local checks and GitHub CI passed. The PR is open and unmerged as directed. |
| Registration and email verification | PASS (one synthetic account) | Browser registration, local Mailpit OTP, and verification submission; account/data exist only in disposable DB |
| Identity verification and role approval | PARTIAL | Admin approved a seeded Event Foxer application. API confirmed the role and permitted draft creation, while a Provider received 403. Valid private identity document review remains blocked on local private storage. |
| Place create/read/privacy | PASS (scoped probe) | Citizen created a disposable Place; owner and Admin read full address; unrelated account got 404; unauthorized edit got 404 and left record unchanged; test Place deleted |
| Service draft CRUD; Venue/package draft create/read/delete | PASS (scoped API journeys) | Service draft create/update/read/delete returned 201/200/200/200; unrelated Citizen read returned 404 and updated fields persisted. Venue and non-public package drafts were created, owner-read 200, unrelated Citizen read 404, deleted 200, and then returned 404. No publish, moderation approval, gear, or cross-role workflow was exercised. |
| Event creation and moderation | PASS for the tested request | Citizen created the event (201), could read it (200), and received 403 for Admin approval. Admin approval returned 200. SQL confirmed approved request and pending operational status. An unrelated Investor received 404 on detail and 403 on the Admin queue. Broader event management remains open. |
| Venue, Service and Gear moderation | PASS with synthetic media records | Three owner creates returned 201, pre-approval public detail returned 404, owner Admin actions returned 403, Admin approvals returned 200, and public detail then returned 200. SQL confirmed all three available. A separate fixture for each type was approved through the desktop Admin UI (200), and SQL confirmed availability. Object upload remains unverified. |
| Multi-supplier package | PASS for tested API/SQL transitions | Independent Venue, Service and Gear suppliers accepted; the package passed Admin review and public API discovery. SQL verified one accepted line of each kind. Gear withdrew and Service declined a fresh request, both with SQL-confirmed unavailable-on-date reasons. Contention across additional listing types and date ranges remains open. |
| Package booking and unpaid cancellation | PASS (scoped API journey) | Public package booking created `pending`; owner GET 200, unrelated account GET 404; canceled unpaid booking returned 200 and final status `cancelled`. Stopped before checkout; no payment attempted. |
| Direct Venue booking and unpaid cancellation | PASS (scoped API journey) | Available public seeded Venue booking created `pending`; owner GET 200, unrelated account GET 404; unpaid cancellation returned 200 and final status `cancelled`. No checkout/payment attempted. |
| Match request submission/cancellation | PASS (scoped API journey) | Citizen submitted a package match request (201; `awaiting_mayor`) and canceled it (200; final state `cancelled`); payment was not requested. |
| Dynamic priority window and quotation | PASS for tested cases | API and SQL verified unverified and synthetic verified eligibility, unpaid cancellation, and Citizen, Mayor, Event Foxer, then Citizen acceptance of a venue-only quote. A separate Chromium flow accepted a quote with Venue, Service and Gear lines (HTTP 200); SQL confirmed `accepted` history, all three line kinds and no Event or Booking. The synthetic request was then cancelled unpaid. |
| Live charges, paid cancellation/refunds, payout transfer and settlement | BLOCKED | No dedicated Stripe sandbox, signed webhook or Connect test recipients are configured. Unpaid booking cancellation and inventory release are covered above; Investor consent/cap/withdrawal rules are covered by code and tests, but no external transfer or settlement was exercised. |
| Guest list, invitations, ticket codes and door-access API rules | PARTIAL; fix merged | The product rule is confirmed: assignment and account response may occur before payment; existing invitation-delivery timing stays unchanged. Ticket codes remain hidden for pending/cancelled bookings and activate after valid paid confirmation or when a zero-cost booking is confirmed. Seven focused API suites passed 127/127, including cross-account views, pending/cancelled denial and zero-cost activation. PR #698 merged to staging; its post-merge CI passed. Real paid activation, invitation delivery and paid-attendance rewards remain blocked on Stripe. |
| Door admission and check-in authorization | PASS for tested API cases; browser smoke partial | Browser check-in for confirmed guests returned 200 for Event Owner and Mayor; duplicate returned 409 and SQL confirmed persistence. Post-merge focused API checks passed for allowed door-team check-in once, duplicate rejection, unrelated scanner 403, and unpaid/cancelled booking rejection (5/5 selected cases). Camera scanning and wider admission operations remain untested. |
| Passport stamps, Tokens, rewards and vouchers | PARTIAL; paid-attendance integration BLOCKED | Existing API tests cover stamp issuance only for eligible completed/checked-in bookings, no stamp after refund or review-only completion, idempotency, and reward rule/cap/hold behavior. These use test fixtures and do not verify a real payment or end-to-end paid-attendance lifecycle. Genuine paid-attendance reward confirmation remains BLOCKED on Stripe. |
| Investments, partnerships, withdrawals | PARTIAL | Main-app seeded account returned both Investor and Provider roles and was denied unrelated event and Admin access. ADR 0014 and passing API regression coverage establish owner consent, a 100% combined share cap, and a 30-day withdrawal notice evaluated at booking payment time. No live transfer, payout or settlement was attempted; those remain blocked on Stripe. |
| Admin audit trails and moderation mutations | PARTIAL; fix merged | Browser approval passed for Venue, Service, Gear and Package. Successful moderation decisions are explicitly required. PR #699 uses the existing AuditLog; a focused isolated API integration test verifies approval, rejection, actor/status context, persisted state and unauthorized denial. Required PR CI passed before merge. Post-merge run 48884154495 was still in progress at last successful query; terminal result could not be checked after GitHub access failed. |
| Place ownership / private address IDOR | PASS (scoped probe) | Cross-account direct GET/PATCH checks; see Place result above. |
| Booking ticket ownership, visibility and status API behavior | PASS (automated, scoped) | Three existing HTTP suites passed against the isolated test database; no browser ticket/QR lifecycle performed. Post-merge focused web auth/session checks also passed. |
| Inventory contention and data consistency | PASS for regression of confirmed defect; broader consistency PARTIAL | Original simultaneous Venue drafts returned 201 and 409 AVAILABILITY_CONFLICT while leaving an orphan Event. API #695 merged into staging. The isolated post-merge transaction-integrity suite passed 2/2 tests against the dedicated `_test` database; latest staging CI passed. Live checkout and duplicate payments remain BLOCKED on Stripe. |
| Cross-account ownership and authorization | PARTIAL, expanded post-merge | Earlier probes covered Place address, Booking, Event, invitation and supplier/role boundaries. Post-merge, four focused suites passed 37/37 for draft/published package visibility, Supplier/Admin access, event-request list roles, public listing redaction and deleted Gear visibility/edit rules. Broader object authorization for less common lifecycle endpoints remains open. |
| Read-only database consistency inspection | PARTIAL | SQL verified email verification, package visibility and supplier state, booking/cancellation, quote acceptance and guest check-in. Commerce consistency remains open. |
| Rate limiting and session lifecycle | PARTIAL | Prior focused auth/rate-limit suites passed; post-merge session replacement suite passed 4/4, verifying cookie/Bearer replacement, failed sign-in preservation and read-without-replacement. Broader live abuse/session review remains open. |
| Upload validation | PARTIAL, expanded post-merge | Identity endpoint rejected an authenticated synthetic `text/plain` upload with HTTP 400 before storage. Post-merge S3 service validation suite passed within the 29-test selected run, including renamed executables, empty/unsupported files, file signatures, declared presign metadata and upload ownership; S3 operations were mocked. Real private object-storage submission remains blocked because storage is disabled. |
| Unpaid cancellation and inventory release | PASS for tested paths | Post-merge waiting-bookings suite passed within the selected 29 tests; unpaid Citizen cancellation freed its date, and expiry/refusal paths freed dates. This does not verify paid cancellation/refund or live payment. |

## Findings register

| ID | Severity | Type | Finding | Status |
|---|---|---|---|---|
| SEC-001 | HIGH | Confirmed security vulnerability | Pre-hydration credential exposure in login URLs | Fixed in staging at `ff6f65bc`; issue #544 closed. |
| AUTH-LOG | LOW | Confirmed diagnostics privacy issue | Auth success and error diagnostics exposed account email/raw response details | Fixed in web PR #549, merged to staging at `3d36bc93`; issue #546 closed. Post-merge focused web suite passed. Limited to diagnostic output; no password/token exposure observed. |
| QA-002 | MEDIUM | Confirmed browser moderation workflow defect | Pending Package absent from Event Templates Admin table | Fixed in web PR #548, merged to staging at `3d36bc93`; issue #547 closed. Browser approval on the original baseline had been blocked in the UI, while API moderation remained a workaround. Post-merge focused web suite passed. |
| DATA-001 | MEDIUM | Confirmed data-integrity defect | Rejected overlapping Venue draft leaves an orphan Event | Fixed in API PR #695, merged to staging at `4dec2387`; issue #694 closed. Original overlap occurred only under contention and left an Event without a Booking; no duplicate booking or payment was observed. Post-merge transaction regression passed 2/2 and staging CI passed. |
| QA-003 | LOW | Confirmed dashboard/API route defect | Foxer Score request uses a duplicate `/v1` prefix, receives 404, and hides the dashboard card | Remediation is web PR #551, targeting `staging` at `0b7e15c8`; local and GitHub CI passed and merge state is clean. PR #551 remains open and unmerged as directed; issue #550 stays open. |
| SEC-002 | LOW | Confirmed ticket-credential disclosure | Pending positive-total bookings expose booking/guest ticket codes before activation | Pending/cancelled booking views and add-attendee responses exposed codes to booking parties; unrelated accounts remained denied and check-in rejected pending/cancelled bookings. Issue #696 was fixed in API PR #698, merged to staging at `3c45881a`; local regressions and post-merge CI passed. No unauthorized admission was observed. |
| AUDIT-001 | LOW | Confirmed moderation traceability defect | Successful moderation decisions have no explicit AuditLog decision event | Confirmed by the Package moderation inspection and explicit product requirement. Issue #697 was fixed in API PR #699 using existing infrastructure and merged to staging at `25161fbe`; local integration and required PR CI passed. Post-merge CI terminal state remains unverified. No unauthorized moderation was observed. |
| SEC-003 | HIGH | Confirmed private-document exposure risk | Missing private-bucket configuration falls back to public media storage; signed-in users could request links for arbitrary object keys and applicant responses exposed proof-of-funds storage keys | API issue #679 records these paths. Local remediation is implemented on `fix/private-document-storage-security` and focused regressions passed; full suite remains in progress. Dedicated private bucket and deployment configuration are unverified, existing uploads were not inspected, and the change is not merged or deployed. Severity reflects the sensitivity of identity/financial documents and the ordinary fallback path when configuration is absent. |
| QA-001 | LOW | Test harness / runtime observation | One Admin Dashboard E2E sequence timed out on first run, then passed standalone | Not reproduced on retry |
| ENV-001 | Resolved | Environment blocker | Previous audit had no verified local environment; isolated loopback-only environment now prepared | Resolved for this run |
| DOC-001 | INFO | Documentation inconsistency | Library role summary predated approved ADR 0005/0013 | Corrected in the Library. |
| UX-001 | INFO | UX opportunity | Mobile landing story is long before the event-category section | Observed; not a confirmed defect |

Severity reflects observed impact, likelihood and workflow reach. SEC-001 is HIGH because pre-hydration submission exposes login credentials in a URL that browser history and request logs can retain. QA-002 and DATA-001 are MEDIUM because moderation is blocked in the browser and overlapping attempts can leave orphan business records. AUTH-LOG, QA-003, SEC-002 and AUDIT-001 are LOW: auth diagnostics exposed email/raw response details without credentials; Foxer Score hides a dashboard card without changing booking/payment state; ticket codes were disclosed before payment but pending/cancelled admission remained refused; missing audit events reduce traceability while moderation authorization remains enforced. DATA-001 requires overlapping requests; the other defects affect ordinary use of their respective workflows.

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
- Browser remediation checks: the Admin queue displayed the pending Package and its approval returned 200; the multi-line quotation was accepted in Chromium with HTTP 200 and persisted the accepted state/three line kinds. Evidence: `evidence-admin-package-queue.png` and `evidence-browser-quote-before-acceptance.png`.
- API regression/build checks on the booking-integrity branch: 326 files passed, 4,351 passed and 17 skipped; `validate`, RBAC validation, lint and build passed.
- Web moderation branch: 273 files and 1,980 tests passed; type-check, build and validate passed; lint had zero errors and 85 existing warnings.
- Web diagnostics branch: 271 files and 1,978 tests passed; type-check, build and validate passed; lint had zero errors and 85 existing warnings.
- GitHub confirmed API #695 and web #548/#549 merged into `staging`; post-merge CI passed on API `4dec2387` and web `3d36bc93`. Links and full hashes are in the current staging reference table above.
- Browser logs also showed `GET /api/v1/v1/foxer-score/me` returning 404. The web client appends `/v1` although the configured API base already ends in `/api/v1`; the card silently returns `null` on error. Web issue #550 tracks the reproducible defect.
- The quote page's ancillary FX-rate requests returned 502 in the isolated environment; the quote display and acceptance endpoint still succeeded. Source review below found FX conversion is display-only; authoritative quote and payment amounts come from server snapshots and payment records.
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

**Not ready for release sign-off.** SEC-001, DATA-001, QA-002, AUTH-LOG, SEC-002 and AUDIT-001 fixes are confirmed merged into staging. Post-merge checks passed for #695 and #698; #699's post-merge CI terminal status is still unverified. QA-003 has a dedicated staging PR #551 with local and GitHub CI passing; it remains open as directed. SEC-003 remains unmerged and undeployed pending full local validation and private-storage infrastructure verification. Browser moderation and three-line quote acceptance passed for the tested fixtures. Genuine payment, webhooks, refunds, transfers, payouts, revenue-share settlement and rewards requiring paid attendance remain BLOCKED on the isolated Stripe sandbox. Guest lifecycle gates and moderation audit records follow the user-approved decisions recorded below.

## FX-rate failure investigation

The browser's quote page requested `/api/v1/fx/rates?base=PHP` and received HTTP 502 in the isolated environment. It still displayed and accepted the server-issued PHP quote. In the web app, `CurrencyProvider` uses FX data only to convert display amounts into the viewer's preferred currency; when data is absent, conversion falls back to the base currency. The quote acceptance call sends the quote/request identifiers rather than a client-calculated amount. On the API, booking creation computes totals from stored listing prices and server pricing rules, and payment initialization derives the payable amount/currency from the stored booking; `totalAmount` is explicitly not accepted for template bookings, and venue-booking client totals are ignored. Payment confirmation verifies the Stripe-reported amount/currency. No evidence showed the FX 502 changing an authoritative quotation or booking amount. The provider failure itself remains environment-specific and was not reproducible as a price-integrity defect; live FX provider reliability is not fully exercised.

## Administrative moderation decision audit requirement

Existing infrastructure records domain activity in `AuditLog` (observed Package activity included `package.item.add`). The tested approval changed Package state and visibility but produced no explicit decision record. The user has approved explicit events for successful existing approve/reject moderation operations; API issue #697 tracks the fix.

Each successful existing approve/reject operation records actor ID/email and role, target type and ID, decision, previous and resulting status, and timestamp through the current AuditLog schema. Unauthorized attempts do not create successful decision events. Free-form reasons are not copied to metadata to avoid duplicating personal information; existing target/workflow records remain authoritative for those reasons. The writer retains its established best-effort behavior. Scope covers Venue, Gear, Service, Package/Event Template and Event moderation endpoints; no new decision action or schema is introduced.

## Guest invitation lifecycle decision

The user confirmed that guest assignment and account response may occur before payment, while existing invitation-delivery timing remains unchanged. Ticket activation, admission and rewards require valid payment; a confirmed zero-cost booking is the explicitly approved no-payment exception. Pending and cancelled bookings do not expose ticket codes. Genuine paid activation and reward outcomes remain blocked until sandbox verification.

## Documentation consistency review

The library's `roles-and-relationships.md` was checked against API `CONTEXT.md`, accepted ADR 0013 (`docs/adr/0013-investor-is-a-provider.md`), updated ADR 0005 (`docs/adr/0005-organizer-role-and-appointments.md`), and staging authorization code. The earlier role summary was out of date. This comparison records the basis for the Library correction:

- **Product-facing hierarchy:** Event Coordinator is a vetted Provider Foxer specialty. Its specialty makes a person eligible for appointment; permissions come only from accepted event/venue Appointments.
- **Legacy backend role:** `organizer` remains as a compatibility enum for older clients while migration removes it; it is not the current product-facing role or application mechanism.
- **Investor:** A Provider Foxer who also retains the distinct `investor` backend RoleType (`providerFoxer` + `investor`). Investor-specific permission checks remain distinct under ADR 0013. The Partner Foxer presentation differs by client; the library row predates ADR 0013.
- **Admin Secretary/Admin:** The library's queue/moderation versus platform administration boundary matches the current permission checks reviewed in this audit.

The roles-and-relationships guide was corrected to reflect the accepted ADRs.

## UI/UX observations

- The home page was scrolled through at 1366×768 and 390×844 after network idle; no uncaught console errors or failed localhost requests were observed. Seeded statistic counts and image cards render after their scroll-triggered reveal, so the initial unscrolled full-page screenshot is a poor visual baseline by itself.
- The mobile landing hero is an intentional long scroll-driven story. The “Skip to events” affordance provides a route to the listings, but the “What are you planning?” section begins about 6,218 CSS px down at 390px width (roughly 7.4 viewport heights). This is an **UX opportunity** to review discovery speed, not a confirmed functional defect.
- UI review remains limited to the home page and existing route smoke tests. Accessibility, keyboard-only use, form loading/error states, and end-to-end workflow usability remain unverified.

## 2026-12-12 post-merge verification and audit checkpoint

**Authorized merges:** GitHub confirmed API PR #695 and web PRs #548/#549 merged to `staging` after unchanged reviewed-head, CI and mergeability checks. The latest staging commits are API `4dec238747dc5916a479d236b473e3ca33819847` and web `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8`. Staging CI passed ([API](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48857915874), [web check 1](https://github.com/FORHU/fox-passport-republic-app/actions/runs/48858128346), [web check 2](https://github.com/FORHU/fox-passport-republic-app/actions/runs/48858118650)).

**Post-merge regression evidence:** The API booking transaction-integrity suite passed 2/2 on the merged API SHA. Focused web moderation/auth/session tests passed 23/23 on the merged web SHA. Three more API suites passed 29/29 for upload validation, session replacement and unpaid cancellation/release; four ownership/authorization suites passed 37/37 for package visibility/redaction, event-request roles, public listing redaction and deleted-listing access. All database tests used only `foxpassport_audit_test`. The upload suite mocked storage, so no real private object-storage upload is claimed.

**Door authorization:** On the merged API SHA, five selected checks passed: door-team check-in succeeds once, duplicate scans fail, an unrelated scanner is denied, and unpaid/cancelled booking tickets are refused. Payout-success tests were excluded. Stamp/reward tests in the API suite cover rule gates and idempotency using fixtures; they do not establish a real paid-attendance/reward lifecycle.

**Additional confirmed fix:** Web PR #551 targets `staging` at head `0b7e15c8e3ef803eaf444b7eb904dfa3cd88b456`. It removes the duplicate `/v1` segment from both Foxer Score API helper paths and adds two regression tests. Local tests (2/2), type-check, targeted lint, diff check and GitHub CI passed; merge state is clean. The PR remains open and unmerged pending further authorization.

**Remaining business-rule and financial limits:** FX-rate requests returned 502, but the rates are used for viewer-facing display conversion only; server-side pricing snapshots and payable records remain authoritative. No incorrect amount was observed. Guest assignment and response are allowed before payment; invitation delivery timing stays unchanged; ticket/admission/rewards activate after valid payment, with confirmed zero-cost bookings as the approved exception. Successful moderation decisions require audit events, now being implemented in API issue #697. Genuine Stripe payment/webhook/refund/transfer/payout/settlement and paid-attendance reward workflows remain BLOCKED. Partners portal remains deferred. Release sign-off remains NOT READY.

## SEC-001 merge review

[PR #545](https://github.com/FORHU/fox-passport-republic-app/pull/545) was reviewed at `9b563f91`. GitHub Lint, Build & Test passed. The complete four-file diff is scoped to the desktop and mobile forms, hydration readiness and regression coverage. ESLint returned zero warnings with the limit set to zero across all four files. The four delayed-hydration and disabled-JavaScript checks passed on this same head during the prior checkpoint. Fresh hydrated logins returned 200 at both widths and fixture values were absent from observed request URLs.

The existing `useLogin` success handler prints the response object. Inspection of structured console arguments confirmed that both successful test logins emitted the account email. Credential values were omitted from evidence. The user approved the URL fix for staging independently of the diagnostics finding. GitHub confirmed the reviewed head was unchanged, the merge state was clean and Lint, Build & Test passed. PR #545 merged as `ff6f65bc17a81c3d63bdb9637bc50a136633bcb8`. Issue #544 was closed as completed. [Web #546](https://github.com/FORHU/fox-passport-republic-app/issues/546) tracks removing personal information from diagnostics.

## Stripe sandbox prerequisites

1. Provide access to a dedicated, Connect-enabled Stripe sandbox for the audit. Set its server secret in `STRIPE_SECRET_KEY` and its matching web publishable key in `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, using ignored local configuration or a secret manager. Use Stripe test payment methods and sandbox objects exclusively. [Stripe API keys](https://docs.stripe.com/keys)
2. Authorize Stripe CLI login to that sandbox. Forward platform snapshot events and connected-account snapshot events to `http://127.0.0.1:6002/api/v1/payments/webhook`, the shared raw-body endpoint. Load the platform and Connect listener signing secrets into `STRIPE_WEBHOOK_SECRET` and `STRIPE_CONNECT_WEBHOOK_SECRET`. The local listener secrets come from the CLI session. Verify delivery with app-created test objects and preserve only sanitized event identifiers and outcomes. [Local webhook forwarding](https://docs.stripe.com/webhooks#local-listener) and [Connect webhooks](https://docs.stripe.com/connect/webhooks.md?accounts-namespace=v2)
3. Set the loopback web origin for checkout returns and use local `STRIPE_CONNECT_RETURN_URL` and `STRIPE_CONNECT_REFRESH_URL` when testing onboarding. Confirm the supported sandbox recipient country for `STRIPE_CONNECT_ACCOUNT_COUNTRY`. Onboard synthetic Event Foxer and supplier recipients with Accounts v2 recipient transfer capability and test payout details. Include a synthetic Investor where the approved revenue-share workflow requires one. [Stripe Connect sandbox testing](https://docs.stripe.com/connect/testing.md?accounts-namespace=v2)
4. Exercise the accepted quote through PaymentIntent success and failure, and the applicable hosted Checkout flow through completion and expiry. Replay the same signed test event to check deduplication. For settlement, use the sandbox charge, its connected-account transfers and their recorded reversals, then check refunds, holds, balances and test payouts against the local ledgers. A platform charge refund and transfer reversal are distinct checks. [Stripe separate charges and transfers](https://docs.stripe.com/connect/separate-charges-and-transfers.md?platform=web&integration=custom&ui=elements&api-integration=paymentintents)

The audit has only a placeholder key, no signing secret, no usable Connect recipients, and no Stripe CLI on PATH. Payment-to-attendance remains blocked. The existing accepted quotation is retained for resumption.

## Audit history

The checkpoints below preserve the observed sequence. Use the executive summary, current results table and findings register for the latest status.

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

The staged lifecycle fixture remains in the disposable database so later booking checks can continue from its known state. Public browser discovery and package submission were exercised through browser and API checks respectively. At this checkpoint, Admin review UI, event moderation, Venue, Service and Gear moderation, quotation, and administrative audit trails were still open.

### Door check-in and remediation checkpoint

**Guest ticket check-in: PASS for seeded confirmed bookings.** The Event Owner checked in a guest through the ticket endpoint (200), a repeat scan returned 409, and the venue Mayor checked in a second guest (200). PostgreSQL showed both guest records checked in. The standard door seed supplied confirmed bookings. Camera scanning, invitation delivery, Passport stamps and payout integration remain unverified by this test.

**SEC-001 remediation:** [issue #544](https://github.com/FORHU/fox-passport-republic-app/issues/544) and [PR #545](https://github.com/FORHU/fox-passport-republic-app/pull/545), open to staging for manual review. Both viewport sizes passed delayed hydration and disabled JavaScript checks (four browser cases) and normal login against the disposable API. The original hydrated smoke checked console message text. A later structured console check confirmed the account email is present in the existing login response log. No screenshots or traces were captured during credential entry. Architecture validation, type checking, production build and all 1,968 unit/component tests passed using the matching API staging permission reference. Lint passed with 85 warnings across the repository. CI was pending at this historical checkpoint and later passed.

**Partners scope:** The [Republic Events epic](https://github.com/FORHU/fox-passport-republic-partners-app/issues/1) confirms an Investor and Provider workspace backed by the FoxPassport API, with foundation work still tracked. Use ADR 0013 for the current role model. The separate portal audit is deferred by product direction.

**Release readiness: not ready.** The sign-in fix awaits review and staging delivery. Remaining supply and moderation journeys, invitations, Passport rewards, audited settlement and the Partners portal still require evidence.


### Match and quotation checkpoint

**PASS for an unpaid venue-only match and quotation.** A Citizen submitted the venue request (201, awaiting Mayor). The Mayor accepted (200, awaiting Event Foxer), the Event Foxer accepted (200, awaiting quotation) and issued the venue-only quote (201). The Citizen accepted it (200). SQL confirmed the accepted request and quote, one venue line and no linked event before payment. The API and database phases were verified. Browser acceptance, quotations with Gear or Service lines, and payment confirmation remain open.

**Readiness remains not ready.** The accepted quote is kept in the disposable database for follow-up. Genuine payment, webhook replay, refunds and payout checks are blocked by the missing Stripe test and Connect configuration.


### Review and independent suppliers checkpoint

The isolated API reused the surviving disposable database. Venue creation first enforced the Philippine location fields; the final synthetic Venue used a US location. Local image metadata satisfied listing prerequisites without external storage. Three independent suppliers accepted a PHP package using a separate seeded Philippine Venue. PostgreSQL verified availability, publication and all accepted lines before testing withdrawal. Both the Service rejection and Gear withdrawal persisted with their reason. The Citizen event request was approved while remaining operationally pending. Main-app Investor role and scoped access checks passed.

Next checkpoint: verify independent supplier browser flows, quoted Gear/Service lines, inventory contention, audit records, invitations and rewards. Resume the accepted quotation through external payment and settlement once the consolidated sandbox prerequisites are available. The Partners portal remains deferred.


### Staging delivery and concurrent booking checkpoint

PR #545 merged into staging after explicit approval and a fresh CI/head check. The application and audit worktree refs were preserved. Web #546 records pre-existing diagnostics separately. The concurrent Venue test demonstrated that reservation locking prevented a second booking, while the rejected request left an incomplete Event. The guest test used the successful unpaid draft and did not establish payment-triggered invitation delivery or ticket activation. Partners remains deferred. Stripe configuration and external commerce checks remain blocked.


### Browser moderation and multi-line quotation checkpoint

Admin pressed Approve in the browser for each pending Venue, Service and Gear fixture. Each request returned 200 and SQL confirmed that all three became available. Package browser moderation could not proceed because the pending Package was absent from the table. The Admin Package endpoints returned the fixture and SQL confirmed it remained pending. The Admin page loads Event data for initial and client refresh while the moderation actions target Event Templates. Web #547 tracks the mismatch.

A multi-role Event Foxer created their own Service and Gear listings and obtained approval. A Citizen requested a separate Venue, the Mayor accepted, and the Foxer accepted and quoted the Venue with both listings. The Citizen accepted the quote. SQL recorded one accepted quote with asset, service and venue lines. This was an API and database check before payment. Aggregate audit-log counts confirmed successful booking creation, booking cancellation, package edits and package line additions. Passport stamps, Tokens, reward side effects and Investor settlement remain open.

Next checkpoint: administrative decision audit, browser quotation, and remaining ticket and reward cases. Retain the accepted quote for genuine test-mode payment when the sandbox is available.

### 2026-12-12 browser, remediation and remaining-rules checkpoint

**Browser Package moderation: PASS for the tested fixture.** On the isolated Admin UI, the pending synthetic Package appeared in the submissions table. Clicking Approve returned HTTP 200; read-only PostgreSQL confirmed `published` and `isPublic=true`. The screenshot is `evidence-admin-package-queue.png`. The package moderation repair is in [web PR #548](https://github.com/FORHU/fox-passport-republic-app/pull/548), based on the latest fetched `staging`; required CI passed and review is pending.

**Browser three-line quotation: PASS through acceptance, unpaid.** A synthetic Citizen submitted a request (201), the Mayor and Event Foxer accepted (200 each), and the Event Foxer issued a quote containing Venue, Service and Gear lines (201). The Citizen accepted it in Chromium (200). Read-only SQL confirmed state history through `accepted`, an accepted quote, line kinds `asset`, `service` and `venue`, and no Event or Booking. The request was then cancelled unpaid. No checkout or payment was started. Screenshot: `evidence-browser-quote-before-acceptance.png`. Ancillary FX-rate requests returned 502 in the isolated environment; they did not prevent quote acceptance and were not separately investigated.

**Administrative decision audit: PARTIAL.** The approved Package's audit-log rows contained only `package.item.add`; there was no explicit moderation-decision row. The reviewed approved documentation did not establish a specific audit event requirement, so this is recorded as a coverage gap without a speculative defect issue.

**Invitation timing: PARTIAL; rule clarification remains.** The pending booking's lock operation sent zero invitations, consistent with the API's payment gate. The matching-account attendee-ID path nevertheless showed/accepted the guest before `invitedAt`; the local SQL row had `inviteStatus=accepted`, `invitedAt=null` and a ticket code. The unrelated account received 404. Existing approved rules do not say whether this separate in-app answer path must wait for payment; no new rule or defect is inferred. Paid invitation delivery and ticket activation remain blocked.

**Investor and reward rules reviewed.** ADR 0014 and the passing API suite cover owner consent, the combined revenue-share cap, and the 30-day withdrawal notice evaluated against booking payment time. No Stripe transfer/payout was invoked. Daily-login rules require a paid attended booking before granting Tokens; no genuine paid attendance exists in this disposable run. Passport stamps and attendance rewards from a paid booking therefore remain unverified rather than simulated.

**Additional confirmed dashboard defect.** Chromium observed `GET /api/v1/v1/foxer-score/me` returning 404. The web API helper adds `/v1` to a proxy whose configured API base already includes `/api/v1`; the reputation card silently disappears on error. [Web issue #550](https://github.com/FORHU/fox-passport-republic-app/issues/550) records the route and reproduction, related to historical dashboard issue #221.

**Focused remediation PRs (historical checkpoint):** [API #695](https://github.com/FORHU/fox-passport-republic-api/pull/695) contains the booking transaction fix; [web #548](https://github.com/FORHU/fox-passport-republic-app/pull/548) fixes Package moderation; [web #549](https://github.com/FORHU/fox-passport-republic-app/pull/549) removes personal data and raw response details from auth diagnostics. At this checkpoint they were open with required CI passed; they were subsequently merged into `staging` as recorded in the current status section. The separate Partners portal remains deferred; the isolated Stripe sandbox is still unavailable.

## Chronological checkpoint — 2026-12-12, remediation CI and remaining lifecycle limits

- API PR #698 required GitHub CI passed (run [48875999711](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48875999711)); API PR #699 required GitHub CI passed (run [48876510455](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48876510455)). Preview checks passed. Both PRs remain open and unmerged as directed.
- Local suites cover guest assignment, invitation response, ticket visibility, zero-cost activation, unpaid/cancelled restrictions, unauthorized access, moderation approval/rejection and denied actor behavior. API check-in cases and browser check-in for authorized Event Owner/Mayor passed. Camera-based QR scanning was not verified; reward rules passed within the API suite, but real paid-attendance rewards remain BLOCKED on Stripe.
- No production credentials, payment simulation or financial transaction was used. #551 remains open by direction. Partners portal remains deferred. FoxPassport remains NOT READY for release sign-off.
