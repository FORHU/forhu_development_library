# Visual Diagrams & Plain-Language Guide: Wallet-vs-Ledger Audit Cron

**Feature:** Automated Wallet-vs-Ledger Invariant Audit Cron (`ECO-11`)  
**Developer:** `rmValdez`  
**Issue:** [FORHU/mapanytime-api#203](https://github.com/FORHU/mapanytime-api/issues/203)  

---

## 1. Plain-Language Explanation (For Non-Technical Stakeholders)

### What is this feature?
Think of a bank account: you have a **current balance display** on your mobile app, and you also have an **itemized statement of every deposit and withdrawal**. In a perfect system, the current balance display must always exactly equal the sum of every line on your statement.

If a bug, unexpected network drop, or server glitch causes the balance display to differ by even 1 cent from the sum of transactions, that is called **ledger drift**.

This feature is an automated **Digital Auditor**. Every night, it wakes up, tallies every transaction in the database for buyer points and agent commissions, and checks whether the wallet balance matches the math. If anything is off, it alerts platform administrators immediately with an audit log record showing the exact difference.

---

## 2. Architectural Diagrams

### 2.1 Audit Reconciliation Flow

```mermaid
sequenceDiagram
    autonumber
    participant Scheduler as Worker Scheduler
    participant Redis as Redis Lock
    participant Service as WalletLedgerAuditService
    participant DB as PostgreSQL (Prisma)
    participant Audit as AuditLogs Table

    Scheduler->>Redis: Acquire lock "audit:wallet-ledger"
    alt Lock Acquired
        Scheduler->>Service: executeAudit()
        Service->>DB: Query RewardWallets + sum(RewardTransactions)
        Service->>DB: Query AgentCommissionAccounts + sum(CommissionTransactions)
        
        alt All Balances Match Ledger Sum
            Service-->>Scheduler: Return status: { clean: true, auditedCount, discrepancies: 0 }
        else Discrepancies Found
            Service->>Audit: Create AuditLog entry (FINANCIAL_AUDIT_DISCREPANCY)
            Service-->>Scheduler: Return status: { clean: false, discrepancies: [details] }
        end
        Scheduler->>Redis: Release lock
    else Lock Held by Another Worker
        Scheduler-->>Scheduler: Skip tick gracefully
    end
```

### 2.2 Invariant Verification Flowchart

```mermaid
flowchart TD
    A["Start Audit Run"] --> B["Fetch Next Batch of Wallets / Accounts"]
    B --> C["Aggregate Signed Transaction Sum"]
    C --> D{"Wallet Balance == Transaction Sum?"}
    
    D -- "Yes (Matches)" --> E["Log Verified Invariant"]
    D -- "No (Drift Detected)" --> F["Format Discrepancy Payload"]
    F --> G["Write AuditLog Record: FINANCIAL_AUDIT_DISCREPANCY"]
    G --> H["Emit ERROR Metric & Logger Alert"]
    
    E --> I{"More Batches Remaining?"}
    H --> I
    I -- "Yes" --> B
    I -- "No" --> J["Complete Audit Summary"]
```
