---
title: FoxPassport local QA, business-flow and security audit
status: in progress
updated: 2026-12-13
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FoxPassport local QA, business-flow and security audit

## Status and resume point

- **Resume here (2026-12-13, targeted release-validation pass, owner chose Option A):** the final planned audit pass. Scope is strictly release-critical: test existing workflows against approved rules, fix only confirmed release blockers with the simplest change, put everything else in the post-release backlog. No new features, no redesign, no full audit restart, no repeating earlier passes.
  - **Environment (ready):** `active_workspace/_wt-e2e-api` at API `staging` `089cff18` and `_wt-e2e-web` at web `staging` `dbf4d1f0` (same files as `main`). Isolated database `foxpassport_e2e` (Docker `foxpassport-audit-postgres`, 127.0.0.1:55432). The old container was lost; on 2026-12-13 it was recreated (postgres:16-alpine), migrated to `20261212200000` and seeded with `prisma/seed.ts`, all seven audit accounts and the three package listings checked present. Supporting containers: `foxpassport-audit-redis` (46379), `foxpassport-audit-mailpit` (SMTP 11025, UI http://127.0.0.1:18025), `foxpassport-e2e-s3` (LocalStack, 59000). Start the API with `pnpm exec ts-node --files ./src/server.ts` in `_wt-e2e-api` (port 6012) and the web with `pnpm exec next dev -p 6011` in `_wt-e2e-web`. If a port is taken, an old server process survived: find it with `netstat -ano` and stop it by PID. Seed accounts use the `SEED_PASSWORD` constant in `prisma/seeder/*-scenario.seeder.ts` (never print it); earlier helper scripts are in the session scratchpad `e2e/` folder (pattern: `flow-venue.mjs`).
  - **Do not** run anything from `active_workspace/fox-passport-republic-api`: its `.env` now points at the shared dev database (`foxpassport_dev`).
  - **Seed listings for the package flow:** venue `seed-venue-the-loft-bgc` (`mayor@example.com`), service `seed-service-manila-event-photography` (`servicefoxer@example.com`), asset `seed-asset-stage-speakers-xl` (`gearfoxer@example.com`); Event Foxer `host@example.com`; Citizen `user@example.com`; `admin@example.com`, `secretary@example.com`. Package categories: corporate, birthday, wedding, social, other.
  - **Routes:** package `POST /api/v1/event-templates`, lines `POST /:id/venues {venueId}`, `/:id/services {serviceId}`, `/:id/assets {assetId, quantity}`, submit `POST /:id/submit`; supplier `GET /event-templates/matches/incoming`, `PATCH /matches/:matchId/respond {type, status: accepted|declined, reason, note}`, `POST /matches/:matchId/leave {type, reason, note}` (reasons: unavailable_on_date, price_too_low, not_my_kind_of_event, too_far, no_capacity, other); admin `GET /admin/event-templates/pending`, `PATCH /admin/event-templates/:id/approve`, `/:id/reject {reason}`; Citizen `POST /bookings/from-template {templateId, startAt, endAt}`.
  - **Tasks, in order (record PASS / FAIL / PARTIAL / BLOCKED with evidence):**
    1. Package lifecycle (browser and API, DB-checked): Citizen can't create a package; Event Foxer creates one and adds venue, service and gear; submits; admin approval refused while a supplier is pending; Gear Foxer declines (reason required); a different supplier can't answer someone else's request; Mayor and Service Foxer accept; declined line removed; admin approves; package shows in public browse; Citizen books it and the booking and its lines persist.
    2. Supplier withdrawal: a supplier leaves an approved package (after a booking exists); record what happens to the package and the booking (DEC-006 lifecycle is deferred, so just record behaviour); leaving another supplier's line is refused.
    3. Admin moderation: reject without a reason refused, with a reason recorded; Admin Secretary's approve/reject rights; venue/service/gear approval and the identity review decision; existing rules enforced (#718, #735).
    4. Smoke: account settings and profile edit (Citizen and a Foxer).
    5. Smoke: create and edit a Venue, a Service and a Gear listing, with moderation status not self-approvable.
    6. Targeted: Event Coordinator appointment permissions: only an appointed coordinator reaches that event's check-in; unappointed refused.
    7. Rate limiting in production mode: run the `_wt-e2e-api` API with `NODE_ENV=production` on port 6014 against `foxpassport_e2e` only (check the DB name first), with a throwaway auth secret; confirm sign-in and API limits return 429.
    8. Update `coverage-matrix.md` and `release-readiness.md` with real results; file issues only for confirmed defects; noncritical items to the backlog.
    9. Final short report: core workflows verified, remaining release blockers, deferred improvements, external dependencies, release recommendation. Then stop the audit.
  - **External, unchanged:** api#737 private bucket (GitHub variable still unset; the local `.env` value does not affect dev), api#738 Stripe Connect payouts, mobile#44 Facebook, mobile#518 Play, mobile#650 card payment. Web #551 held.
  - **Android release:** run 49031177452 (#651 to Play internal) finished with success on 2026-12-12; Play Console rollout is tracked in `play-internal-release`.
  - **Session 2026-12-13 (later, Claude Code):** Docker restarted and the audit containers rebuilt (see Environment). A read-only `prisma migrate status` from `_wt-e2e-api` (= `origin/staging` `089cff18`) against the shared `foxpassport_dev` database reported all 207 migrations applied; nothing was run against it. The open defect fixes moved to Codex ([codex-issue-fixes](codex-issue-fixes.md)); this pass keeps release validation only.
  - **Very next action:** start the API (`_wt-e2e-api`, port 6012) and web (`_wt-e2e-web`, port 6011), then run task 1 (package lifecycle).

- **Latest checkpoint (2026-12-13, Claude Code: released and dev restored):** Every in-scope code fix is merged, released to `main` and running on dev.
  - Owner-merged into `staging`: API #731, #732, #734, #735, #736, #703, #700 (after `staging` was merged into it: one conflict in `s3.controller.ts`, kept #700's route removal; full suite 4,453 passed), web #556. Released by API #740 and #743, web #535; Deploy Dev applied eight migrations.
  - Dev outage: after #740 the dev API returned 502, because #700 refuses to start in production mode without `AWS_S3_PRIVATE_BUCKET`. #742 lets the dev deploy start while the variable is unset (confidential uploads stay off); dev health 200 since `c2f9fa5c`. api#741 closed; api#737 (In progress) holds the bucket setup for Clyde.
  - Closed and moved to Dev-Done: #680, #710, #711, #712, #718, #719, web #554. Duplicates closed: #714, #722 (branches kept). Anonymous passport read on dev hides both Token balances.
  - Mobile release PR #651 (`staging` to `main`) is open; merging it uploads to Play internal.
  - **Next:** owner merges #651 once its checks pass; Clyde does api#737; then the remaining external checks (api#738, mobile#44, mobile#518, mobile#650). Web #551 stays held.

- **Earlier resume checkpoint (2026-12-13, dev API outage):** GitHub confirms API PR #739 merged into `staging` as `41956abcc5f18bbb2276e52656e2879ef29dc27a`; post-merge staging CI [48998897614](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48998897614) passed and issue #733 is closed. GitHub also records API staging-to-main PR #740 merged as `90eed57d536af0e9946c2a33bf6a96ae376d6d73`; Dev deployment [run 49016927575](https://github.com/FORHU/fox-passport-republic-api/actions/runs/49016927575) reported success. This checkpoint did not perform that merge or deployment. Read-only checks found the dev homepage returns 200, while `/api/health`, `/api/v1/health` and OPTIONS `/api/auth/sign-in/social` return 502 from Caddy; the user screenshot shows repeated social-sign-in POST 502s. No credentials or state-changing authentication request was submitted. The last API health check [49004726804](https://github.com/FORHU/fox-passport-republic-api/actions/runs/49004726804) passed before deployment. The deployment workflow waits for successful SSM completion but does not probe API readiness after replacing the container. **Confirmed:** Caddy cannot reach the dev API upstream. **Unconfirmed hypothesis:** app startup may fail if the required `AWS_S3_PRIVATE_BUCKET` is unavailable; its runtime value and container/proxy logs were not accessed. API issue [#741](https://github.com/FORHU/fox-passport-republic-api/issues/741) tracks the outage and health-check gap. GitHub currently shows API #700 and #731 merged into staging, #714 closed, and web #551 still open. Issues #711/#712 remain open and need reconciliation. First next action: have an authorized maintainer inspect dev container/proxy logs and confirm required config without exposing values, recover API health, and add a post-deploy readiness check. Keep the full audit NOT READY for release sign-off.

- **Claude Code checkpoint (2026-12-12, release stabilisation):** Ten owner-approved PRs are merged into `staging`: API #730, #728, #729, #715, #713, #717, #721, #726, #727 and mobile #649. The combined staging suite at `038c452e` is green (4,409 passed, 0 failed). Release-blocker PRs are open for review and not merged; all pass CI:
  - API #731 (#711);
  - #732 (#719);
  - #734 (#718);
  - #735 (#680);
  - #736 (#710, option B, owner-chosen);
  - web #556 (web#554).

  External checks are tracked as issues: api#737 (deployed bucket, Clyde), api#738 (Stripe Connect payouts), mobile#650 (in-app card payment), mobile#44 (Facebook), mobile#518 (Play release). **Owner decision (2026-12-13):** keep #731 for #711; the duplicate PR #714 is closed and its branch kept. **Next:** the owner reviews the blocker PRs; after merging, re-run the full suite on `staging`. Details: [release-readiness.md](../../audits/system-audit-2026-12-12/release-readiness.md).
- **Historical checkpoint (2026-12-12):** API issue [#733](https://github.com/FORHU/fox-passport-republic-api/issues/733) tracks the confirmed High-severity Multer parser DoS. Local fix is on `fix/multer-parser-dos`, based on staging `038c452e`: upgrade to Multer 2.5.0, require `fieldArrayIndexLimit: 0` through a typed wrapper on every parser, and reject the reproduced oversized multipart array index. Focused regression passed 2/2; full API suite passed (337 files passed, 1 skipped; 4,411 tests passed, 17 skipped). `validate`, RBAC validation, lint, typecheck, build, Prettier and `git diff --check` passed. The full suite used a nonfunctional local Stripe SDK sentinel only for module initialization; no payment or webhook success was simulated and no real Stripe credentials were used. `pnpm audit --prod` is blocked by the configured local proxy refusing `registry.npmjs.org`; no CI has run because the fix is not in a PR. The fix is not committed or pushed; project PR mode remains Manual.
- **E2E configuration recheck:** Web `.env` has a loopback `NEXT_PUBLIC_API_URL`, but `E2E_BASE_URL` and `E2E_PASSWORD` are absent. Playwright would otherwise default to shared `https://dev.foxpassport.com`, so signed-in tests were not run. Set `E2E_BASE_URL` to the local web server (expected `http://localhost:6011`) and the ignored `.env` to the local test-account password before resuming those tests. No credential value was read or recorded.
- **Historical PR #714 review (2026-12-12):** Read-only review of the privacy patch found no blocking issue; GitHub CI and Vercel checks pass. No GitHub review was submitted. PR remains open and unmerged; do not merge without approval.
- **Historical library branch state (2026-12-12):** Local `docs/rmValdez-foxpassport-workspace` remains at `83e0b5d`; fetched `origin/staging` is five commits ahead. No merge was made per user direction, and untracked `.pnpm-store/` remains preserved.

- **State:** in progress
- **Done so far:** Prepared and reverified isolated staging worktrees and disposable PostgreSQL/Redis/Mailpit services; migrations deployed. Ran browser and API route checks, registration/verification, role approval, listing moderation, package publication, booking-window and unpaid cancellation journeys, quotation and ownership checks, invitations/check-in, inventory contention, and documentation alignment. Library checkpoint commit `5b552f5` was pushed, and the Sync workspace knowledge workflow passed (run 48887589210), merging docs into Library staging `ccb9047`; local staging was fast-forwarded.
- **Done at this checkpoint:** Browser Admin Package approval returned 200 and SQL confirmed published/public state. A Citizen accepted a three-line Venue/Service/Gear quotation in Chromium (200); SQL confirmed accepted quote/history, all line kinds and no Event/Booking. It was cancelled unpaid. Reviewed investor share-consent/withdrawal rules, invitation lifecycle gates, moderation audit infrastructure, and FX-rate failure impact. Captured the Foxer Score duplicate-prefix 404 and opened a focused fix PR.
- **Merged remediation:** API #695 merged to `staging` at `4dec238747dc5916a479d236b473e3ca33819847`; web #548/#549 merged to `staging` at `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8`. GitHub confirmed all merge states, unchanged reviewed heads, mergeability and passing required CI before merge. Post-merge CI passed; API transaction regression passed 2/2 and focused web auth/moderation/session tests passed 23/23.
- **Historical remediation snapshot (2026-12-12):** Web PR #551 remains open and unmerged as directed. API PRs #698/#699 were authorized for merge and GitHub confirmed both merged into `staging`: #698 head `1176e3e7` at merge `3c45881a`, #699 head `af0618e5` at merge `25161fbe`. Post-merge CI passed for both (#698 run 48882113452; #699 run 48884154495). Issue #679 is tracked by API PR #700. This continuation adds fail-closed private-bucket selection, five-minute links, document-access audit events and synthetic LocalStack integration. Commit `5d49111438860960eda393424975ab1c8b0761f3` is pushed to the existing staging PR; GitHub confirms it is open, based on `staging`, mergeable, and CI passed (run 48905353430). No review decision is recorded. Full API suite passed (332 files, 4,370 tests, 18 skipped); validate, RBAC validation, lint, build and diff checks passed. A local production web build passed four auth-shell/hydration checks at 1280px and 390px; signed-in browser coverage remains blocked by the unavailable E2E password. Direct-object denial/expiry, deployed bucket configuration and existing document exposure remain unverified.
- **Latest audit:** Guest assignment and response may occur before payment, invitation delivery timing stays unchanged, and ticket/admission/rewards activate only after valid payment; confirmed zero-cost bookings activate without a payment transaction. Successful administrative moderation decisions require audit events. These answers supersede earlier historical questions. Chromium confirmed the Foxer Score `/api/v1/v1/foxer-score/me` 404; [web #550](https://github.com/FORHU/fox-passport-republic-app/issues/550) tracks it. LocalStack confirmed synthetic upload, authorized review, signed retrieval and a 300-second link parameter; its IAM-disabled response means anonymous direct-access denial is not verified.
- **Historical privacy checkpoint (2026-12-12):** On API staging baseline `25161fbe`, a synthetic route test reproduced anonymous and cross-account disclosure of Passport `coins`/`purchasedCoins`. The approved rule is owner plus `users:read` admins. API PR #714 (`fix/passport-balance-privacy`, commit `c0a41d91`) filters balances for other viewers; focused tests passed 22/22, typecheck, lint, format, architecture and RBAC checks passed. PR #714 is open and mergeable; required CI run 48942299051 and Vercel checks passed. Review remains pending; do not merge without approval. Existing issue #711 already tracks the finding; duplicate record #712 was created during this continuation, and PR #714 links both. The work associated with #711 was left untouched. Favorites are verified caller-scoped.
- **Historical next steps (2026-12-12):** Continue dependency advisory and CI/tooling exposure triage; the latest `pnpm audit --prod` rerun is blocked by the local proxy refusing `registry.npmjs.org`, and earlier API/web counts (85/116) remain the last complete scan, not a clean result. Verify direct-object denial and signature expiry on IAM-enforcing isolated S3 when available. PR #714 received a read-only review with no blocker found; GitHub checks pass, but the PR remains open and unmerged. Keep PR #700's conditional security gate; direct-object denial and expiry remain unverified. Signed-in browser workflows are blocked until local `E2E_BASE_URL` and `E2E_PASSWORD` are set; do not let Playwright default to shared dev. The Multer fix on `fix/multer-parser-dos` is locally verified and awaits manual PR submission. Do not deploy or access shared/production storage. Keep camera/QR, deployed exposure, broad object authorization, native mobile, accessibility and genuine Stripe workflows unverified or blocked as appropriate. Keep #551 open and Partners deferred.
- **Historical working-branch inventory (2026-12-12):** Library `docs/rmValdez-foxpassport-workspace`, latest mid-task checkpoint `bb20e4a` pushed; no Library PR opened because the audit remains in progress. Original audit worktrees remain at the original baseline commits. Post-merge verification worktrees are API `4dec238747dc5916a479d236b473e3ca33819847` and web `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8`. Remediation branches: API `fix/booking-transaction-integrity`, `fix/guest-ticket-activation` (#698), `feat/moderation-decision-audit` (#699), `fix/private-document-storage-security` (commit `5d491114` pushed to PR #700; CI passed, storage access/expiry blocked), and `fix/passport-balance-privacy` (commit `c0a41d91`, PR #714 open; required CI and Vercel pass, review pending); web `fix/admin-package-moderation`, `fix/login-diagnostics`, and `fix/foxer-score-api-prefix`.
- **Historical PR mode and authorization (2026-12-12):** Project PR mode remains Manual. User explicitly authorized merges of API #695/#698/#699 and web #548/#549 to `staging`; GitHub confirms these merges. User directed that web PR #551 remain open. API PR #700 is conditionally authorized to merge into `staging` after final review, required CI and applicable security acceptance checks. No change may target `main` or production.
- **Issues:** API #733 is closed after PR #739 merged to staging. API #741 is open for the confirmed dev API outage and is not on a project board. API #679 is closed after PR #700 merged to staging. API #711 and duplicate #712 remain open although PR #731 is merged; issue/board reconciliation is outstanding. Web #550 remains open, and PR #551 remains open by direction.
- **Blockers:** The dev API currently returns Caddy 502 after deployment; container exit reason and upstream configuration need authorized operator logs. Dedicated Stripe sandbox, signed webhook configuration and synthetic Connect recipients are unavailable; genuine commerce, settlement and payment-dependent reward flows remain blocked. LocalStack Community does not enforce IAM, so direct-object denial and signed URL expiry are unverified. A dedicated deployed bucket and authorized inventory of existing documents remain unavailable. `E2E_PASSWORD` is absent, so signed-in browser workflows remain blocked. The Partners portal audit is deferred.
- **Last verified:** 2026-12-13

## Objective

Continue safe, evidence-based QA using isolated staging worktrees and disposable infrastructure. Read-only checks of the public dev site/API are in scope when explicitly requested; do not use shared data, credentials, or state-changing operations. API #695/#698/#699/#700/#731/#739 and web #548/#549 are confirmed merged to staging; staging-to-main PR #740 and its Dev deployment are recorded above. Keep web PR #551 open. Do not perform new merges to main or production deployment. Keep verified results distinct from blocked and untested workflows.

## Affected repositories

- `fox-passport-republic-app`: pinned staging web client under audit.
- `fox-passport-republic-api`: pinned staging API and disposable database workflows under audit.
- `fox-passport-republic-partners-app`: Investor/Provider portal audit is deferred by product direction; preserve its existing feature branch/PR.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-11-foxpassport-qa-audit/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-11-foxpassport-qa-audit/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-11-foxpassport-qa-audit/diagrams.md)

## Requirements

- **In scope:** Isolated staging UI/API checks, selected business flows, security/ownership probes, test-mode financial behavior where genuinely available, regression evidence, and audit documentation.
- **Out of scope:** Unrelated source/architecture changes, live/production data or financial side effects, merging PR #551 or any PR without specific authorization, and claiming untested integrations passed. API #700 is specifically authorized for conditional merge to `staging` after its gates pass. API PR #700 completed its conditional staging merge. Focused remediation PRs and issues for confirmed defects are authorized in isolated worktrees.

## Acceptance criteria

- Evidence and exact audited commits are recorded in the canonical audit report.
- Results are marked PASS, FAIL, BLOCKED, NOT TESTED, or PARTIAL according to actual evidence.
- Confirmed audit findings have reproducible evidence and linked issues; focused fixes are in reviewable staging PRs.
- No shared database, production credential or production integration is used; remediation code remains on separate branches.
- Remaining coverage gaps and readiness limits remain explicit.

## Testing requirements

Use the isolated audit worktrees and disposable databases only. Run authorized regression suites and actual workflows with synthetic data. Verify relevant browser/API/database state where available; do not infer financial integration success from mocks.

## Dependencies and open questions

- Whether Stripe test account/webhook delivery can be safely configured in the isolated environment.
- Whether remaining role and commerce journeys can be completed with existing seeded fixtures without modifying source.

## Implementation notes

This remains an audit task; the narrowly authorized remediation changes are in separate repository worktrees and PRs. Current canonical results and the compact resume point are maintained in [the audit report](../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md). The original blocked-only report is retained separately as historical evidence.

## QA outcomes

- Authorization-scoped staging merges: API #695/#698/#699 and web #548/#549 are confirmed merged. Latest API staging SHA is `25161fbe375016488ad502ab7db9b9fa976311f0`; #698 and #699 post-merge CI passed. Original audited baselines, remediation heads, merged staging SHAs and post-merge verification SHAs are recorded separately in the canonical audit report.
- Post-merge verification: API booking transaction-integrity integration suite passed 2/2 against the isolated `foxpassport_audit_test` database; web focused moderation/auth/session tests passed 23/23. Latest GitHub staging CI passed for API `4dec2387` and web `3d36bc93`.
- Remaining safe post-merge checks: 3 API suites/29 tests passed for upload validation, session replacement and unpaid waiting-booking/cancellation release; 4 API ownership/authorization suites/37 tests passed for package access/redaction, event-request roles, public listing fields and deleted listing access. In this continuation, synthetic PDF upload, Admin review, signed retrieval and AuditLog were exercised using LocalStack; its authorization enforcement is disabled, so direct-object denial and expiry remain unverified.
- Door authorization: On the merged API SHA, selected negative/positive check-in cases passed 5/5: approved door-team check-in, duplicate rejection, unrelated scanner rejection, and unpaid/cancelled booking rejection. No payout-success tests were selected.
- Foxer Score path fix: web PR #551 targets staging at commit `0b7e15c8`; path regression tests passed 2/2, type-check and targeted lint passed; GitHub CI passed and PR is clean. It remains open and unmerged as directed. No business logic changed.
- FX rates: browser FX endpoint returned 502, but source review confirmed conversion is display-only and server snapshots determine quotes/payables; no evidence FX failure changed authoritative price. No FX-induced amount-integrity defect confirmed.
- Guest flow: assignment and account response may occur before payment; invitation delivery timing remains unchanged. Ticket codes are hidden until validly paid bookings reach confirmed/active/completed, or zero-cost bookings reach those states. Pending and cancelled bookings remain unactivated. Stripe-backed activation and paid-attendance rewards remain blocked.
- Moderation decision events are an approved requirement. Successful approve/reject transitions use the existing audit infrastructure; unauthorized operations must not add successful decision events. API issue #697 and its separate PR track the change.
- Web E2E: fresh run 37 passed, 1 skipped, 0 failed (38 total); initial run 36 passed, 1 timed out, 1 skipped (38 total), with the timeout passing on standalone retry.
- Focused API suites: 457 passed across 30 files; targeted subset only.
- Booking ticket ownership, visibility, and status API coverage: 47 passed across 3 HTTP suite files on the isolated test database.
- Guest-list, invitation, ticket-code and door-access API coverage: 87 passed across 5 suites on the isolated test database; post-merge selected check-in cases passed 5/5 and browser check-in passed for authorized Event Owner/Mayor. Camera-based QR scanning remains unverified. Stamp/reward rule suites ran in the full API suite; actual paid-attendance rewards remain blocked pending Stripe.
- Guest ticket activation remediation: API PR #698 passed 127 focused tests across 7 suites and full API tests (4,354 passed, 17 skipped; 326 files passed, 1 skipped), plus build, architecture validation, RBAC validation and lint (0 errors; 6 existing warnings). GitHub required CI passed (run [48875999711](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48875999711)); preview checks passed.
- Moderation decision audit remediation: API PR #699 passed its isolated approval/rejection and unauthorized-denial integration test (2 tests) and full API tests (4,353 passed, 17 skipped; 327 files passed, 1 skipped), plus build, architecture validation, RBAC validation and lint (0 errors; 6 existing warnings). GitHub preview checks/deployment and required build/test check [48876510455](https://github.com/FORHU/fox-passport-republic-api/actions/runs/48876510455) passed.
- Registration/email OTP and scoped Place privacy ownership: passed in isolated local flows.
- Event Foxer application submission/withdrawal: passed (HTTP 201 / HTTP 200; final status withdrawn).
- Package booking: passed through pending creation and unpaid cancellation (HTTP 201 / HTTP 200, final status cancelled); no checkout/payment was attempted.
- Direct Venue booking: passed through pending creation and unpaid cancellation (HTTP 201 / HTTP 200, final status cancelled); no checkout/payment was attempted.
- Package match request: passed through submission and Citizen cancellation (HTTP 201, state awaiting_mayor; HTTP 200, final state cancelled); no approval or payment was attempted.
- Identity verification: authenticated status read passed; invalid synthetic text file rejected with HTTP 400 before storage; valid private-document submission and admin approval remain blocked by disabled object storage.
- SEC-001 pre-hydration credential query exposure: reproduced with dummy values on desktop and mobile.
- Browser Admin Package approval: HTTP 200; SQL confirmed published/public state.
- Browser quotation: accepted Venue, Service and Gear lines (HTTP 200); SQL confirmed accepted state/history and no booking/event; then cancelled unpaid.
- Booking integrity fix regression: API full suite 326 files passed, 4,351 passed and 17 skipped; validate, RBAC validation, lint and build passed.
- Admin Package moderation web branch: 273 files, 1,980 tests passed; type-check/build/validate passed; lint 0 errors, 85 existing warnings.
- Auth diagnostics web branch: 271 files, 1,978 tests passed; type-check/build/validate passed; lint 0 errors, 85 existing warnings.
- Chromium observed a Foxer Score request at `/api/v1/v1/foxer-score/me` returning 404; issue #550 opened with route/source evidence.
- Investor share logic is covered by the passing API suite and ADR 0014; no real transfers/payouts. Daily login requires paid attendance, which was not simulated; attendance reward/stamp lifecycle remains unverified.
- Full business-flow and release criteria: pending; audit verdict remains not ready for release sign-off.

## Known limitations

Live Stripe charge, webhook, refund, transfer, payout and settlement integration remains unverified. Payment-dependent stamps/rewards and invitation delivery remain incomplete. Guest answer timing for an unissued invite needs an approved rule clarification. Explicit moderation decision audit events were not observed, but no approved requirement was found. Remaining ownership cases, upload edge cases, and full accessibility/UX review remain incomplete.

## Permanent documentation updated

- [FoxPassport audit report](../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md)
- [Historical blocked audit](../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT_BLOCKED_2026-12-11.md)

## Chronological checkpoint — 2026-12-12, authorized staging merges and Foxer Score fix

- Before merge, GitHub rechecked PR heads, staging base, mergeability and required CI. API #695 head `f5aa40683b45bb3ed6f6479b41d1789651649ac0`, web #548 head `6ad7f8b01c2b4d07385bc0b56736635bd07e9447`, and web #549 head `1de93ab75f7dc5bae4f6620be21f689ecb4c564f` were merged as authorized. GitHub confirmed API merge commit `4dec238747dc5916a479d236b473e3ca33819847` and web merge commit `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8`.
- Post-merge CI passed on both staging heads. Isolated API regression verified the original overlapping-booking transaction defect is fixed (2/2 tests passed); focused web moderation/auth/session regressions passed (23/23).
- FX investigation found no authoritative price change path from FX failure: viewer conversion is client display-only; quote totals are server snapshots; payment initialization reads stored payable records and confirms Stripe-reported values. The observed 502 is recorded as an isolated provider/environment failure, not a confirmed pricing defect.
- Foxer Score remediation removes duplicate `/v1` segments from both shared API helpers and adds two path tests. Commit `0b7e15c8e3ef803eaf444b7eb904dfa3cd88b456` is in [web PR #551](https://github.com/FORHU/fox-passport-republic-app/pull/551), targeting staging. Local tests, type-check and lint passed; GitHub CI passed and merge state is clean. PR #551 has not been merged.
- Historical guest-timing and moderation-rule questions are resolved by the user's 2026-12-12 decisions recorded above; earlier checkpoint text is retained as historical evidence.

## Chronological checkpoint — 2026-12-12, guest activation and moderation audit decisions

- Product decisions recorded: allow guest assignment and account response before payment; preserve invitation-delivery timing; activate tickets/admission/rewards only after valid payment, with confirmed zero-cost bookings explicitly allowed; require successful moderation decision audit events. PR #551 remains open by direction.
- Guest ticket change is in API staging PR #698 (`1176e3e7`, issue #696). Seven focused guest/invitation/status/cancellation/door suites passed 127/127. Full API suite: 326 files passed, 1 skipped; 4,354 tests passed, 17 skipped. Build, type-check, architecture validation, RBAC validation and lint passed; lint has 6 existing warnings and RBAC validation reports its existing unguarded-route inventory.
- Moderation decision audit change is in API staging PR #699 (`af0618e5`, issue #697). Integration verifies approve, reject, actor/status audit metadata, state persistence and unauthorized denial. Full API suite: 327 files passed, 1 skipped; 4,353 tests passed, 17 skipped. Build, type-check, architecture validation, RBAC validation and lint passed with the same existing warnings/inventory.
- Both issues are on the FoxPassport project board as `In progress`. Both API PRs target `staging`; required GitHub CI passed. No new PR has been merged. #551 remains open. Main/production were not changed.
- Verification used a uniquely named disposable Postgres and Redis container pair with no data volume and loopback-only ports; only an invalid Stripe placeholder was used. No financial transaction or production credential was used. Paid Stripe activation, webhooks, refunds, transfers, payouts, settlement and paid-attendance reward verification remain BLOCKED. Partners portal remains deferred.

## Chronological checkpoint — 2026-12-13, Multer merge and dev API outage

- API #739 merged to `staging` as `41956abcc5f18bbb2276e52656e2879ef29dc27a`; post-merge staging CI passed (run 48998897614), and API issue #733 is closed.
- API staging-to-main PR #740 is GitHub-confirmed merged as `90eed57d536af0e9946c2a33bf6a96ae376d6d73`. Dev deployment run 49016927575 reported success. This checkpoint did not perform that merge or deployment; no production deployment was verified.
- Read-only endpoint checks on `dev.foxpassport.com` returned 200 for the homepage and 502 from Caddy for `/api/health`, `/api/v1/health`, and OPTIONS `/api/auth/sign-in/social`. The browser screenshot showed repeated social-sign-in POST 502s. No credentials were submitted.
- The previous scheduled API health run passed before deployment. The deploy workflow waits for SSM success but does not probe the API after replacing the container. Caddy's inability to reach the dev API upstream is confirmed; the exact container or proxy failure is unknown. `AWS_S3_PRIVATE_BUCKET` startup configuration is a hypothesis only; no runtime setting or secret value was read.
- API issue #741 records reproduction, timing and the post-deploy health-check gap. API #700 and #731 are merged to staging; #714 is closed; web #551 remains open. Issues #711/#712 remain open and need status reconciliation.
- Active code worktrees were clean. No code or shared infrastructure was changed. `.pnpm-store/` remains untracked and preserved. Next: authorized operator checks dev container/proxy logs and configuration, recovers API health and adds a readiness probe; then resume remaining safe audit coverage. Stripe-dependent paths remain blocked and overall release status remains NOT READY.
