---
title: Multi-Gateway Payments and Settlements Architecture
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# Multi-Gateway Payments & Settlements Architecture

Technical specification for resilient checkout payment orchestration, multi-gateway dynamic failover, holding balance maturation, merchant payout sweeps, and agent recruiter commission splits (`PAY-1`–`PAY-6`, `FIN-1`–`FIN-3`).

---

## 1. Gateway Orchestration & Dynamic Failover

To guarantee high checkout success rates across Southeast Asia and global corridors, `mapanytime-api` coordinates three payment service providers (PSPs):

| Gateway | Primary Corridors | Payment Methods | Failover Priority |
| :--- | :--- | :--- | :--- |
| **Stripe** | International / US / EU | Credit/Debit Cards, Apple Pay, Google Pay | Priority 1 for Global Cards |
| **PayMongo** | Philippines (PH) | GCash, Maya, GrabPay, Local PH Cards | Priority 1 for PH E-wallets |
| **Xendit** | Indonesia, PH, Regional | Direct Debit, Virtual Accounts, Over-the-counter | Secondary Failover |

```mermaid
sequenceDiagram
  autonumber
  actor Buyer as Buyer App
  participant API as mapanytime-api
  participant Primary as PayMongo Gateway
  participant Secondary as Xendit Gateway
  participant DB as PostgreSQL

  Buyer->>API: POST /v1/checkout/intents (OrderId, Method: GCASH)
  API->>Primary: Create Payment Source / Intent
  alt Primary Success
    Primary-->>API: 200 OK (Checkout URL / QR Code)
    API->>DB: Record payment_intent (Status: PENDING, Gateway: PAYMONGO)
    API-->>Buyer: 200 OK (Redirect URL)
  else Primary Outage / 5xx Error
    API->>API: Detect Timeout or Circuit Breaker Open
    API->>Secondary: Fallback Create Payment Source (Xendit E-wallet)
    Secondary-->>API: 200 OK (Fallback Checkout URL)
    API->>DB: Record payment_intent (Status: PENDING, Gateway: XENDIT, Failover: true)
    API-->>Buyer: 200 OK (Fallback URL)
  end
```

---

## 2. Settlement Lifecycle & Held Balance Engine (`FIN-1`–`FIN-3`)

Merchant earnings transition through strict financial maturity gates to protect against chargebacks, cancellations, and disputes.

```mermaid
stateDiagram-v2
  [*] --> EscrowPending: Buyer Pays Order
  EscrowPending --> HeldBalance: Order Delivered (DeliveredAt)
  HeldBalance --> AvailableBalance: 7-Day Maturity Sweeper Passes
  AvailableBalance --> PayoutRequested: Merchant Requests Withdrawal
  PayoutRequested --> Settled: Bank Transfer / Disbursement Executed
  Settled --> [*]
  
  HeldBalance --> Disputed: Buyer Files Dispute / Refund
  Disputed --> AvailableBalance: Dispute Resolved (Merchant Favor)
  Disputed --> [*]: Refund Processed (Buyer Favor)
```

### The 7-Day Maturation Sweeper
- Background worker `cron: settlements:mature` runs every 60 minutes.
- Evaluates transactions where:
  $$\text{now}() \ge \text{delivered\_at} + 7 \text{ days} \quad \land \quad \text{status} = \text{'HELD'}$$
- Moves matured funds from `merchant_wallets.held_balance` to `merchant_wallets.available_balance` within an atomic database transaction.

---

## 3. Agent Recruiter Commission Splits

MapAnytime incentivizes merchant onboarding through an agent affiliate model:
- **Recruiter Association:** When an agent refers a merchant, the merchant record stores `referred_by_agent_id`.
- **Commission Split Rules:**
  - Standard Platform Commission: $5\%$ of Gross Merchandise Value (GMV).
  - Agent Recruiter Share: $20\%$ of Platform Commission ($1\%$ of net GMV).
  - Merchant Net Payout: $95\%$ of Gross Merchandise Value.
- **Ledger Entries:** Every settled order generates two ledger disbursement records:
  1. `MERCHANT_EARNINGS` crediting the merchant's wallet.
  2. `AGENT_COMMISSION` crediting the recruiter's wallet.

---

## 4. Web Settlement Oversight (`mapanytime-market-web`)

The merchant and administrator web portal provides real-time financial tracking:
- **Merchant Financial Tab:** Live breakdown of Available Balance, Pending 7-Day Held Funds, and Lifetime Payouts.
- **Withdrawal Requests:** Merchants initiate payouts directly to registered local bank accounts (PESONet / InstaPay) or international wire.
- **Admin Settlement Auditing:** Super Admins inspect escrow reserves, gateway transaction fees, failover ratios, and approve high-value payouts (> \$5,000 threshold).
