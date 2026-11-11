---
title: MapAnytime Product Roadmap
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime — Product Roadmap

## 1. Strategic Sequencing Principle

MapAnytime follows a strict dependency-ordered product roadmap defined in `mapanytime-api/docs/specs/MASTER_EXECUTION_PLAN.md` (§5, §57):

$$\text{Financial Correctness} \rightarrow \text{Transaction Reliability} \rightarrow \text{Buyer Experience} \rightarrow \text{Analytics} \rightarrow \text{Economic Ecosystem} \rightarrow \text{Operational Scale}$$

No growth or ecosystem feature is introduced without first proving that a single transaction reconciles end-to-end across `Cart → Pricing Preview → Order → Payment → Completion → Seller Settlement → Buyer Rewards → Agent Commission → Payout`.

---

## 2. Milestone Summary

| Milestone Phase | Focus Area | Lifecycle Status | Key Outcomes |
| :--- | :--- | :--- | :--- |
| **Phase 0: Core Marketplace Foundation** | Identity, Store Onboarding, Catalog, Property Listings, Inventory | **Released** (`staging`) | Better Auth (`#123`), RBAC (`ID-4`), KYC store onboarding (`STO-1`–`STO-5`), variants (`CAT-2`), property listings (`PROP-1`–`PROP-4`), 15-min inventory reservations (`INV-1`–`INV-4`). |
| **Phase 1 (P0): Financial Correctness & Multi-Gateway Payments** | Single Pricing Engine, Payment Gateways, Refunds, Ledger & Settlements | **Released** (`staging`) | `PricingEngineService` single authority (`FEE-8`), Stripe + Xendit + PayMongo adapters with failover & reconciliation sweeper (`#165`–`#167`, `#177`), provider-backed refunds (`ORD-6`, `PAY-7`), 7-day seller settlement maturation & payouts (`LED-1`–`LED-5`), web admin pricing UI ([web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99)). |
| **Phase 2 (P1): Buyer Transaction & Discovery Experience** | Map Pin → Storefront, Checkout, Pickup Pass, Reviews, Wishlists, Notifications | **Released** (`staging` / [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)) | Mobile `StoreFloatingCard` distance & storefront tap ([app PR #83](https://github.com/FORHU/mapanytime-market-app/pull/83)), mobile checkout (`CART-5`), QR pickup pass (`ORD-7`), wishlists (`CAT-7`), in-app notification feed ([api PR #175](https://github.com/FORHU/mapanytime-api/pull/175)), and product/store reviews (`CAT-6`, `STO-6`, [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)). |
| **Phase 3 (P2): Marketplace Analytics & Ranking** | Session Deduplication, Daily Rollups, Rule-Based Ranking & Recommendations | **Released** (`staging`) | 1-hour session view deduplication ([api PR #181](https://github.com/FORHU/mapanytime-api/pull/181)), daily store/product rollups ([api PR #158](https://github.com/FORHU/mapanytime-api/pull/158)), rule-based popularity/trending/conversion rankings (`ANL-4`–`ANL-7`), and mobile recommendations page. |
| **Phase 4 (P3): Tri-Domain Economic Ecosystem** | Buyer Loyalty Rewards, Seller Campaigns, Agent Recruiter Commissions | **Released** (`staging`) | `RewardWallet` & 1 pt/₱100 earning + 20% max redemption (`ECO-1`–`ECO-4`), `SellerCampaigns` ROI ledger ([api PR #171](https://github.com/FORHU/mapanytime-api/pull/171)), `AgentCommissionAccount` & payouts ([api PR #173](https://github.com/FORHU/mapanytime-api/pull/173)), atomic multi-ledger completion & reversals (`ECO-7`–`ECO-10`). |
| **Phase 5 (P4): Administration, Governance & Production Scale** | Admin Invites UI, Financial & Audit Dashboards, Push Notifications, Production Cutover | **In-Development / Approved** | Backend admin invites ([api PR #179](https://github.com/FORHU/mapanytime-api/pull/179)), cron hygiene ([api PR #183](https://github.com/FORHU/mapanytime-api/pull/183)), and container isolation ([api PR #185](https://github.com/FORHU/mapanytime-api/pull/185)) are **Released**; web admin financial/invite UI, device check ([app #71](https://github.com/FORHU/mapanytime-market-app/issues/71)), and production AWS rollout ([api #115](https://github.com/FORHU/mapanytime-api/issues/115), [#116](https://github.com/FORHU/mapanytime-api/issues/116), [#134](https://github.com/FORHU/mapanytime-api/issues/134)) are **In-Development / Approved**. |

---

## 3. Detailed Feature Status Breakdown by Lifecycle State

### A. Released Features (Live on `staging` or CI-Verified PRs)

- **Identity & Access (`ID-1`–`ID-6`):** Better Auth registration/login (email/password, Google, Facebook on mobile), token refresh, account status gates, runtime RBAC (`/v1/rbac`), password reset (`ID-6`), and admin invitation API (`/v1/admin/invites`, [api PR #179](https://github.com/FORHU/mapanytime-api/pull/179)).
- **Seller Onboarding & Multi-Store Management (`STO-1`–`STO-6`):** Seller capacity declaration (owner/broker/proxy), KYC document uploads (`BIR_CERTIFICATE`, IDs, titles), admin approval gate (`/v1/admin/approvals`), multi-store switching, store hours/coordinates, and store ratings/reviews ([app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)).
- **Map Discovery & Storefront (`MAP-1`, `MAP-2`, `MAP-4`):** Nearby stores radius search (`GET /stores/nearby`), interactive Mapbox pins with `StoreFloatingCard` distance badge and direct storefront navigation ([app PR #83](https://github.com/FORHU/mapanytime-market-app/pull/83)).
- **Catalog, Reviews & Wishlists (`CAT-1`–`CAT-4`, `CAT-6`, `CAT-7`):** Products, multi-option variants, admin category taxonomy, supplier product linking, verified-buyer product reviews ([app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)), and buyer wishlists/saved stores (`SavedPage`).
- **Property Listings (`PROP-1`–`PROP-4`):** House-and-lot and raw-land metadata, admin approval workflow, per-property seller dashboard, and title/tax document attachments.
- **Cart, Pricing & Inventory (`CART-1`–`CART-4`, `INV-1`–`INV-4`, `FEE-1`–`FEE-4`, `FEE-6`–`FEE-8`):** Single-store cart, `PricingEngineService` preview and frozen order rate snapshots, 15-minute stock reservation TTL with 1-minute auto-release cron, optimistic concurrency (`version`), and web admin pricing configuration UI ([web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99)).
- **Orders, Payments & Settlements (`ORD-1`–`ORD-4`, `ORD-6`–`ORD-7`, `PAY-1`–`PAY-7`, `LED-1`–`LED-5`):** Pickup order state machine, QR pickup pass, Stripe/Xendit/PayMongo hosted checkout with signature-verified webhooks, dynamic provider failover, payment reconciliation sweeper ([api PR #165](https://github.com/FORHU/mapanytime-api/pull/165)), provider-backed refunds, and 7-day seller settlement maturation into payouts.
- **Promotions, Ads & Economic Ledgers (`PRM-1`–`PRM-4`, `ADS-1`–`ADS-5`, `ECO-1`–`ECO-10`):** Item-level percentage/BOGO/flash discounts, merchant ad campaigns with `MarketingWallet` ([api PR #159](https://github.com/FORHU/mapanytime-api/pull/159)), buyer `RewardWallet` (1 pt/₱100, 100 pts = ₱10, 20% cap, 12-month expiry), `SellerCampaigns` ([api PR #171](https://github.com/FORHU/mapanytime-api/pull/171)), and `AgentCommissionAccount` + `AgentPayouts` ([api PR #173](https://github.com/FORHU/mapanytime-api/pull/173)).
- **Analytics & Platform Hardening (`ANL-1`–`ANL-7`, `PLT-1`–`PLT-10`):** Off-path analytics ingestion, 1-hour session view deduplication ([api PR #181](https://github.com/FORHU/mapanytime-api/pull/181)), daily rollups and rule-based rankings ([api PR #158](https://github.com/FORHU/mapanytime-api/pull/158)), SNS+SQS event bus ([api #127](https://github.com/FORHU/mapanytime-api/issues/127)), Redis rate limiting, daily maintenance pruning ([api PR #183](https://github.com/FORHU/mapanytime-api/pull/183)), and staging/production container isolation ([api PR #185](https://github.com/FORHU/mapanytime-api/pull/185)).

### B. In-Development Features

- **Physical Device Verification of Map Pin → Storefront & Runtime Hardening ([FORHU/mapanytime-market-app#71](https://github.com/FORHU/mapanytime-market-app/issues/71)):** Code merged in PR #83; awaiting physical phone (`RMX3231`) QA sign-off.
- **Board #32 & Spec Alignment PRs ([api PR #187](https://github.com/FORHU/mapanytime-api/pull/187), [web PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105), [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)):** Code complete and CI-verified; awaiting merge into `staging`.

### C. Approved Features (Queued in Phase 4 / P4)

- **Web Admin Invitations UI (`ID-5` frontend):** Connect `mapanytime-market-web` `/admin/users` and `/accept-invite` to `/v1/admin/invites` ([api PR #179](https://github.com/FORHU/mapanytime-api/pull/179)).
- **Web Admin Financial & Reconciliation Dashboards (`FIN-1`–`FIN-3`, `MASTER_EXECUTION_PLAN.md` §54):** Connect `features/finance` in `mapanytime-market-web` to display seller settlements, batch payouts, agent payouts, and payment reconciliation status.
- **Privileged Action Audit Log Viewer & Consumer (`ADM-4`):** Expose `/admin/audit` in `mapanytime-market-web` and complete dedicated audit event consumption.
- **Transactional Email Provider Configuration ([FORHU/mapanytime-api#135](https://github.com/FORHU/mapanytime-api/issues/135)):** Configure the chosen mail provider behind `email.consumer.ts` for staging and production (`NTF-3`).
- **Production AWS SNS+SQS & Deployment Rollout ([FORHU/mapanytime-api#115](https://github.com/FORHU/mapanytime-api/issues/115), [#116](https://github.com/FORHU/mapanytime-api/issues/116), [#134](https://github.com/FORHU/mapanytime-api/issues/134)):** Provision production event bus, verify S3 bucket isolation and SSM parameters, and deploy `staging` → `main`.
- **Mobile Push Notifications (`NTF-4`, `MASTER_EXECUTION_PLAN.md` §54):** Deliver push notifications (FCM/APNs) to `mapanytime-market-app` for order status transitions and pickup readiness.
- **Product Imagery Pipeline (`PLT-11`, `MASTER_EXECUTION_PLAN.md` §54):** Configure `next/image` domains and S3/CDN optimization pipeline for store and product photos.

### D. Proposed Features (Product Improvement Opportunities)

- **Web Client Sponsored Map Pins (`MAP-3` / `F18`):** `GET /merchant-ads/nearby` is live in the API; surface promoted pins on the web map explorer in addition to mobile.
- **Buyer-Facing Web Checkout (`CART-5` / `F19`):** Mobile buyer checkout is complete (`checkout_page.dart`); evaluate whether `mapanytime-market-web` should also expose a buyer checkout flow or remain dedicated to sellers, agents, and admins.
- **AI Photo-to-Listing Model Integration (`CAT-5`):** `/seller/ai-upload` and `ai.consumer.ts` currently use a placeholder stub; connect a vision LLM to auto-extract product title, category, description, and suggested attributes from merchant photos.
- **Dynamic Fee Payer Policy UI (`FEE-5` / `F20`):** `PricingEngineService` supports `BUYER`, `SELLER`, `PLATFORM`, and `SHARED` fee-payer policies, defaulting to `BUYER`; expose admin controls to configure seller-absorbed or shared gateway fee campaigns.
- **Automated Wallet-vs-Ledger Sum Audit Cron (`ECO-11`):** Extend the scheduled reconciliation job to assert `RewardWallet.balance == SUM(RewardTransactions.amount)` and `AgentCommissionAccount == SUM(AgentCommissionTransactions.amount)`.

### E. Rejected / Withdrawn Features

- **Delivery & Shipment Tracking (`ORD-5`, `F36`, `F59`):** **Rejected.** MapAnytime is strictly a pickup-only (`FULLFILLMENTTYPE.PICKUP`) hyperlocal marketplace; shipping models and delivery tracking were cut.
- **Platform VAT Collection & Remittance (`VAT-1`–`VAT-5`):** **Rejected (Retired 2026-08-20).** MapAnytime acts as a marketplace facilitator and never takes title to goods. Listed prices are seller-set and tax-inclusive; output VAT is the seller's own responsibility under their BIR registration.
- **Unused QRPH & GrabPay Fallback Rates (`FEE-6`, [api PR #185](https://github.com/FORHU/mapanytime-api/pull/185)):** **Rejected / Deactivated** until formal commercial provider rates are contracted, preventing uncontracted fallback rate leakage.
- **Standalone Admin Portal Repository (`mapanytime-market-admin`, [web #87](https://github.com/FORHU/mapanytime-market-web/issues/87)):** **Retired.** All admin capabilities, including the pricing engine UI ([web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99)), live exclusively inside `mapanytime-market-web` (`ADM-6`).
