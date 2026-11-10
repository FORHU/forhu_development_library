---
title: MapAnytime Product Decisions
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime — Product Decisions

## Purpose

This document records the foundational **Product Decisions** governing **MapAnytime**, detailing the business context, alternatives considered, chosen rationale, architectural consequences, and lifecycle state of each decision.

---

## 1. Decision Register

| Decision ID | Decision Title | Lifecycle State | Decision Date | Primary Domain |
| :--- | :--- | :--- | :--- | :--- |
| **DEC-01** | Hyperlocal In-Store Pickup Only (Withdrawal of Delivery Fulfillment) | **Released** / Enforced | 2026-08-20 (`F36`, `F59`) | Fulfillment (`ORD-1`, `ORD-5`) |
| **DEC-02** | Zero Platform VAT Collection (Merchant BIR Tax Autonomy) | **Released** / Enforced | 2026-08-20 (`FLAGS.md`, `VAT-1`–`VAT-5`) | Taxation & Finance (`VAT`, `FEE`) |
| **DEC-03** | Single Authoritative Server-Side Pricing Engine (`PricingEngineService`) | **Released** / Enforced | 2026-08-20 (`FEE-8`, `P0-2`) | Pricing Engine (`FEE-1`–`FEE-8`) |
| **DEC-04** | Grossed-Up Payment Gateway Pass-Through Fee Model | **Released** / Enforced | 2026-08-20 (`FEE-4`, `F32`) | Payments & Pricing |
| **DEC-05** | 15-Minute Inventory Reservation TTL with 1-Minute Auto-Release Cron | **Released** / Enforced | 2026-08-20 (`CART-3`, `INV-3`) | Inventory & Cart |
| **DEC-06** | Multi-Gateway Dynamic Failover & Hourly Reconciliation Sweeper | **Released** / Enforced | 2026-10-27 (`#165`–`#167`, `#177`) | Payments (`PAY-1`–`PAY-7`) |
| **DEC-07** | 7-Day Settlement & Agent Commission Holding Period | **Released** / Enforced | 2026-10-27 (`LED-3`, `AGT-3`) | Financial Ledgers & Payouts |
| **DEC-08** | Tri-Domain Append-Only Economic Ledgers with Proportional Negative Reversals | **Released** / Enforced | 2026-10-27 (`ECO-1`–`ECO-10`) | Economic System (`ECO`) |
| **DEC-09** | Verified-Buyer-Only Reviews for Completed Orders | **Released** / Enforced | 2026-11-09 (`CAT-6`, `STO-6`, [app #84](https://github.com/FORHU/mapanytime-market-app/issues/84)) | Trust & Catalog |
| **DEC-10** | Deactivation of Uncontracted QRPH & GrabPay Fallback Rates | **Released** / Enforced | 2026-11-09 (`FEE-6`, [api #184](https://github.com/FORHU/mapanytime-api/issues/184)) | Pricing Governance |
| **DEC-11** | Consolidation of Admin Portal into `mapanytime-market-web` | **Released** / Enforced | 2026-11-09 (`ADM-6`, [web #87](https://github.com/FORHU/mapanytime-market-web/issues/87)) | Platform Architecture |
| **DEC-12** | Transactional Email Service Provider Selection | **Approved** (Pending Choice) | 2026-11-09 ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)) | Notifications (`NTF-3`) |

---

## 2. Detailed Decision Records

### DEC-01: Hyperlocal In-Store Pickup Only (Withdrawal of Delivery Fulfillment)

- **Status:** **Released** / Enforced
- **Context:** The original schema had delivery references and placeholder shipping statuses. In practice, third-party courier integrations in the Philippines (GrabExpress, Lalamove, Borzo) introduce delivery failures, rider tracking disputes, and unpredictable delivery fees for low-margin goods.
- **Decision:** Explicitly withdraw delivery fulfillment (`ORD-5`, `F36`, `F59`). Restrict `FULLFILLMENTTYPE` to `PICKUP` only. Buyers reserve stock online, pay online or in cash, and physically collect items at the store by showing a digital QR pickup pass (`ORD-7`).
- **Rationale:** Focuses on foot-traffic generation for neighborhood merchants, eliminates courier logistics overhead, eliminates failed-delivery return disputes, and keeps transaction fees minimal.

---

### DEC-02: Zero Platform VAT Collection (Merchant BIR Tax Autonomy)

- **Status:** **Released** / Enforced
- **Context:** Early requirements contemplated calculating, withholding, and remitting 12% Philippine VAT (`VAT-1`–`VAT-5`).
- **Decision:** Formally withdraw `VAT-1` through `VAT-5` (decided 2026-08-20). MapAnytime acts solely as a marketplace technology platform facilitating connections between buyers and independent sellers; it never takes title or ownership of goods.
- **Rationale:**
  - Output VAT is the merchant's own legal obligation under their specific Bureau of Internal Revenue (BIR) registration status (VAT-registered vs. non-VAT percentage tax).
  - Listed product prices are seller-set and treated as tax-inclusive.
  - The platform charges commission only on the goods subtotal, eliminating tax withholding liabilities and complex tax remittance escrow.

---

### DEC-03: Single Authoritative Server-Side Pricing Engine (`PricingEngineService`)

- **Status:** **Released** / Enforced
- **Context:** Previously, pricing calculations were split across two uncoordinated implementations (`PricingEngineService` and legacy `CommissionRules` / `taxation`), leading to discrepancies between cart previews and final checkout totals (`CART-2`, `FEE-8`).
- **Decision:** Designate `PricingEngineService` in `mapanytime-api` as the **sole source of financial truth** for the entire platform. Delete legacy duplicate calculators.
- **Rationale:**
  - Enforces the golden transaction rule: *One Order → One Payment → One Financial Truth*.
  - Every calculation (goods subtotal, merchant discounts, platform commission, payment provider fees, buyer transaction fees, and net seller settlements) is executed strictly on the server and frozen onto the order snapshot.

---

### DEC-04: Grossed-Up Payment Gateway Pass-Through Fee Model

- **Status:** **Released** / Enforced
- **Context:** Payment gateways (Stripe, Xendit, PayMongo) deduct percentage and fixed fees from the captured transaction total. Charging a naive flat percentage on goods leaves the platform paying gateway fees on the fee itself.
- **Decision:** Implement grossed-up gateway fee pass-through in `PricingEngineService` (`FEE-4`). The formula ensures the captured payment amount covers both the goods subtotal and the exact gateway fee without platform erosion.
- **Rationale:** Prevents negative unit economics on small basket sizes while maintaining transparent fee breakdowns for buyers during payment method selection.

---

### DEC-05: 15-Minute Inventory Reservation TTL with 1-Minute Auto-Release Cron

- **Status:** **Released** / Enforced
- **Context:** In physical retail pickup, holding inventory indefinitely for abandoned carts starves in-store customers and prevents real-time sales.
- **Decision:** Set inventory reservations (`InventoryReservations`) to expire 15 minutes after order creation (`CART-3`). A lightweight scheduled job (`scheduler/index.ts`, `INV-3`) runs every minute to release expired reservations back to available stock.
- **Rationale:** Protects merchant inventory turnover while giving buyers sufficient time to complete multi-factor authentication and payment gateway flows.

---

### DEC-06: Multi-Gateway Dynamic Failover & Hourly Reconciliation Sweeper

- **Status:** **Released** / Enforced
- **Context:** Local payment methods (GCash, Maya, cards via PayMongo, Xendit, Stripe) frequently experience transient provider outages, gateway timeouts, or dropped webhook deliveries in Southeast Asia.
- **Decision:** Implement runtime multi-provider adapters (`paymongo.provider.ts`, `xendit.provider.ts`, `stripe.provider.ts`) with dynamic failover and an automated background reconciliation sweeper (`PaymentReconciliationJob`, `P0-5`, [api PR #165](https://github.com/FORHU/mapanytime-api/pull/165)).
- **Rationale:** If webhook notifications are delayed or lost, the hourly sweeper queries provider APIs directly to verify capture status, ensuring orders never stay stranded in pending states.

---

### DEC-07: 7-Day Settlement & Agent Commission Holding Period

- **Status:** **Released** / Enforced
- **Context:** Instant seller and agent payouts expose the platform to severe fraud, chargebacks, and unrecoverable dispute liabilities if an order is refunded after funds leave the system.
- **Decision:** Enforce an immutable 7-day maturation hold (`SETTLEMENT_HOLD_DAYS = 7`, `LED-3`, `AGT-3`) on seller settlements (`SettlementService`) and agent commissions (`AgentCommissionService`) from the timestamp of order completion.
- **Rationale:** Provides an adequate return/refund buffer (`ORD-6`) during which returns can cleanly reverse pending ledger balances before funds are batched into external bank/GCash payouts.

---

### DEC-08: Tri-Domain Append-Only Economic Ledgers with Proportional Negative Reversals

- **Status:** **Released** / Enforced
- **Context:** Buyer loyalty points, merchant promotional campaign spending, and agent recruiter commissions must never overwrite or delete accounting records during order cancellations or returns.
- **Decision:** Implement separate, append-only ledgers for each economic participant (`RewardWallet` + `RewardTransactions`, `SellerCampaigns` + `SellerCampaignTransactions`, `AgentCommissionAccount` + `AgentCommissionTransactions`) executed atomically in `OrderService.completeOrder` (`ECO-7`). Returns and cancellations write explicit negative reversal rows (`-REVERSAL`, `-COMMISSION_REVERSAL`) (`ECO-8`).
- **Rationale:** Guarantees complete auditability, supports non-negative balance enforcement under concurrency, and ensures historical financial statements can be reconstructed at any historical point in time.

---

### DEC-09: Verified-Buyer-Only Reviews for Completed Orders

- **Status:** **Released** / Enforced
- **Context:** Open review systems are vulnerable to spam, competitor sabotage, and fake ratings that destroy merchant trust.
- **Decision:** Restrict product (`CAT-6`) and store (`STO-6`) review creation strictly to authenticated buyers who have a verified, completed order for that specific product or store ([app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)).
- **Rationale:** Protects local merchants from unverified negative feedback and ensures high-integrity ratings for mobile shoppers.

---

### DEC-10: Deactivation of Uncontracted QRPH & GrabPay Fallback Rates

- **Status:** **Released** / Enforced
- **Context:** Early pricing seeders included speculative fallback fee rates for `QRPH` and `GRAB_PAY` that did not match active provider fee contracts ([api #184](https://github.com/FORHU/mapanytime-api/issues/184)).
- **Decision:** Deactivate `QRPH` and `GRAB_PAY` methods in `pricing.seeder.ts` ([api PR #185](https://github.com/FORHU/mapanytime-api/pull/185)) until official commercial terms and fee components are contracted with the providers.
- **Rationale:** Prevents unauthorized fee collection or platform fee subsidization on uncontracted payment channels.

---

### DEC-11: Consolidation of Admin Portal into `mapanytime-market-web`

- **Status:** **Released** / Enforced
- **Context:** Operating a separate Next.js admin repository (`mapanytime-market-admin`) led to contract duplication, broken authentication synchronization, and double deployment maintenance.
- **Decision:** Retire `mapanytime-market-admin` ([web #87](https://github.com/FORHU/mapanytime-market-web/issues/87)) and port all pricing engine and platform administrative controls into `mapanytime-market-web/src/app/admin` ([web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99)).
- **Rationale:** Establishes a single web frontend for merchants, agents, and administrators (`ADM-6`), streamlining RBAC enforcement and eliminating redundant CI pipelines.

---

### DEC-12: Transactional Email Service Provider Selection

- **Status:** **Approved** (Awaiting Owner Selection)
- **Context:** SQS email queue consumer (`email.consumer.ts`) is functional, but email dispatch requires selecting an external transactional SMTP/API provider ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)).
- **Candidates:** AWS SES, Resend, SendGrid, Postmark.
- **Decision:** Pending project owner decision.
