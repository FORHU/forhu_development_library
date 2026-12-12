---
title: FoxPassport Local Web Application Audit — Checkpoint History
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# FoxPassport Local Web Application Audit — Checkpoint History

Dated checkpoints moved out of [the audit report](FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md) so it shows only current status. Each entry records what was true **at that checkpoint**; later entries and the report supersede earlier statements (for example, PRs described as open were merged later). Use the report for current status.


## Windows workspace resume

Recreated the detached web and API worktrees at the recorded commits and restored disposable loopback-only PostgreSQL, Redis, and Mailpit. All 202 Prisma migrations applied. Redis uses port 46379 on this machine because Windows blocked the original port.

**Event Foxer role approval: PASS for assignment.** A seeded Citizen submitted an Event Foxer application (HTTP 201), a seeded Admin approved it (HTTP 200), and a fresh Citizen session returned the eventFoxer role from the profile endpoint (HTTP 200). Enforcement of the resulting permissions still needs a workflow check. The Partners portal clone is absent from this checkout.

## Role approval and permission enforcement checkpoint

**PASS for package draft permission enforcement.** An approved Event Foxer is expected to manage their own packages. The newly assigned account returned template:manage, created a draft (201), and read it back (200). The persisted draft identified that account as owner. A seeded Provider without Event Foxer permission received 403 for the same normal create action. Deleting the disposable draft returned 200, and the owner read then returned 404. Evidence is from authenticated API responses. Browser and independent SQL verification remain pending.

**DOC-001 corrected.** The Library role guide now explains the vetted Provider specialty and Appointment scopes from ADR 0005, and the Investor and Provider role requirements from ADR 0013.

**Readiness remains not ready.** Listing moderation and publishing, booking eligibility and quotation, payment and settlement, and the end-to-end attendance and rewards journey still require evidence. The Partners portal is a separate audit. Its clone is missing on this machine and its current product scope remains to be confirmed.

## Package publication and booking-window checkpoint

| Workflow | Status | Evidence |
|---|---|---|
| Event Foxer package creation, Mayor acceptance and Admin publication | PASS | The newly approved Event Foxer created a draft and attached a seeded Mayor's available venue. Submission while the venue request was pending returned 409 with SUPPLIERS_NOT_READY. The Mayor accepted, the Event Foxer submitted for review, and public detail returned 404 until Admin approval. Public detail then returned 200, and the package title appeared in the browser booking UI. PostgreSQL confirmed published, public, and an accepted venue line. |
| Booking-window validation and unverified booking eligibility | PASS for the tested account | The API rejected a public opening earlier than priority opening (400 BOOKING_WINDOW_INVALID). As the owner changed the window, the same unverified account received 403 BOOKING_NOT_OPEN before priority and during verified-only access, then received 201 after public opening. PostgreSQL contained one pending event and one pending booking for the fixture. |
| Verified priority acceptance | PASS for synthetic verified fixture | A seeded Citizen with a temporary local identity flag received 403 before priority opening and 201 during priority access. The Citizen cancelled the unpaid booking (200). SQL confirmed a cancelled booking and event. The fixture identity flag was restored. Identity document review was outside this check. |
| Payment and settlement | BLOCKED | The audit Stripe configuration contains a placeholder test key, with no webhook signing secret or Connect test setup. The created booking remains unpaid. |

The staged lifecycle fixture remains in the disposable database so later booking checks can continue from its known state. Public browser discovery and package submission were exercised through browser and API checks respectively. At this checkpoint, Admin review UI, event moderation, Venue, Service and Gear moderation, quotation, and administrative audit trails were still open.

## Door check-in and remediation checkpoint

**Guest ticket check-in: PASS for seeded confirmed bookings.** The Event Owner checked in a guest through the ticket endpoint (200), a repeat scan returned 409, and the venue Mayor checked in a second guest (200). PostgreSQL showed both guest records checked in. The standard door seed supplied confirmed bookings. Camera scanning, invitation delivery, Passport stamps and payout integration remain unverified by this test.

**SEC-001 remediation:** [issue #544](https://github.com/FORHU/fox-passport-republic-app/issues/544) and [PR #545](https://github.com/FORHU/fox-passport-republic-app/pull/545), open to staging for manual review. Both viewport sizes passed delayed hydration and disabled JavaScript checks (four browser cases) and normal login against the disposable API. The original hydrated smoke checked console message text. A later structured console check confirmed the account email is present in the existing login response log. No screenshots or traces were captured during credential entry. Architecture validation, type checking, production build and all 1,968 unit/component tests passed using the matching API staging permission reference. Lint passed with 85 warnings across the repository. CI was pending at this historical checkpoint and later passed.

**Partners scope:** The [Republic Events epic](https://github.com/FORHU/fox-passport-republic-partners-app/issues/1) confirms an Investor and Provider workspace backed by the FoxPassport API, with foundation work still tracked. Use ADR 0013 for the current role model. The separate portal audit is deferred by product direction.

**Release readiness: not ready.** The sign-in fix awaits review and staging delivery. Remaining supply and moderation journeys, invitations, Passport rewards, audited settlement and the Partners portal still require evidence.


## Match and quotation checkpoint

**PASS for an unpaid venue-only match and quotation.** A Citizen submitted the venue request (201, awaiting Mayor). The Mayor accepted (200, awaiting Event Foxer), the Event Foxer accepted (200, awaiting quotation) and issued the venue-only quote (201). The Citizen accepted it (200). SQL confirmed the accepted request and quote, one venue line and no linked event before payment. The API and database phases were verified. Browser acceptance, quotations with Gear or Service lines, and payment confirmation remain open.

**Readiness remains not ready.** The accepted quote is kept in the disposable database for follow-up. Genuine payment, webhook replay, refunds and payout checks are blocked by the missing Stripe test and Connect configuration.


## Review and independent suppliers checkpoint

The isolated API reused the surviving disposable database. Venue creation first enforced the Philippine location fields; the final synthetic Venue used a US location. Local image metadata satisfied listing prerequisites without external storage. Three independent suppliers accepted a PHP package using a separate seeded Philippine Venue. PostgreSQL verified availability, publication and all accepted lines before testing withdrawal. Both the Service rejection and Gear withdrawal persisted with their reason. The Citizen event request was approved while remaining operationally pending. Main-app Investor role and scoped access checks passed.

Next checkpoint: verify independent supplier browser flows, quoted Gear/Service lines, inventory contention, audit records, invitations and rewards. Resume the accepted quotation through external payment and settlement once the consolidated sandbox prerequisites are available. The Partners portal remains deferred.


## Staging delivery and concurrent booking checkpoint

PR #545 merged into staging after explicit approval and a fresh CI/head check. The application and audit worktree refs were preserved. Web #546 records pre-existing diagnostics separately. The concurrent Venue test demonstrated that reservation locking prevented a second booking, while the rejected request left an incomplete Event. The guest test used the successful unpaid draft and did not establish payment-triggered invitation delivery or ticket activation. Partners remains deferred. Stripe configuration and external commerce checks remain blocked.


## Browser moderation and multi-line quotation checkpoint

Admin pressed Approve in the browser for each pending Venue, Service and Gear fixture. Each request returned 200 and SQL confirmed that all three became available. Package browser moderation could not proceed because the pending Package was absent from the table. The Admin Package endpoints returned the fixture and SQL confirmed it remained pending. The Admin page loads Event data for initial and client refresh while the moderation actions target Event Templates. Web #547 tracks the mismatch.

A multi-role Event Foxer created their own Service and Gear listings and obtained approval. A Citizen requested a separate Venue, the Mayor accepted, and the Foxer accepted and quoted the Venue with both listings. The Citizen accepted the quote. SQL recorded one accepted quote with asset, service and venue lines. This was an API and database check before payment. Aggregate audit-log counts confirmed successful booking creation, booking cancellation, package edits and package line additions. Passport stamps, Tokens, reward side effects and Investor settlement remain open.

Next checkpoint: administrative decision audit, browser quotation, and remaining ticket and reward cases. Retain the accepted quote for genuine test-mode payment when the sandbox is available.

## 2026-12-12 browser, remediation and remaining-rules checkpoint

**Browser Package moderation: PASS for the tested fixture.** On the isolated Admin UI, the pending synthetic Package appeared in the submissions table. Clicking Approve returned HTTP 200; read-only PostgreSQL confirmed `published` and `isPublic=true`. The screenshot is `evidence-admin-package-queue.png`. The package moderation repair is in [web PR #548](https://github.com/FORHU/fox-passport-republic-app/pull/548), based on the latest fetched `staging`; required CI passed and review is pending.

**Browser three-line quotation: PASS through acceptance, unpaid.** A synthetic Citizen submitted a request (201), the Mayor and Event Foxer accepted (200 each), and the Event Foxer issued a quote containing Venue, Service and Gear lines (201). The Citizen accepted it in Chromium (200). Read-only SQL confirmed state history through `accepted`, an accepted quote, line kinds `asset`, `service` and `venue`, and no Event or Booking. The request was then cancelled unpaid. No checkout or payment was started. Screenshot: `evidence-browser-quote-before-acceptance.png`. Ancillary FX-rate requests returned 502 in the isolated environment; they did not prevent quote acceptance and were not separately investigated.

**Administrative decision audit: PARTIAL.** The approved Package's audit-log rows contained only `package.item.add`; there was no explicit moderation-decision row. The reviewed approved documentation did not establish a specific audit event requirement, so this is recorded as a coverage gap without a speculative defect issue.

**Invitation timing: PARTIAL; rule clarification remains.** The pending booking's lock operation sent zero invitations, consistent with the API's payment gate. The matching-account attendee-ID path nevertheless showed/accepted the guest before `invitedAt`; the local SQL row had `inviteStatus=accepted`, `invitedAt=null` and a ticket code. The unrelated account received 404. Existing approved rules do not say whether this separate in-app answer path must wait for payment; no new rule or defect is inferred. Paid invitation delivery and ticket activation remain blocked.

**Investor and reward rules reviewed.** ADR 0014 and the passing API suite cover owner consent, the combined revenue-share cap, and the 30-day withdrawal notice evaluated against booking payment time. No Stripe transfer/payout was invoked. Daily-login rules require a paid attended booking before granting Tokens; no genuine paid attendance exists in this disposable run. Passport stamps and attendance rewards from a paid booking therefore remain unverified rather than simulated.

**Additional confirmed dashboard defect.** Chromium observed `GET /api/v1/v1/foxer-score/me` returning 404. The web API helper adds `/v1` to a proxy whose configured API base already includes `/api/v1`; the reputation card silently disappears on error. [Web issue #550](https://github.com/FORHU/fox-passport-republic-app/issues/550) records the route and reproduction, related to historical dashboard issue #221.

**Focused remediation PRs (historical checkpoint):** [API #695](https://github.com/FORHU/fox-passport-republic-api/pull/695) contains the booking transaction fix; [web #548](https://github.com/FORHU/fox-passport-republic-app/pull/548) fixes Package moderation; [web #549](https://github.com/FORHU/fox-passport-republic-app/pull/549) removes personal data and raw response details from auth diagnostics. At this checkpoint they were open with required CI passed; they were subsequently merged into `staging` as recorded in the current status section. The separate Partners portal remains deferred; the isolated Stripe sandbox is still unavailable.

## 2026-12-12 post-merge verification checkpoint

**Authorized merges:** GitHub confirmed API PR #695 and web PRs #548/#549 merged to `staging` after unchanged reviewed-head, CI and mergeability checks. The latest staging commits are API `4dec238747dc5916a479d236b473e3ca33819847` and web `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8`. Staging CI passed ([API](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48857915874), [web check 1](https://github.com/FORHU/fox-passport-republic-app/actions/runs/48858128346), [web check 2](https://github.com/FORHU/fox-passport-republic-app/actions/runs/48858118650)).

**Post-merge regression evidence:** The API booking transaction-integrity suite passed 2/2 on the merged API SHA. Focused web moderation/auth/session tests passed 23/23 on the merged web SHA. Three more API suites passed 29/29 for upload validation, session replacement and unpaid cancellation/release; four ownership/authorization suites passed 37/37 for package visibility/redaction, event-request roles, public listing redaction and deleted-listing access. All database tests used only `foxpassport_audit_test`. The upload suite mocked storage, so no real private object-storage upload is claimed.

**Door authorization:** On the merged API SHA, five selected checks passed: door-team check-in succeeds once, duplicate scans fail, an unrelated scanner is denied, and unpaid/cancelled booking tickets are refused. Payout-success tests were excluded. Stamp/reward tests in the API suite cover rule gates and idempotency using fixtures; they do not establish a real paid-attendance/reward lifecycle.

**Additional confirmed fix:** Web PR #551 targets `staging` at head `0b7e15c8e3ef803eaf444b7eb904dfa3cd88b456`. It removes the duplicate `/v1` segment from both Foxer Score API helper paths and adds two regression tests. Local tests (2/2), type-check, targeted lint, diff check and GitHub CI passed; merge state is clean. The PR remains open and unmerged pending further authorization.

**Remaining business-rule and financial limits:** FX-rate requests returned 502, but the rates are used for viewer-facing display conversion only; server-side pricing snapshots and payable records remain authoritative. No incorrect amount was observed. Guest assignment and response are allowed before payment; invitation delivery timing stays unchanged; ticket/admission/rewards activate after valid payment, with confirmed zero-cost bookings as the approved exception. Successful moderation decisions require audit events, now implemented in API #699 and merged into staging. Genuine Stripe payment/webhook/refund/transfer/payout/settlement and paid-attendance reward workflows remain BLOCKED. Partners portal remains deferred. Release sign-off remains NOT READY.

## 2026-12-12 remediation CI and remaining lifecycle limits checkpoint

- API PR #698 required GitHub CI passed (run [48875999711](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48875999711)); API PR #699 required GitHub CI passed (run [48876510455](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48876510455)). Preview checks passed. Both PRs remain open and unmerged as directed.
- Local suites cover guest assignment, invitation response, ticket visibility, zero-cost activation, unpaid/cancelled restrictions, unauthorized access, moderation approval/rejection and denied actor behavior. API check-in cases and browser check-in for authorized Event Owner/Mayor passed. Camera-based QR scanning was not verified; reward rules passed within the API suite, but real paid-attendance rewards remain BLOCKED on Stripe.
- No production credentials, payment simulation or financial transaction was used. #551 remains open by direction. Partners portal remains deferred. FoxPassport remains NOT READY for release sign-off.

## 2026-12-12 private-document hardening and auth rerun checkpoint

- API issue #679 is tracked by [PR #700](https://github.com/FORHU/fox-passport-republic-api/pull/700). Commit `5d49111438860960eda393424975ab1c8b0761f3` was pushed to its `staging` branch. GitHub confirmed the PR remains open and mergeable, and required CI passed (run [48905353430](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48905353430)). No merge or deployment occurred; no GitHub review decision is recorded.
- Local API validation: focused storage checks 14/14; full suite 332 files passed, 2 skipped; 4,370 tests passed, 18 skipped. `validate` passed (409 files), RBAC had zero banned-guard hits with 171 existing authenticated routes reported, lint passed with 0 errors/6 existing warnings, build and diff checks passed.
- Synthetic LocalStack upload and authorized document review succeeded; the 300-second signed GET and AuditLog metadata were verified. The bucket had no public ACL grant or policy. An unsigned GET returned 200 because LocalStack Community does not enforce IAM, so anonymous read denial and URL-expiry enforcement remain BLOCKED. Deployed bucket configuration and existing document exposure remain unverified; no shared/production storage was accessed.
- A local production web build passed four auth-shell/hydration browser tests at 1280px and 390px. The prior dev-server auth-control failure coincided with HMR WebSocket errors. Signed-in browser flows remain unverified because the E2E password is unavailable.
- Genuine Stripe payments, webhooks, refunds, transfers, payouts, settlement and paid-attendance rewards remain BLOCKED. Partners remains deferred. FoxPassport remains NOT READY for release sign-off.

## 2026-12-13 Multer fix merge and dev API outage

**Multer security fix:** GitHub confirms API PR #739 merged to staging as `41956abcc5f18bbb2276e52656e2879ef29dc27a`. Its post-merge staging CI passed (run [48998897614](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48998897614)); API issue #733 is closed.

**Dev API outage:** The public dev homepage returned 200, while GET `/api/health`, GET `/api/v1/health`, and OPTIONS `/api/auth/sign-in/social` returned 502 with `Server: Caddy`. The user-provided browser console shows repeated POSTs to the social sign-in endpoint receiving 502. No credentials or state-changing authentication requests were submitted. API issue [#741](https://github.com/FORHU/fox-passport-republic-api/issues/741) records the reproduction.

**Deployment context:** Staging-to-main API PR #740 is GitHub-confirmed merged at `90eed57d536af0e9946c2a33bf6a96ae376d6d73`; its Dev deployment run [49016927575](https://github.com/FORHU/fox-passport-republic-api/actions/runs/49016927575) reported success. The earlier health-check run [49004726804](https://github.com/FORHU/fox-passport-republic-api/actions/runs/49004726804) passed before this deployment. Workflow inspection found the deploy waits for SSM command success but does not probe the API after replacing the container. Caddy's inability to reach the API upstream is confirmed; the exact container/proxy failure is not. A missing `AWS_S3_PRIVATE_BUCKET` startup setting is only a hypothesis; runtime configuration/logs were not accessed.

**Additional current PR state:** API PR #700 merged to staging at `4fe3e524`; API PR #731 merged at `f88185fe`; API PR #714 is closed. Issues #679 and #733 are closed. Issues #711 and #712 remain open for reconciliation. Web PR #551 remains open by direction. The Partners audit stays deferred; Stripe-dependent flows remain blocked. No production deployment or shared-infrastructure change was performed in this checkpoint.
