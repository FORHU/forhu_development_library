---
title: Revenue share withdrawal (api#630) — deliverables
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Revenue share withdrawal — deliverables

1. [x] Schema and migration (four nullable columns); applied to local and local test databases; `migrate diff` empty.
2. [x] `PATCH /v1/investments/:id/withdraw` with owner-only checks; RBAC allow-list entry.
3. [x] Payout split uses the booking's payment time against `shareEndsAt`.
4. [x] Notifications at withdrawal and at the end date (hourly job).
5. [x] API tests: `tests/investment-withdrawal.integration.test.ts` (lifecycle), `tests/payout.investor-split.spec.ts` (query).
6. [x] Web: Withdraw button with confirmation and end date on Creator dashboard → Partnerships; tests in `IncomingInvestmentList.test.tsx`.
7. [ ] PRs to `staging` (API, then web); owner review and merge.
8. [ ] After release: withdraw a test share on dev and check the investor's notification and the end date.
