---
title: FoxPassport local QA, business-flow and security audit
status: in progress
updated: 2026-12-11
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FoxPassport local QA, business-flow and security audit

## Status and resume point

- **State:** in progress
- **Done so far:** Prepared and reverified isolated staging worktrees and disposable PostgreSQL/Redis/Mailpit services; migrations deployed (rmValdez, 2026-12-11). Ran full browser baseline, targeted role and API regressions, signup/email verification, Event Foxer application/withdrawal, Service draft CRUD and Venue/package draft create/read/ownership/delete probes, public package and direct Venue pending-booking/cancel journeys, package match-request submit/cancel, Place privacy, booking ticket ownership/visibility/status suites, invalid identity-upload rejection, SEC-001 repro, and reviewed role ADR alignment (rmValdez, 2026-12-11).
- **Next steps:** 1. Exercise admin role approval and resulting permission changes, published listing moderation, event creation, dynamic priority-window enforcement, Mayor/Foxer responses, quotations and further state transitions. 2. Continue QR check-in/stamp, admin audit trail, broader upload validation, database consistency and UX checks. 3. Extend the audit to the registered `fox-passport-republic-partners-app` repository (Investor and Provider portal); it is not covered by the current web/API results. Its existing clone is `active_workspace/fox-passport-republic-partners-app`, currently clean on `chore/next-16-tailwind-4` at `06f0945`, tracking the pushed branch with PR #11 open to staging. Audit it from a separate, clean staging worktree and follow its repository README/AGENTS instructions. 4. Attempt only genuine Stripe test-mode/webhook flows if configuration and sandbox access support them; otherwise record the exact blocker. 5. Update the audit report and readiness verdict from observed evidence.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (checkpoint commit `cf58fee` pushed; merge is deferred to the user). Web and API are preserved detached `origin/staging` audit worktrees at the hashes in the audit report. Tracked source is clean; web audit worktree has six untracked screenshot artifacts (`audit-desktop*.png`, `audit-laptop.png`, `audit-mobile*.png`, `audit-tablet.png`) that must be reviewed and either added as documented evidence or left as local artifacts. The registered partners-app clone is separate and has its own in-progress feature branch/PR; do not switch or modify it for this audit.
- **PR mode:** manual for code repositories; explicit user request to PR the library audit checkpoint.
- **Issues:** none created; SEC-001 issue draft is awaiting user approval.
- **Blockers and open questions:** Live Stripe webhook/Connect lifecycle is not configured or verified; broader commerce and ownership workflows remain open. Do not report mocked Stripe tests as external integration success.
- **Last verified:** 2026-12-11

## Objective

Complete a safe, evidence-based QA and security audit of FoxPassport staging without changing application source or contacting shared/production data or services. Keep verified results distinct from blocked and untested workflows.

## Affected repositories

- `fox-passport-republic-app`: pinned staging web client under audit.
- `fox-passport-republic-api`: pinned staging API and disposable database workflows under audit.
- `fox-passport-republic-partners-app`: registered Investor/Provider portal repository, identified as an additional audit target on 2026-12-11; not yet audited. Keep its existing feature branch/PR intact and use a separate staging worktree when continuing.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-11-foxpassport-qa-audit/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-11-foxpassport-qa-audit/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-11-foxpassport-qa-audit/diagrams.md)

## Requirements

- **In scope:** Isolated staging UI/API checks, selected business flows, security/ownership probes, test-mode financial behavior where genuinely available, regression evidence, and audit documentation.
- **Out of scope:** Source fixes, live/production data or external financial side effects, creating issues/PRs, or claiming untested integrations passed.

## Acceptance criteria

- Evidence and exact audited commits are recorded in the canonical audit report.
- Results are marked PASS, FAIL, BLOCKED, NOT TESTED, or PARTIAL according to actual evidence.
- SEC-001 has a reviewed issue draft; issue creation waits for user approval.
- No application source, shared database, or production integration is modified.
- Remaining coverage gaps and readiness limits remain explicit.

## Testing requirements

Use the isolated audit worktrees and disposable databases only. Run authorized regression suites and actual workflows with synthetic data. Verify relevant browser/API/database state where available; do not infer financial integration success from mocks.

## Dependencies and open questions

- Whether Stripe test account/webhook delivery can be safely configured in the isolated environment.
- Whether remaining role and commerce journeys can be completed with existing seeded fixtures without modifying source.

## Implementation notes

This is an audit task, not an implementation task. Current canonical results and the compact resume point are maintained in [the audit report](../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md). The original blocked-only report is retained separately as historical evidence.

## QA outcomes

- Web E2E: fresh run 37 passed, 1 skipped, 0 failed (38 total); initial run 36 passed, 1 timed out, 1 skipped (38 total), with the timeout passing on standalone retry.
- Focused API suites: 457 passed across 30 files; targeted subset only.
- Booking ticket ownership, visibility, and status API coverage: 47 passed across 3 HTTP suite files on the isolated test database.
- Guest-list, invitation, ticket-code and door-access API coverage: 87 passed across 5 suite files on the isolated test database; live QR check-in and stamp flows remain open.
- Registration/email OTP and scoped Place privacy ownership: passed in isolated local flows.
- Event Foxer application submission/withdrawal: passed (HTTP 201 / HTTP 200; final status withdrawn).
- Package booking: passed through pending creation and unpaid cancellation (HTTP 201 / HTTP 200, final status cancelled); no checkout/payment was attempted.
- Direct Venue booking: passed through pending creation and unpaid cancellation (HTTP 201 / HTTP 200, final status cancelled); no checkout/payment was attempted.
- Package match request: passed through submission and Citizen cancellation (HTTP 201, state awaiting_mayor; HTTP 200, final state cancelled); no approval or payment was attempted.
- Identity verification: authenticated status read passed; invalid synthetic text file rejected with HTTP 400 before storage; valid private-document submission and admin approval remain blocked by disabled object storage.
- SEC-001 pre-hydration credential query exposure: reproduced with dummy values on desktop and mobile.
- Full business-flow and release criteria: pending; audit verdict remains not ready for release sign-off.

## Known limitations

Live Stripe charge, webhook, refund, payout and settlement integration remains unverified. Event/package/venue booking lifecycle, ticket ownership/check-in/stamps, upload validation, broad IDOR coverage, audit trails, and complete accessibility/UX review remain incomplete.

## Permanent documentation updated

- [FoxPassport audit report](../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT.md)
- [Historical blocked audit](../../audits/FOX_PASSPORT_LOCAL_WEB_APPLICATION_AUDIT_BLOCKED_2026-12-11.md)
