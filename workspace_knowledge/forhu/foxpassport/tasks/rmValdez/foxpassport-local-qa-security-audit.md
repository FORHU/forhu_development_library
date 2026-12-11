---
title: FoxPassport local QA, business-flow and security audit
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FoxPassport local QA, business-flow and security audit

## Status and resume point

- **State:** in progress
- **Done so far:** Prepared and reverified isolated staging worktrees and disposable PostgreSQL/Redis/Mailpit services; migrations deployed. Ran browser and API route checks, registration/verification, role approval, listing moderation, package publication, booking-window and unpaid cancellation journeys, quotation and ownership checks, invitations/check-in, inventory contention, and documentation alignment.
- **Done at this checkpoint:** Browser Admin Package approval returned 200 and SQL confirmed published/public state. A Citizen accepted a three-line Venue/Service/Gear quotation in Chromium (200); SQL confirmed accepted quote/history, all line kinds and no Event/Booking. It was cancelled unpaid. Reviewed investor share-consent/withdrawal rules, invitation timing, and moderation audit records. Captured a confirmed Foxer Score duplicate-prefix 404.
- **Latest remediation:** DATA-001 API fix committed as `f5aa4068`, [PR #695](https://github.com/FORHU/fox-passport-republic-api/pull/695). QA-002 web fix committed as `6ad7f8b0`, [PR #548](https://github.com/FORHU/fox-passport-republic-app/pull/548). AUTH-LOG web fix committed as `1de93ab7`, [PR #549](https://github.com/FORHU/fox-passport-republic-app/pull/549). All target `staging`, are based on fetched current staging heads, and required CI passed on 2026-12-12. They remain unmerged for review.
- **Latest audit:** Read-only SQL found no explicit audit decision row for Package approval (only `package.item.add`); no approved audit-event rule was found, so this remains a coverage gap. A matching guest account answered by attendee ID with `invitedAt` null on a pending booking; whether in-app responses are payment-gated needs an approved rule interpretation. Chromium confirmed the Foxer Score `/api/v1/v1/foxer-score/me` 404; [web #550](https://github.com/FORHU/fox-passport-republic-app/issues/550) tracks it.
- **Next steps:** Track review feedback on PRs #695/#548/#549; continue the remaining safe cross-account, invitation and audit coverage. Keep genuine payment, paid-attendance rewards, transfer, refund, payout and settlement BLOCKED until isolated Stripe test/Connect credentials and webhooks are configured. Keep the Partners portal audit deferred.
- **Working branches:** Library `docs/rmValdez-foxpassport-workspace`. Audit web/API worktrees remain at the reported staging hashes. Remediation branches: API `fix/booking-transaction-integrity`; web `fix/admin-package-moderation`; web `fix/login-diagnostics`.
- **PR mode:** Manual. [Web PR #545](https://github.com/FORHU/fox-passport-republic-app/pull/545) merged into staging at `ff6f65bc`.
- **Issues:** [Web #544](https://github.com/FORHU/fox-passport-republic-app/issues/544) is closed after PR #545 merged to staging. [Web #546](https://github.com/FORHU/fox-passport-republic-app/issues/546), [web #547](https://github.com/FORHU/fox-passport-republic-app/issues/547), and [API #694](https://github.com/FORHU/fox-passport-republic-api/issues/694) remain open pending their remediation PRs. [Web #550](https://github.com/FORHU/fox-passport-republic-app/issues/550) tracks the newly confirmed Foxer Score route defect.
- **Blockers:** Stripe remains a placeholder with no webhook signing secrets or Connect test recipients; genuine commerce/settlement and paid-attendance reward flows remain blocked. The three remediation PRs await human review/merge. The Partners portal audit is deferred.
- **Last verified:** 2026-12-12

## Objective

Complete a safe, evidence-based QA and security audit of FoxPassport staging without contacting shared/production data or services. The user additionally authorized focused remediation branches for DATA-001, QA-002 and AUTH-LOG; keep those separate from the pinned audit worktrees and do not merge them. Keep verified results distinct from blocked and untested workflows.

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
- **Out of scope:** Unrelated source/architecture changes, live/production data or financial side effects, merging remediation PRs, and claiming untested integrations passed. Focused remediation PRs and issues for confirmed defects are authorized in isolated worktrees.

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
