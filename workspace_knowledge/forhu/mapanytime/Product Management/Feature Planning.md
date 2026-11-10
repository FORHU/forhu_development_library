---
title: MapAnytime Feature Planning
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime — Feature Planning

## 1. Feature Prioritization Framework

MapAnytime prioritizes product features using four criteria anchored in `MASTER_EXECUTION_PLAN.md`:

1. **Financial & Ledger Integrity (P0):** Does this feature affect order pricing, payment capture, refunds, seller settlement, or ledger reconciliation? If yes, it takes highest priority and must route through `PricingEngineService`.
2. **Core Pickup Loop Completion (P1):** Does this feature unblock a buyer discovering a nearby store, reserving stock, paying, showing a pickup pass, or leaving a verified review?
3. **Merchant & Agent Retention (P2–P3):** Does this feature improve merchant visibility (analytics, rankings, campaigns) or incentivize repeat participation (buyer rewards, agent commissions)?
4. **Operational Governance & Scale (P4):** Does this feature give administrators self-service oversight (invitations, settlement/payout dashboards, audit logs) and production reliability?

---

## 2. Feature Lifecycle Matrix

Every planned, active, shipped, and cut capability is classified below by its current product lifecycle state:

### 2.1 Released Features (On `staging` / CI-Verified PRs)

| Feature | Domain | User Value | Linked Issues / PRs |
| :--- | :--- | :--- | :--- |
| **Multi-Gateway Checkout & Failover (Stripe, Xendit, PayMongo)** | Payments (`PAY-1`–`PAY-7`) | Buyers pay seamlessly via card, e-wallet, or cash on pickup with automatic gateway health failover and background payment reconciliation. | [api PR #165](https://github.com/FORHU/mapanytime-api/pull/165), [PR #166](https://github.com/FORHU/mapanytime-api/pull/166), [PR #167](https://github.com/FORHU/mapanytime-api/pull/167), [PR #177](https://github.com/FORHU/mapanytime-api/pull/177) |
| **Authoritative Pricing Engine & Admin Pricing UI** | Pricing (`FEE-1`–`FEE-8`) | Guarantees preview total matches checkout capture and lets admins manage versioned fee configurations in the web portal. | [web #89](https://github.com/FORHU/mapanytime-market-web/issues/89), [web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99) |
| **Map Pin → StoreFloatingCard → Storefront Flow** | Discovery (`MAP-1`, `MAP-2`, `MAP-4`) | Buyers tap a store pin on the live Mapbox map, see distance, rating, and hours, and jump straight into the storefront. | [app #72](https://github.com/FORHU/mapanytime-market-app/issues/72), [app PR #83](https://github.com/FORHU/mapanytime-market-app/pull/83) |
| **Verified Buyer Product & Store Reviews** | Catalog & Trust (`CAT-6`, `STO-6`) | Buyers read star ratings and written reviews on product and store pages and submit/edit/delete their own reviews after completing an order. | [app #84](https://github.com/FORHU/mapanytime-market-app/issues/84), [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85) |
| **Buyer Wishlists & Saved Stores** | Catalog (`CAT-7`) | Buyers bookmark products and favorite stores in `SavedPage` for quick repeat visits. | [app #76](https://github.com/FORHU/mapanytime-market-app/issues/76) |
| **Buyer Loyalty Reward Wallet & Point Redemption** | Economics (`ECO-1`–`ECO-4`) | Buyers earn 1 point per ₱100 eligible spend and redeem 100 points = ₱10 discount (up to 20% of subtotal) with 12-month rolling expiry. | `RewardWallet`, `RewardService` |
| **Seller Promotional Campaigns & Marketing Wallet** | Growth (`ECO-5`, `ADS-1`–`ADS-5`) | Sellers fund ad wallets and promotional campaigns with server-verified impression, click, and order ROAS attribution. | [api #159](https://github.com/FORHU/mapanytime-api/issues/159), [api #170](https://github.com/FORHU/mapanytime-api/issues/170), [PR #171](https://github.com/FORHU/mapanytime-api/pull/171) |
| **Agent Recruiter Commission & Payout System** | Growth (`AGT-1`–`AGT-4`, `ECO-6`) | Agents recruit merchants, earn commission on completed orders after a 7-day hold, and request bank/GCash payouts. | [api #172](https://github.com/FORHU/mapanytime-api/issues/172), [PR #173](https://github.com/FORHU/mapanytime-api/pull/173) |
| **In-App Notification Feed & Realtime Alerts** | Engagement (`NTF-1`–`NTF-2`) | Buyers and sellers receive instant Socket.IO alerts and browse a persistent notification feed with unread badges. | [api #174](https://github.com/FORHU/mapanytime-api/issues/174), [PR #175](https://github.com/FORHU/mapanytime-api/pull/175) |
| **Session-Deduplicated Analytics & Rule-Based Rankings** | Analytics (`ANL-1`–`ANL-7`) | Deduplicates view events per 1-hour session, aggregates daily store/product rollups, and ranks trending/best-selling items. | [api #157](https://github.com/FORHU/mapanytime-api/issues/157) ([PR #158](https://github.com/FORHU/mapanytime-api/pull/158)), [api #180](https://github.com/FORHU/mapanytime-api/issues/180) ([PR #181](https://github.com/FORHU/mapanytime-api/pull/181)) |
| **Admin Invitations Backend API** | Governance (`ID-5`) | Enables expiring token-based invitations for onboarding new platform administrators. | [api #178](https://github.com/FORHU/mapanytime-api/issues/178), [PR #179](https://github.com/FORHU/mapanytime-api/pull/179) |

---

### 2.2 In-Development Features

| Feature | Domain | Scope & Acceptance Criteria | Linked Issues / PRs |
| :--- | :--- | :--- | :--- |
| **Physical Phone Verification of Map Pin → Storefront & Runtime Hardening** | Mobile UX (`MAP-2`) | Verify on physical Android device (`RMX3231`) that tapping a store pin renders `StoreFloatingCard` with accurate distance and navigates cleanly to `StorefrontPage` and cart checkout. | [app #71](https://github.com/FORHU/mapanytime-market-app/issues/71), [app PR #83](https://github.com/FORHU/mapanytime-market-app/pull/83) |
| **Specification & Project Board #32 Alignment** | Governance | Merge CI-passing PRs aligning `CLAUDE.md`, `REQUIREMENTS.md`, and `MASTER_EXECUTION_PLAN.md` across all three repositories. | [api PR #187](https://github.com/FORHU/mapanytime-api/pull/187), [web PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105), [app PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85) |

---

### 2.3 Approved Features (Queued for Phase 4 / P4 Implementation)

| Feature | Priority | User & Business Need | Target Repositories |
| :--- | :--- | :--- | :--- |
| **Web Admin Invitations UI (`ID-5`)** | **P1 (Next)** | Allow platform admins to send, view, and revoke admin invitations in `/admin/users` and allow invitees to accept via `/accept-invite` using `/v1/admin/invites` ([api PR #179](https://github.com/FORHU/mapanytime-api/pull/179)). | `mapanytime-market-web` |
| **Admin Financial, Settlement, Payout & Reconciliation Dashboards (`FIN-1`–`FIN-3`)** | **P1 (Next)** | Build UI components for the existing `features/finance` contracts/hooks in `mapanytime-market-web` so admins can inspect seller settlements, approve batch payouts, approve agent commission payouts, and review payment reconciliation exceptions. | `mapanytime-market-web`, `mapanytime-api` |
| **Admin Audit Log Dashboard & Consumer (`ADM-4`)** | **P1** | Surface `AuditLogs` in `/admin/audit` so privileged actions (approvals, RBAC edits, pricing activations, manual inventory adjustments) are searchable by actor, resource, and timestamp. | `mapanytime-market-web`, `mapanytime-api` |
| **Transactional Email Provider Integration (`NTF-3`)** | **P1** | Connect `email.consumer.ts` to the approved transactional email provider ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)) for password resets, admin invitations, and order receipts. | `mapanytime-api` |
| **Production AWS Event Bus & Cutover (`PLT-3`, `PLT-10`)** | **P1** | Provision production SNS+SQS topics/queues ([api #134](https://github.com/FORHU/mapanytime-api/issues/134)), complete F113 pre-deploy checks ([api #115](https://github.com/FORHU/mapanytime-api/issues/115)), and execute initial production deployment ([api #116](https://github.com/FORHU/mapanytime-api/issues/116)). | `mapanytime-api` |
| **Mobile Push Notifications (`NTF-4`)** | **P2** | Integrate FCM/APNs push alerts in `mapanytime-market-app` when an order is accepted by the seller, ready for pickup, or nearing its pickup window. | `mapanytime-api`, `mapanytime-market-app` |
| **Product Imagery Optimization Pipeline (`PLT-11`)** | **P2** | Configure `next/image` remote patterns and S3/CloudFront image resizing so product and store photos load rapidly on mobile data connections. | `mapanytime-market-web`, `mapanytime-api` |

---

### 2.4 Proposed Features & Product Improvement Opportunities

| Opportunity | Problem / Gap Identified | Proposed Product Solution | Lifecycle Status |
| :--- | :--- | :--- | :--- |
| **Web Map Sponsored Pin Rendering (`MAP-3` / `F18`)** | `GET /merchant-ads/nearby` returns promoted pins within 1–50 km, but the web client does not yet call it. | Render sponsored store pins with a distinct "Sponsored" badge on the web map explorer to increase merchant ad impressions. | **Proposed** |
| **AI Photo-to-Product Listing Assistant (`CAT-5`)** | `/seller/ai-upload` and `ai.consumer.ts` currently run a 3-second placeholder sleep without calling an AI model. | Connect a multimodal vision API to pre-fill product name, category, description, and tags from a merchant's uploaded photo while keeping human review before publishing. | **Proposed** |
| **Configurable Fee-Payer Promotional Campaigns (`FEE-5` / `F20`)** | `PricingEngineService` supports `BUYER`, `SELLER`, `PLATFORM`, and `SHARED` fee-payer rules, but orders currently default to `BUYER`. | Allow sellers or the platform to run "Zero Gateway Fee" promotions where the seller or platform absorbs the payment transaction fee. | **Proposed** |
| **Unaccepted Cash-on-Pickup Order Auto-Cancellation (`F108`)** | When a seller never accepts a cash-on-pickup order, the stock reservation releases at `pickupAt + 2h`, but the order row stays `PENDING`. | Transition unaccepted cash-on-pickup orders to `EXPIRED` or `CANCELLED` automatically when their reservation is released at `pickupAt + 2h`, notifying the buyer. | **Proposed** |
| **Automated Wallet-vs-Ledger Sum Audit (`ECO-11`)** | Wallet balances are updated transactionally, but a periodic invariant check against `SUM(transactions)` provides defense-in-depth. | Add a nightly read-only audit job verifying `RewardWallet` and `AgentCommissionAccount` balances match their append-only transaction ledgers. | **Proposed** |

---

### 2.5 Rejected / Withdrawn Features

| Feature | Reason for Rejection / Withdrawal | Reference |
| :--- | :--- | :--- |
| **Delivery & Courier Shipment Tracking (`ORD-5`)** | Cut to keep MapAnytime focused on hyperlocal in-store pickup (`FULLFILLMENTTYPE.PICKUP`), avoiding third-party courier complexity and failed-delivery disputes. | `F36`, `F59`, `REQUIREMENTS.md` (`ORD-5`) |
| **Platform VAT Collection (`VAT-1`–`VAT-5`)** | MapAnytime facilitates marketplace transactions without taking title to inventory; sellers are solely responsible for their own BIR VAT filings. | `REQUIREMENTS.md` (`VAT`), `MASTER_EXECUTION_PLAN.md` §55 |
| **Uncontracted QRPH & GrabPay Fallback Pricing (`FEE-6`)** | Deactivated in `pricing.seeder.ts` so the platform never charges unverified fallback gateway rates before commercial contracts are signed. | [api #184](https://github.com/FORHU/mapanytime-api/issues/184), [PR #185](https://github.com/FORHU/mapanytime-api/pull/185) |
| **Separate Admin Web Application (`mapanytime-market-admin`)** | Maintaining two Next.js frontends caused contract drift and duplicated auth/pricing code; consolidated into `mapanytime-market-web/src/app/admin`. | [web #87](https://github.com/FORHU/mapanytime-market-web/issues/87), [web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99) |
