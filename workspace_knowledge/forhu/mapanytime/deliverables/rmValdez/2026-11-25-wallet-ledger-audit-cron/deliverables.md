# Deliverables: Automated Wallet-vs-Ledger Invariant Audit Cron (ECO-11)

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Target:** `active_workspace/mapanytime-api` (`feat/wallet-ledger-audit-cron`)  
**Issue:** [FORHU/mapanytime-api#203](https://github.com/FORHU/mapanytime-api/issues/203)  
**Status:** In Progress  

---

## 1. Deliverables Checklist

| ID | Component | Description | Status | Verification Detail |
| :--- | :--- | :--- | :--- | :--- |
| **D1** | **Audit Service Logic** | Create `src/modules/audit/wallet-ledger-audit.service.ts` calculating ledger aggregates for `RewardWallet` and `AgentCommissionAccount`. | **IN PROGRESS** | Unit tests assert exact match vs drift calculations. |
| **D2** | **Discrepancy Reporting & Audit Logging** | Record detected drifts to `AuditLogs` (`action: FINANCIAL_AUDIT_DISCREPANCY`) with detailed metadata. | **PENDING** | Verifies audit entry has `expectedBalance`, `actualBalance`, and `delta`. |
| **D3** | **Worker Scheduler Integration** | Wire audit job into worker cron execution runner with Redis locking. | **PENDING** | Validates distributed lock `audit:wallet-ledger` avoids duplicate ticks. |
| **D4** | **Unit & Integration Tests** | Add unit test suite in `tests/unit/wallet-ledger-audit.test.ts` covering matched ledgers, drift detection, and empty accounts. | **PENDING** | 100% test pass on Vitest/Jest runner. |
| **D5** | **CI Gate & Pull Request** | Run `npm run lint`, `npm run build`, `npm test`, commit, push, and open PR targeting `staging`. | **PENDING** | Zero linter warnings, TypeScript clean, all CI checks pass. |

---

## 2. Verification Criteria

- Audits all reward wallets and asserts `wallet.balance == sum(signed transactions)`.
- Audits all agent commission accounts and asserts `availableBalance` and `pendingBalance` match ledger entries.
- If balance equals sum: logs debug summary and registers 0 discrepancies.
- If discrepancy detected: writes structured audit record to database and emits error log with alert severity.
