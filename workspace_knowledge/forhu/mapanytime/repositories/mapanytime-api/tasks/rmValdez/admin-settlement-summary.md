---
title: Admin finance settlement summary data for oversight dashboard (MA-3)
status: done
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Admin finance settlement summary data for oversight dashboard (MA-3)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/admin-settlement-summary.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Assigned `FORHU/mapanytime-api#188` (`MA-3`) to `rmValdez` and set Project Board #32 status to `In progress` (rmValdez, 2026-11-10).
  - Created task branch `feat/admin-settlement-summary` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-10).
  - Implemented `SettlementService.getAdminSummary` for platform-wide sales, fees, and held/available balance rollups (rmValdez, 2026-11-10).
  - Implemented `SettlementService.getAdminSellerSummaries` for paginated seller balances with store names, next release dates, and search (rmValdez, 2026-11-10).
  - Added `GET /api/v1/settlements/admin/summary` and `GET /api/v1/settlements/admin/sellers` endpoints in `settlement.controller.ts` and `settlement.route.ts` behind `authenticate` and `requireAdmin` (rmValdez, 2026-11-10).
  - Added unit test suites covering `getAdminSummary` and `getAdminSellerSummaries` in `tests/unit/settlement.service.test.ts` (19/19 tests passing) (rmValdez, 2026-11-10).
  - Validated with `npm run format:check`, `npm run lint`, `npm run build` (`tsc`), and `npm run test:unit` (rmValdez, 2026-11-10).
  - Pushed to `origin feat/admin-settlement-summary` and opened [PR #195](https://github.com/FORHU/mapanytime-api/pull/195) targeting `staging` (`Closes #188`) (rmValdez, 2026-11-10).
- **Next steps:**
  - Await code review and merge for PR #195.
  - Proceed to frontend settlement overview dashboard in `mapanytime-market-web` (`MA-2`, issue `#109`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/admin-settlement-summary` (`7480824`, pushed; [PR #195](https://github.com/FORHU/mapanytime-api/pull/195) open to `staging`)
- **Issues:**
  - `FORHU/mapanytime-api#188` (https://github.com/FORHU/mapanytime-api/issues/188), board status `In progress`, linked to PR #195 (`Closes #188`)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-10

## Objective

Provide the administrative backend endpoints for settlement financial oversight (`MA-3`), enabling the web admin console (`MA-2`) to display overall platform settlement figures (total sales, platform fees, funds held in the 7-day return window, funds released for payout, and cash commission deductions) as well as per-seller settlement breakdowns.

## Affected repositories

- `mapanytime-api`: Settlement module service, controller, and routes.

## Requirements

- **In scope:**
  - `GET /api/v1/settlements/admin/summary`: Returns overall platform totals (total sales, platform fee deductions, pending hold amount, released payable amount, paid out amount, refunded amount, and cash commission debits).
  - `GET /api/v1/settlements/admin/sellers`: Paginated list of sellers with store name, total GMV, platform fees, pending held balance, available balance, paid out balance, and next maturity date.
  - Endpoints strictly protected with `authenticate` and `requireAdmin`.
- **Out of scope:**
  - Payout generation mutations (handled by `PayoutService`).

## Acceptance criteria

- Admin can retrieve platform-wide settlement totals and per-seller breakdowns.
- Calculations properly respect the 7-day hold window (`SETTLEMENT_HOLD_DAYS`).
- Unit and integration tests pass cleanly with zero lint or build errors.

## Testing requirements

- `npm run format:check`
- `npm run lint`
- `npm run build`
- `npm run test:unit`
