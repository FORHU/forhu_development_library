---
title: Automated Wallet-vs-Ledger Invariant Audit Cron (ECO-11)
status: in progress
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Automated Wallet-vs-Ledger Invariant Audit Cron (ECO-11)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/wallet-ledger-audit-cron.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Created GitHub Issue `FORHU/mapanytime-api#203` and added to Project Board #32 in `In progress` (rmValdez, 2026-11-25).
  - Created task branch `feat/wallet-ledger-audit-cron` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-25).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-25-wallet-ledger-audit-cron/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-25).
- **Next steps:**
  - Implement `WalletLedgerAuditService` in `src/modules/audit/wallet-ledger-audit.service.ts`.
  - Wire audit runner into worker cron suite.
  - Implement unit test suite in `tests/unit/wallet-ledger-audit.test.ts`.
  - Validate with `npm run lint`, `npm run build`, `npm test`.
  - Commit, push branch to origin, and open PR targeting `staging` (`Closes #203`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/wallet-ledger-audit-cron`
- **Issues:**
  - `FORHU/mapanytime-api#203` (https://github.com/FORHU/mapanytime-api/issues/203), board status `In progress`
- **PR Mode:** `auto`
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-25

## Objective

Implement a scheduled reconciliation cron job in `mapanytime-api` that audits buyer `RewardWallet` balances against `RewardTransactions` and `AgentCommissionAccount` balances against `AgentCommissionTransactions`. Any detected discrepancies are logged into `AuditLogs` as `FINANCIAL_AUDIT_DISCREPANCY` with alert severity.

## Affected repositories

- `mapanytime-api`: Audit module, worker scheduler integration, unit tests.
