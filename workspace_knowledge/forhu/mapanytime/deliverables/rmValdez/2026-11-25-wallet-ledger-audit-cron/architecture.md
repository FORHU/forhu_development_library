# Architecture Design: Automated Wallet-vs-Ledger Invariant Audit Cron (ECO-11)

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Target Repository:** `active_workspace/mapanytime-api` (`feat/wallet-ledger-audit-cron`)  
**Issue Reference:** [FORHU/mapanytime-api#203](https://github.com/FORHU/mapanytime-api/issues/203)  
**Parent Requirements:** `ECO-11` (Wallet-vs-Ledger Audit), `FIN-1`–`FIN-3`, `ADM-4` (Audit Logging)  

---

## 1. Context & Business Problem

In the MapAnytime economic ecosystem, financial and reward balances are stored as summarized state counters on account models:
1. **`RewardWallet` (`balance`, `lifetimeEarned`, `lifetimeSpent`)**: Stores buyer loyalty reward points earned from completed orders and spent on discount vouchers.
2. **`AgentCommissionAccount` (`availableBalance`, `pendingBalance`, `lifetimeEarned`, `lifetimePaid`)**: Stores recruiter agent commissions earned from merchant onboardings and order transactions.

While balance mutations are executed within database transactions alongside orders and payouts, concurrent operations, unexpected crashes, or edge-case rollback partials can theoretically introduce **ledger drift**—a discrepancy between the aggregated balance on the wallet model and the true sum of all append-only transaction ledger records (`RewardTransactions` and `AgentCommissionTransactions`).

`ECO-11` specifies an automated, scheduled reconciliation audit cron that inspects all wallets and commission accounts, validates ledger invariants, and logs discrepancies into `AuditLogs` for immediate administrative alerting without disrupting runtime transactions.

---

## 2. Technical Architecture & Invariant Rules

### 2.1 Invariant Rules

#### Rule 1: Buyer Reward Wallet Invariant
For every `RewardWallet`:
$$\text{Wallet.balance} \stackrel{?}{=} \sum_{t \in \text{RewardTransactions}} (\text{SignedAmount}(t))$$
Where `SignedAmount(t)`:
- `EARN`, `REFUND`, `ADJUSTMENT_ADD`: $+|\text{amount}|$
- `REDEEM`, `EXPIRE`, `ADJUSTMENT_SUB`: $-|\text{amount}|$

Furthermore:
$$\text{Wallet.lifetimeEarned} \stackrel{?}{=} \sum_{t \in \text{Credits}} \text{amount}$$
$$\text{Wallet.lifetimeSpent} \stackrel{?}{=} \sum_{t \in \text{Debits}} \text{amount}$$

#### Rule 2: Agent Commission Account Invariant
For every `AgentCommissionAccount`:
$$\text{Account.availableBalance} \stackrel{?}{=} \sum_{t \in \text{Transactions (Status: AVAILABLE)}} t.\text{amount} - \sum_{t \in \text{Payouts (Status: COMPLETED)}} t.\text{amount}$$
$$\text{Account.pendingBalance} \stackrel{?}{=} \sum_{t \in \text{Transactions (Status: PENDING)}} t.\text{amount}$$

### 2.2 System Components

```
+-------------------------------------------------------------+
|                     Worker Scheduler / Cron                  |
|               (Scheduled Hourly / Nightly Job)              |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                 WalletLedgerAuditService                    |
|   1. Acquires distributed Redis lock (withJobLock)          |
|   2. Fetches wallets & accounts in batches (chunked)        |
|   3. Calculates ledger sums via Prisma aggregations         |
|   4. Compares balances against ledger sums                  |
+-------------------------------------------------------------+
           |                                       |
           | [If Match]                            | [If Discrepancy]
           v                                       v
+------------------------+             +-------------------------------+
| Log info: clean audit  |             | 1. Persist to AuditLogs       |
| (summary stats)        |             |    (FINANCIAL_AUDIT_DISCREP)  |
+------------------------+             | 2. Emit alert logger error    |
                                       +-------------------------------+
```

### 2.3 Performance & Safety Guarantees
1. **Read-Only Non-Blocking Execution:** Audit calculations use Prisma read transactions or chunked queries with streaming limits to avoid database lock contention.
2. **Distributed Job Lock:** Uses Redis lock (`audit:wallet-ledger`) so multiple worker instances do not duplicate audit passes.
3. **Audit Trail Persistence:** Every anomaly is stored in `AuditLogs` with `entityType: "RewardWallet"` or `"AgentCommissionAccount"`, linking actor `SYSTEM_AUDIT_CRON` and payload metadata with exact delta.
