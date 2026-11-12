---
title: Admin audit log — coverage, query route and viewer (MA-10, MA-11)
status: active
updated: 2026-11-12
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Admin audit log — coverage, query route and viewer (MA-10, MA-11)

Saved in `workspace_knowledge/forhu/mapanytime/tasks/rmValdez/admin-audit-log.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Linked issues and moved both to `In progress` on Board #32; created branch `feat/admin-audit-log` from `origin/staging` in both repos; scaffolded the deliverables package (rmValdez, 2026-11-12).
  - Implemented API Phase 1: added `AuditService.record()` calls with before/after metadata across staff invitations, role creation/update, pricing configuration and component mutations, seller payout status changes, and agent payout approve/reject/refund (rmValdez, 2026-11-12).
  - Implemented API Phase 2: extended `AuditService.list()` with filtering by actor, action, entity, date range, pagination, and user profile enrichment; added authenticated admin route `GET /v1/admin/audit-logs` guarded by `requireAdmin` (rmValdez, 2026-11-12).
  - Implemented Web Phase 3: created `src/features/adminAudit/` with contracts, API client, `useAdminAuditLogs` hook, `AuditLogFilters`, and `AuditLogsTable` with expandable metadata JSON drawer; wired `/admin/audit-logs` page and added sidebar navigation link under Governance & RBAC (rmValdez, 2026-11-12).
  - Executed automated QA suites:
    - `mapanytime-api`: `npm run format:check` (pass), `npm run lint` (pass), `npm run build` (pass), unit tests 100% passing (audit, invites, payouts, pricing) (rmValdez, 2026-11-12).
    - `mapanytime-market-web`: `pnpm validate` (pass, 0 FAOS violations), `pnpm lint` (pass), `pnpm type-check` (pass), `pnpm test` (51 test files / 407 tests passing), `pnpm build` (52 static routes generated cleanly) (rmValdez, 2026-11-12).
  - Committed and pushed task branches, and opened pull requests targeting `staging` (rmValdez, 2026-11-12):
    - `mapanytime-api`: [PR #197](https://github.com/FORHU/mapanytime-api/pull/197) (`Closes #190`) — CI: **pass** (`Lint, Build & Test`)
    - `mapanytime-market-web`: [PR #114](https://github.com/FORHU/mapanytime-market-web/pull/114) (`Closes #111`) — CI: **pass** (`Build and Validate`, `Playwright E2E`)
- **Next steps:**
  1. Await senior lead review and manual merge of [api PR #197](https://github.com/FORHU/mapanytime-api/pull/197) and [web PR #114](https://github.com/FORHU/mapanytime-market-web/pull/114) into `staging`.
  2. Mobile physical phone verification on Realme `RMX3231` (`MA-6`–`MA-9`, `app #71`).
  3. Production AWS event-bus & SSM pre-deployment verification (`MA-12`–`MA-15`).
- **Working branches:** library: `docs/rmValdez-mapanytime-workspace` (merged to `staging`); `mapanytime-api`: `feat/admin-audit-log` ([PR #197](https://github.com/FORHU/mapanytime-api/pull/197), clean); `mapanytime-market-web`: `feat/admin-audit-log` ([PR #114](https://github.com/FORHU/mapanytime-market-web/pull/114), clean)
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:**
  - `mapanytime-api#190` (https://github.com/FORHU/mapanytime-api/issues/190): `In progress` (PR #197 open, CI pass)
  - `mapanytime-market-web#111` (https://github.com/FORHU/mapanytime-market-web/issues/111): `In progress` (PR #114 open, CI pass)
- **Blockers and open questions:** none
- **Last verified:** 2026-11-12

## Objective

Record sensitive admin actions (staff invitations, account/role management, fee changes, payout approvals and refunds) with actor, action, target, timestamp and before/after values, and let admins search them by staff member, action type and date range.

## Affected repositories

- `mapanytime-api`: audit coverage in existing services + one admin query route.
- `mapanytime-market-web`: `/admin/audit-logs` viewer.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-12-platform-audit-logging/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-12-platform-audit-logging/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-12-platform-audit-logging/diagrams.md)

## Requirements

- **In scope:** issue #190 and #111 bullet points; reuse existing `AuditLogs` table and `AuditService`.
- **Out of scope:** new tables, export, retention, IP/user-agent display, editing or deleting logs.

## Acceptance criteria

See [`deliverables.md` §3](../../deliverables/rmValdez/2026-11-12-platform-audit-logging/deliverables.md).

## Testing requirements

- `mapanytime-api`: `npm run format:check`, `npm run lint`, `npm run build`, `npm run test:unit`
- `mapanytime-market-web`: `pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`, `pnpm build`

## Dependencies and open questions

- MA-11 depends on the MA-10 route contract.

## Implementation notes

- `storeApproval.service.ts` already calls `AuditService.getLogs()` for the store review timeline; keep it working.

## QA outcomes

- `mapanytime-api`:
  - `npm run format:check`: Passed (clean formatting)
  - `npm run lint`: Passed (0 errors, 0 warnings)
  - `npm run build`: Passed (`tsc` compiled successfully)
  - `npm test tests/unit/audit.service.test.ts`: Passed (8/8 tests passing)
  - `npm test tests/unit/admin-invite.service.test.ts tests/unit/agent-commission.service.test.ts`: Passed (31/31 tests passing)
  - `npm test tests/unit/pricing.service.admin.test.ts`: Passed (11/11 tests passing)
- `mapanytime-market-web`:
  - `pnpm validate`: Passed (Architectural boundaries cleanly intact, 0 violations)
  - `pnpm lint`: Passed (0 errors, 0 warnings)
  - `pnpm type-check`: Passed (`tsc --noEmit` clean)
  - `pnpm test`: Passed (51 test suites, 407 tests passing)
  - `pnpm build`: Passed (52 static routes generated, `/admin/audit-logs` compiled at 5.09 kB)

## Known limitations

Pending.

## Permanent documentation updated

- [`architecture.md`](../../architecture.md) (deliverables index)

