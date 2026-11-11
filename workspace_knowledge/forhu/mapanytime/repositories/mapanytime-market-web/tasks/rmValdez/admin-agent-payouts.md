---
title: FE Admin finance recruiter agent commission payouts review (MA-5/MA-4)
status: done
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FE Admin finance recruiter agent commission payouts review (MA-5/MA-4)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-web/tasks/rmValdez/admin-agent-payouts.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Assigned `FORHU/mapanytime-market-web#110` (`MA-4` / `MA-5`) to `rmValdez` and created task branch `feat/admin-agent-payouts` (rmValdez, 2026-11-10).
  - Delivered backend endpoints (`GET /api/v1/agent/admin/payouts`, `POST /api/v1/agent/admin/payouts/:id/approve`, `POST /api/v1/agent/admin/payouts/:id/reject`, `GET /api/v1/agent/commission/config`) in `mapanytime-api` PR #196 with 100% green CI (rmValdez, 2026-11-10).
  - Defined Zod schemas and TypeScript contracts in `src/features/adminAgentPayouts/contracts/agentPayout.contract.ts` (rmValdez, 2026-11-10).
  - Built typed API client methods in `src/features/adminAgentPayouts/api/agentPayout.client.ts` (rmValdez, 2026-11-10).
  - Built encapsulated React Query data hooks (`useAdminAgentPayouts`, `useAgentCommissionConfig`, `useApproveAgentPayout`, `useRejectAgentPayout`) in `src/features/adminAgentPayouts/hooks/useAdminAgentPayouts.ts` adhering to FAOS boundaries (rmValdez, 2026-11-10).
  - Built `AgentCommissionConfigBanner.tsx` displaying the active 0.05% GMV commission rate, 7-day holding window, and ₱500.00 minimum payout threshold (rmValdez, 2026-11-10).
  - Built `AgentPayoutsTable.tsx` supporting status filter tabs (`All Requests`, `Pending Review`, `Completed`, `Rejected / Failed`), search, pagination, approval modal with reference note, and rejection modal with reason capture (rmValdez, 2026-11-10).
  - Integrated Recruiter Agent Payouts tab into `/admin/finance` page with clean switcher between Seller Settlements and Agent Payouts (rmValdez, 2026-11-10).
  - Authored comprehensive test suites: `agentPayout.client.test.ts` (4 tests), `AgentCommissionConfigBanner.test.tsx` (1 test), and `AgentPayoutsTable.test.tsx` (3 tests) (rmValdez, 2026-11-10).
  - Validated FAOS boundaries (`tools/validate-architecture.mjs`), TypeScript (`tsc --noEmit`), ESLint (`eslint .`), and full test suite (rmValdez, 2026-11-10).
  - Pushed commit `69c8cdf` to `origin feat/admin-agent-payouts` and opened [PR #113](https://github.com/FORHU/mapanytime-market-web/pull/113) targeting `staging` (`Closes #110`) (rmValdez, 2026-11-10).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-market-web`: `feat/admin-agent-payouts` (PR #113 open to `staging`)
- **Issues:**
  - `FORHU/mapanytime-market-web#110` (https://github.com/FORHU/mapanytime-market-web/issues/110), PR #113 open
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-10

## Objective

Provide the administrative interface for reviewing, approving, and rejecting recruiter agent referral commission payout requests (`MA-5`), displaying the 0.05% GMV commission rate and ₱500 minimum threshold.

## Affected repositories

- `mapanytime-market-web`: `src/features/adminAgentPayouts/`, `src/app/admin/finance/page.tsx`.

## Requirements

- **In scope:**
  - List agent payout requests with status filter (`ALL`, `PENDING`, `COMPLETED`, `FAILED`), search, and pagination.
  - Display configured commission rate (0.05%) and ₱500 minimum payout threshold.
  - Admin approval dialog to enter payment/bank reference.
  - Admin rejection dialog to enter reason (triggers balance refund on backend).
  - Protected under admin permissions.
- **Out of scope:**
  - Direct banking gateway integrations.

## Acceptance criteria

- Admin can review all payout requests across recruiter agents.
- Admin can approve pending payouts with a reference.
- Admin can reject pending payouts with a reason.
- Statuses and agent details (email, name, amount, method) are clearly rendered.
- Full quality suite passes.
