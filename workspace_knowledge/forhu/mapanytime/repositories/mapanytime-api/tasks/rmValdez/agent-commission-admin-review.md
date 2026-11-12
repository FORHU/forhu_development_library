---
title: Agent commissions verify defaults and admin payout review (MA-4/MA-5)
status: done
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Agent commissions verify defaults and admin payout review (MA-4/MA-5)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/agent-commission-admin-review.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Assigned `FORHU/mapanytime-api#189` (`MA-5` / `MA-4`) to `rmValdez` and created task branch `feat/agent-commission-admin-review` from `origin/staging` (rmValdez, 2026-11-10).
  - Verified active configuration defaults for recruiter agents (`DEFAULT_COMMISSION_RATE = 0.0005` [0.05% GMV] and `DEFAULT_PAYOUT_MINIMUM = 500.0` [₱500]) (rmValdez, 2026-11-10).
  - Added `GET /api/v1/agent/admin/payouts` supporting status filtering (`PENDING`, `COMPLETED`, `FAILED`), search, pagination, and recruiter agent profile details (rmValdez, 2026-11-10).
  - Added `POST /api/v1/agent/admin/payouts/:id/reject` allowing administrators to reject payout requests with a reason, automatically refunding the withheld amount back to the agent's available balance (rmValdez, 2026-11-10).
  - Added `rejectPayoutSchema` validation in `agent-commission.schema.ts` (rmValdez, 2026-11-10).
  - Authored comprehensive unit tests in `tests/unit/agent-commission.service.test.ts` covering admin payout queries, status transitions, minimum thresholds, and balance refunds (16/16 tests passing) (rmValdez, 2026-11-10).
  - Formatted with Prettier, passed ESLint (`eslint "src/**/*.ts" "prisma/**/*.ts"`), and compiled with `tsc` (rmValdez, 2026-11-10).
  - Pushed commit `9392758` to `origin feat/agent-commission-admin-review` and opened [PR #196](https://github.com/FORHU/mapanytime-api/pull/196) targeting `staging` (`Closes #189`) (rmValdez, 2026-11-10).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/agent-commission-admin-review` (PR #196 open to `staging`)
- **Issues:**
  - `FORHU/mapanytime-api#189` (https://github.com/FORHU/mapanytime-api/issues/189), PR #196 open
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-10

## Objective

Verify the 0.05% GMV commission rate and ₱500 payout minimum in `mapanytime-api`, and provide administrative review and payout decisioning endpoints (`GET /api/v1/agent/admin/payouts`, `POST /api/v1/agent/admin/payouts/:id/approve`, `POST /api/v1/agent/admin/payouts/:id/reject`).

## Affected repositories

- `mapanytime-api`: `src/modules/agent/agent-commission.service.ts`, `src/modules/agent/agent-commission.controller.ts`, `src/modules/agent/agent.route.ts`, and unit tests in `tests/unit/`.

## Requirements

- **In scope:**
  - Verify default commission rate is 0.0005 (0.05% GMV) and default payout minimum is ₱500.
  - Reject payout requests below ₱500 with 400 Bad Request; accept payout requests >= ₱500.
  - Expose admin endpoint to list all agent payout requests with status filter, pagination, and agent user information.
  - Expose admin endpoint to approve payout (`COMPLETED`).
  - Expose admin endpoint to reject payout (`FAILED`), refunding deducted funds back to the agent's available balance.
- **Out of scope:**
  - Direct banking automated disbursement API integration (manual bank transfer reference recording is used).

## Acceptance criteria

- Payout requests < ₱500 rejected with clear error message.
- Payout requests >= ₱500 recorded with status `PENDING` and deducted from available balance.
- Admin can query all payouts across agents.
- Admin can approve or reject payouts with reference/reason.
- 100% test pass and green CI.
