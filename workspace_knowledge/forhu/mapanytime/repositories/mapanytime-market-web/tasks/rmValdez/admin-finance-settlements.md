---
title: Admin finance seller balances and settlement overview (MA-2)
status: done
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Admin finance seller balances and settlement overview (MA-2)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-web/tasks/rmValdez/admin-finance-settlements.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Assigned `FORHU/mapanytime-market-web#109` (`MA-2`) to `rmValdez` and set Project Board #32 status to `In progress` (rmValdez, 2026-11-10).
  - Created task branch `feat/admin-finance-settlements` in `active_workspace/mapanytime-market-web` (rmValdez, 2026-11-10).
  - Backend endpoints (`/api/v1/settlements/admin/summary` and `/api/v1/settlements/admin/sellers`) delivered in `mapanytime-api` PR #195 (`MA-3`) (rmValdez, 2026-11-10).
  - Defined Zod validation schemas and contract types in `src/features/adminFinance/contracts/adminSettlement.contract.ts` (rmValdez, 2026-11-10).
  - Built typed API client methods in `src/features/adminFinance/api/adminSettlement.client.ts` (rmValdez, 2026-11-10).
  - Built `SettlementMetricsCards.tsx` displaying Gross GMV, Platform Commissions, Held Balances (7-day window), Available Payable Balances, and Cash Commission Debits (rmValdez, 2026-11-10).
  - Built `SellerSettlementsTable.tsx` featuring per-seller sales, commissions, return buffer holds, available sweep funds, 7-day maturity countdowns, search, and pagination (rmValdez, 2026-11-10).
  - Added encapsulated data hooks `useAdminSettlementSummary` and `useAdminSellerSummaries` in `src/features/adminFinance/hooks/useAdminSettlement.ts` (rmValdez, 2026-11-10).
  - Built admin route in `src/app/admin/finance/page.tsx` integrating live settlement summary cards and seller settlements table (rmValdez, 2026-11-10).
  - Added "Financial Oversight" navigation link to `AdminSidebar.tsx` (rmValdez, 2026-11-10).
  - Authored comprehensive test suites: `adminSettlement.client.test.ts` (3 tests), `SettlementMetricsCards.test.tsx` (2 tests), and `SellerSettlementsTable.test.tsx` (3 tests) (rmValdez, 2026-11-10).
  - Validated FAOS architectural boundaries (`tools/validate-architecture.mjs`), TypeScript (`tsc --noEmit`), ESLint (`eslint .`), and full test suite (45 test files, 394 unit tests passing) (rmValdez, 2026-11-10).
  - Pushed commit `5e95bd2` to `origin feat/admin-finance-settlements` and opened PR #112 targeting `staging` (`Closes #109`) (rmValdez, 2026-11-10).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-market-web`: `feat/admin-finance-settlements` (PR #112 open to `staging`)
- **Issues:**
  - `FORHU/mapanytime-market-web#109` (https://github.com/FORHU/mapanytime-market-web/issues/109), PR #112 open
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-10

## Objective

Provide the administrative financial oversight interface (`MA-2`): allowing administrators to monitor platform-wide settlement figures and inspect per-seller balances, platform fee deductions, funds held during the 7-day return period, and maturity dates for payouts.

## Affected repositories

- `mapanytime-market-web`: Feature module `src/features/adminFinance/`, admin route `src/app/admin/finance/`, and `AdminSidebar.tsx`.

## Requirements

- **In scope:**
  - Admin settlement summary cards (Total Sales, Total Commissions, Pending Holds, Available Payable, Paid Out, Cash Commission Owed).
  - Seller settlement table with search (by store name, organization name, or merchant email) and pagination.
  - 7-day maturity countdown indicator per seller.
  - Protected behind `AdminLayout` (requires admin credentials).
- **Out of scope:**
  - Payout disbursement execution mutations (handled separately in payout run workflows).

## Acceptance criteria

- Admin can view aggregate platform metrics and filter by date range.
- Admin can search and inspect individual seller balances and next maturity dates.
- All architecture, lint, type-check, unit test, and build checks pass cleanly.

## Testing requirements

- `pnpm validate`
- `pnpm type-check`
- `pnpm lint`
- `pnpm test`
- `pnpm build`
