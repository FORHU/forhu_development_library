---
title: Automated Wallet-vs-Ledger Invariant Audit Cron (ECO-11)
status: done
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Automated Wallet-vs-Ledger Invariant Audit Cron (ECO-11)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/wallet-ledger-audit-cron.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Created GitHub Issue `FORHU/mapanytime-api#203` and added to Project Board #32 in `In progress` (rmValdez, 2026-11-25).
  - Created task branch `feat/wallet-ledger-audit-cron` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-25).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-25-wallet-ledger-audit-cron/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-25).
  - Implemented `WalletLedgerAuditService` in `src/modules/audit/wallet-ledger-audit.service.ts` auditing RewardWallets and AgentCommissionAccounts with discrepancy reporting to AuditLogs (rmValdez, 2026-11-25).
  - Wired audit job into worker cron suite `src/infrastructure/scheduler/index.ts` at `30 3 * * *` with Redis lock (rmValdez, 2026-11-25).
  - Added unit test coverage in `tests/unit/wallet-ledger-audit.test.ts` (6/6 tests passing, 100% green) (rmValdez, 2026-11-25).
  - Validated with `npm run lint` (0 errors), `npm run build` (`tsc` 0 errors), and test suites passing (rmValdez, 2026-11-25).
  - Committed changes (`6f88dc4`) and pushed to `origin/feat/wallet-ledger-audit-cron` (rmValdez, 2026-11-25).
  - Opened PR #204 to `staging` (`Closes #203`) (rmValdez, 2026-11-25).
- **Next steps:**
  - Await peer review and merge of PR #204 to `staging`.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/wallet-ledger-audit-cron`
- **Issues:**
  - `FORHU/mapanytime-api#203` (https://github.com/FORHU/mapanytime-api/issues/203)
- **Pull Requests:**
  - `FORHU/mapanytime-api#204` (https://github.com/FORHU/mapanytime-api/pull/204)
- **PR Mode:** `auto`
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-25

## Objective

Implement a scheduled reconciliation cron job in `mapanytime-api` that audits buyer `RewardWallet` balances against `RewardTransactions` and `AgentCommissionAccount` balances against `AgentCommissionTransactions`. Any detected discrepancies are logged into `AuditLogs` as `FINANCIAL_AUDIT_DISCREPANCY` with alert severity.

## Affected repositories

- `mapanytime-api`: Audit module, worker scheduler integration, unit tests.
