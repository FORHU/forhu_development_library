---
title: MapAnytime Product Requirements
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime — Product Requirements

## 1. Overview & Source of Truth

This document catalogs the product and business requirements for **MapAnytime**, synthesized from `mapanytime-api/docs/specs/REQUIREMENTS.md` and `mapanytime-api/docs/specs/MASTER_EXECUTION_PLAN.md` ([api PR #187](https://github.com/FORHU/mapanytime-api/pull/187)).

Every requirement is tagged with its canonical ID (`ID-*` through `ECO-*`) and explicit product lifecycle status:
- **Released:** Built, verified, and merged on `staging` (or in CI-verified PRs #187 / #105 / #85).
- **In-Development:** Code complete or active; undergoing device or review verification.
- **Approved:** Approved in the master execution plan and queued for implementation.
- **Proposed:** Partial capability or product enhancement awaiting prioritization.
- **Rejected:** Withdrawn by explicit product/business decision.

---

## 2. User Personas & Core Needs

| Persona | Primary Surface | Core Needs |
| :--- | :--- | :--- |
| **Buyer** | Flutter Mobile App (`mapanytime-market-app`) | Discover nearby stores on a live map, inspect distance/hours/reviews, reserve stock for 15 minutes, pay via preferred gateway or cash on pickup, show QR pickup pass in-store, and earn/redeem loyalty Reward Points. |
| **Seller (Merchant)** | Web Portal (`mapanytime-market-web`) | Register store with KYC documents, manage one or multiple storefronts, publish products/variants or property listings, run promotions and proximity ads, fulfill pickup orders, and receive reconciled payouts after the 7-day settlement hold. |
| **Recruiting Agent** | Web Portal (`mapanytime-market-web`) | Onboard local merchants, track recruitment progress, earn real-money commission on recruited sellers' completed sales, and withdraw matured earnings to bank/GCash. |
| **Platform Administrator** | Web Portal (`mapanytime-market-web/src/app/admin`) | Review and approve stores/properties, configure runtime RBAC permissions, manage category taxonomy, administer versioned pricing configurations, oversee settlements/payouts/reconciliation, and audit privileged actions. |

---

## 3. Functional Requirements by Domain

### 3.1 Identity & Access (`ID`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `ID-1` | Buyers, sellers, agents, and admins register and sign in via email/password, Google, or Facebook (mobile). | **Released** | Better Auth (`auth.route.ts`, [api #123](https://github.com/FORHU/mapanytime-api/issues/123)) |
| `ID-2` | Access sessions refresh seamlessly; logout invalidates the server-side session. | **Released** | `Session` model, `/auth/refresh-token` |
| `ID-3` | Account status (`USERACCOUNTSTATUS`: active / suspended) gates platform access. | **Released** | Auth middleware & status guard |
| `ID-4` | Endpoint authority is governed by runtime-editable role → permission grants. | **Released** | `/v1/rbac`, `permission.gates.test.ts` |
| `ID-5` | Admin accounts are provisioned via expiring invitations (`AdminInvites`). | **Released** (API) / **Approved** (Web UI) | `/v1/admin/invites` ([api #178](https://github.com/FORHU/mapanytime-api/issues/178), [PR #179](https://github.com/FORHU/mapanytime-api/pull/179)); web UI queued in P4 |
| `ID-6` | Users can request and complete a forgotten-password reset. | **Released** | `/v1/auth/forgot-password`, `/v1/auth/reset-password`, Flutter reset screens |

### 3.2 Seller Onboarding & Stores (`STO`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `STO-1` | Sellers declare capacity (`owner`, `broker`, `proxy`) and upload KYC verification documents (`BIR_CERTIFICATE`, IDs, titles). | **Released** | `SELLERCAPACITY`, `Documents`, `DOCUMENTTYPES` |
| `STO-2` | Stores remain hidden from buyers until admin approval; rejections record an explicit reason. | **Released** | `/v1/admin/approvals`, `STOREAPPROVALSTATUS` |
| `STO-3` | One seller can operate multiple stores and switch active store context in the web portal. | **Released** | `/stores/my-stores`, web store switcher |
| `STO-4` | Store profiles maintain per-day opening hours, map coordinates, contact details, and imagery. | **Released** | `StoreHours`, `StoreLocations` |
| `STO-5` | Sellers can edit only their own store profiles (strict ownership enforcement). | **Released** | `PATCH /v1/stores/:id` |
| `STO-6` | Verified buyers can rate (`1–5` stars) and review stores. | **Released** | `/v1/reviews/stores/:storeId`, web & mobile ([app #84](https://github.com/FORHU/mapanytime-market-app/issues/84), [PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)) |

### 3.3 Map Discovery (`MAP`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `MAP-1` | Buyers browse nearby stores as pins on a Mapbox map within a configurable radius. | **Released** | `GET /stores/nearby`, `world_map_page.dart` |
| `MAP-2` | Tapping a map pin flies the camera and opens `StoreFloatingCard` with store name, distance, rating, hours, and direct tap-through to `StorefrontPage`. | **Released** (In-Development device QA) | [app PR #83](https://github.com/FORHU/mapanytime-market-app/pull/83); physical phone QA tracked in [app #71](https://github.com/FORHU/mapanytime-market-app/issues/71) |
| `MAP-3` | Sponsored deals appear as promoted pins within 1–50 km. | **Proposed** (Web client) / **Released** (API) | `GET /merchant-ads/nearby` built; web map client wiring proposed (`F18`) |
| `MAP-4` | Storefront page lists the store's active products, ratings, and details. | **Released** | `storefront_page.dart`, `/store/[id]` |

### 3.4 Catalog, Reviews & Wishlists (`CAT`) & Property Listings (`PROP`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `CAT-1` | Products carry images, price, stock, category, tags, and publish status. | **Released** | `Products`, `PRODUCTSTATUS`, `ProductImages` |
| `CAT-2` | Variant products support multi-axis options and option values. | **Released** | `ProductVariants`, `ProductOptions` |
| `CAT-3` | Admins manage the hierarchical category tree (roots, branches, full tree). | **Released** | `/v1/categories`, `/admin/categories` |
| `CAT-4` | Sellers link supplier products for sourcing. | **Released** | `/v1/supplier-products` |
| `CAT-5` | Sellers create product listings from photos with AI-populated fields. | **Proposed** | `/seller/ai-upload` stub exists; real vision model integration proposed |
| `CAT-6` | Verified buyers review products they have purchased and completed. | **Released** | `/v1/reviews/products/:productId`, web & mobile ([app #84](https://github.com/FORHU/mapanytime-market-app/issues/84), [PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)) |
| `CAT-7` | Buyers save products and stores to a persistent wishlist. | **Released** | `/v1/wishlist`, mobile `SavedPage` |
| `PROP-1`–`PROP-4` | House-and-lot and raw-land listings carry structured metadata, admin approval states, seller dashboards, and title/tax document attachments. | **Released** | `ProductProperties`, `PropertiesFiles`, `/admin/approvals/properties/:id` |

### 3.5 Cart, Inventory & Pickup Orders (`CART`, `INV`, `ORD`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `CART-1` | Cart holds items from a single store per checkout; supports add, update, and clear. | **Released** | `/v1/cart` |
| `CART-2` | Pricing preview quotes exact goods subtotal and discounts via `PricingEngineService`, and payment method selection quotes the exact gateway fee. | **Released** | `PricingEngineService`, `GET /payments/methods?amount=` |
| `CART-3` | Creating an order reserves inventory for 15 minutes (`InventoryReservations.expiresAt`). | **Released** | 15-minute TTL + 1-minute auto-release cron |
| `CART-4` | Auto-applied merchant promotions are reflected in preview before checkout. | **Released** | `computeItemDiscount` |
| `CART-5` | Buyer-facing checkout screen itemizes goods, discounts, and transaction fees. | **Released** (Mobile) / **Proposed** (Web) | Flutter `checkout_page.dart` complete; buyer web checkout optional (`F19`) |
| `INV-1`–`INV-4` | Stock tracked per store × product × variant (`onHand` vs. `reserved`), movement ledgered, expired reservations auto-released, and adjustments concurrency-safe via `version`. | **Released** | `Inventory`, `InventoryMovements`, `inventory.repository.adjust.test.ts` |
| `ORD-1`–`ORD-4` | Pickup-only orders with `pickupAt`, validated state machine transitions, snapshotted store address/phone, and seller order queue + stats. | **Released** | `order.state.test.ts`, `PATCH /orders/status`, `GET /orders/store` |
| `ORD-5` | Shipment creation and delivery status tracking. | **Rejected** | Withdrawn with delivery (`F36`, `F59`) — pickup-only marketplace |
| `ORD-6` | Buyer return requests execute provider-backed refunds, reverse settlements/rewards/commissions, and restock inventory. | **Released** | `return.service.ts` |
| `ORD-7` | Buyers present a QR pickup pass at the store to complete collection. | **Released** | `pickup_pass_page.dart` |

### 3.6 Payments, Pricing Engine, Tax & Ledgers (`PAY`, `FEE`, `VAT`, `LED`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `PAY-1`–`PAY-7` | Data-driven payment providers (Stripe, Xendit, PayMongo, mock in dev, cash), hosted checkout sessions, signature-verified idempotent webhooks, dynamic failover, reconciliation sweeper, access guards, and `REFUNDED`/`PARTIALLY_REFUNDED`/`REFUND_PENDING` states. | **Released** | [api PR #165](https://github.com/FORHU/mapanytime-api/pull/165), [PR #166](https://github.com/FORHU/mapanytime-api/pull/166), [PR #167](https://github.com/FORHU/mapanytime-api/pull/167), [PR #177](https://github.com/FORHU/mapanytime-api/pull/177) |
| `FEE-1`–`FEE-4`, `FEE-6`–`FEE-8` | Versioned effective-dated `PricingConfigurations`, scoped `PricingComponents`, commission on goods subtotal only, grossed-up gateway fee pass-through, contracted provider rates (`QRPH`/`GRAB_PAY` deactivated until contracted), admin pricing CRUD/activation UI, and `PricingEngineService` as sole engine. | **Released** | `PricingEngineService`, [web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99), [api PR #185](https://github.com/FORHU/mapanytime-api/pull/185) |
| `FEE-5` | Server-side fee payer policy (`BUYER`, `SELLER`, `PLATFORM`, `SHARED`). | **Proposed** (Admin UI) / **Released** (Engine) | Engine supports all four; admin selector to override `BUYER` default proposed (`F20`) |
| `VAT-1`–`VAT-5` | Platform collection, calculation, and remittance of 12% VAT. | **Rejected** | Retired 2026-08-20; sellers are responsible for their own BIR VAT compliance |
| `LED-1`–`LED-5` | Immutable `OrderCharges` rows, frozen order fee rates, seller settlement creation on order completion with 7-day hold, hourly maturation cron into batched `Payouts`, and end-to-end order → payment → settlement → payout reconciliation. | **Released** | `OrderCharges`, `SettlementService`, `PayoutService`, `PaymentReconciliationJob` |

### 3.7 Promotions, Advertising & Tri-Domain Economic System (`PRM`, `ADS`, `AGT`, `ECO`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `PRM-1`–`PRM-4` | Promotion funding attribution (`SELLER`, `PLATFORM`, `SHARED`), item-level percentage/BOGO/flash discounts, `DISCOUNT` ledger rows, and MapPoints voucher redemption. | **Released** | `order.service.bogo.test.ts`, `PROMOTION_FUNDING` |
| `ADS-1`–`ADS-5` | Merchant ad campaigns, server-derived impression/click/order attribution (`F13`), per-ad ROAS analytics, proximity resolution, and `MarketingWallet` billing. | **Released** | `MerchantAds`, `/v1/marketing-wallet` ([api #159](https://github.com/FORHU/mapanytime-api/issues/159)) |
| `AGT-1`–`AGT-4` | Agent seller registration, recruitment pipeline tracking, real-money sales commission (`AgentCommissionAccount`), 7-day maturation, and bank/GCash payout requests (`AgentPayouts`). | **Released** | `/v1/agent/*` ([api #172](https://github.com/FORHU/mapanytime-api/issues/172), [PR #173](https://github.com/FORHU/mapanytime-api/pull/173)) |
| `ECO-1`–`ECO-10` | Buyer `RewardWallet` (1 pt per ₱100 subtotal, 100 pts = ₱10 up to 20% max, 12-month rolling expiry), `SellerCampaigns` ledger, `AgentCommissionAccount` ledger, atomic multi-ledger completion in `OrderService.completeOrder`, proportional reversals on refund/cancel, concurrency-safe point spending, and dynamic `RewardConfigurations` / `AgentCommissionConfigurations`. | **Released** | `/v1/rewards`, `/v1/seller-campaigns` ([api PR #171](https://github.com/FORHU/mapanytime-api/pull/171)), `/v1/agent/commission` ([api PR #173](https://github.com/FORHU/mapanytime-api/pull/173)) |
| `ECO-11` | Scheduled wallet and commission balance vs. ledger sum (`SUM(amount)`) reconciliation cron. | **Proposed** | Payment reconciliation sweeper active ([api PR #165](https://github.com/FORHU/mapanytime-api/pull/165)); wallet sum check optional |

### 3.8 Notifications, Analytics, Admin & Platform Operations (`NTF`, `ANL`, `ADM`, `PLT`)

| ID | Requirement | Lifecycle Status | Implementation Reference |
| :--- | :--- | :--- | :--- |
| `NTF-1`–`NTF-2` | Real-time Socket.IO payment/order notifications and persistent in-app notification feed with unread counts and mark-read actions. | **Released** | `notification.route.ts` ([api #174](https://github.com/FORHU/mapanytime-api/issues/174), [PR #175](https://github.com/FORHU/mapanytime-api/pull/175)) |
| `NTF-3` | Off-request-path transactional email via SQS (`email.consumer.ts`). | **Approved** (Blocked on provider choice) | Consumer built; awaits mail provider selection ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)) |
| `NTF-4` | Mobile push notifications (FCM/APNs). | **Approved** | Queued in P4 (`MASTER_EXECUTION_PLAN.md` §54) |
| `ANL-1`–`ANL-7` | Batched event ingestion, seller/admin analytics, 1-hour session view deduplication, daily store/product rollups, and rule-based popularity/trending/conversion rankings & recommendations. | **Released** | [api #157](https://github.com/FORHU/mapanytime-api/issues/157) ([PR #158](https://github.com/FORHU/mapanytime-api/pull/158)), [api #180](https://github.com/FORHU/mapanytime-api/issues/180) ([PR #181](https://github.com/FORHU/mapanytime-api/pull/181)) |
| `ADM-1`–`ADM-3`, `ADM-5`–`ADM-6` | Unified store/property approvals queue, user/role/permission management, live category tree management, mobile forced-update release gate (`AppRelease`), and single admin home in `mapanytime-market-web`. | **Released** | [web #87](https://github.com/FORHU/mapanytime-market-web/issues/87), [web PR #99](https://github.com/FORHU/mapanytime-market-web/pull/99) |
| `ADM-4` | Privileged actions are audit-logged and inspectable by admins. | **Approved** | `AuditLogs` model & `audit.service.ts` active; dedicated consumer & web audit UI queued in P4 |
| `PLT-1`–`PLT-10` | Enforced controller → service → repository boundaries, correlation IDs, AWS SNS+SQS event bus, Redis caching/rate-limiting, graceful shutdown, CORS allowlist, daily maintenance pruning, CI gates, Swagger docs, and staging/prod container isolation. | **Released** | [api #127](https://github.com/FORHU/mapanytime-api/issues/127), [api PR #183](https://github.com/FORHU/mapanytime-api/pull/183), [api PR #185](https://github.com/FORHU/mapanytime-api/pull/185) |
| `PLT-11` | Optimized product imagery delivery pipeline (`next/image` + S3/CDN). | **Approved** | Queued in P4 (`MASTER_EXECUTION_PLAN.md` §54) |

---

## 4. Non-Negotiable Business & Financial Invariants

From `mapanytime-api/docs/specs/MASTER_EXECUTION_PLAN.md` (§55):

1. **No Platform VAT:** MapAnytime does not charge, hold, or remit VAT; seller tax compliance belongs to the seller.
2. **Single Pricing Authority:** `PricingEngineService` calculates all subtotals, discounts, commissions, gateway fees, and net settlements.
3. **Server-Resolved Fee Payer:** Clients never calculate totals or choose the fee payer.
4. **Frozen Historical Rates:** Order creation snapshots all fee rates and totals onto the order record.
5. **15-Minute Inventory Reservation TTL:** Stock reservations automatically release after 15 minutes if unpaid.
6. **Single-Store Checkout:** Each cart and order is scoped to a single store.
7. **Authoritative Webhooks & Provider-Backed Refunds:** Payment completion and refunds require payment-provider confirmation.
8. **Append-Only Immutable Ledgers:** Financial records are never deleted; cancellations and refunds write explicit negative reversal rows (`-REVERSAL`, `-COMMISSION_REVERSAL`).
9. **7-Day Settlement & Commission Hold:** Seller settlements and agent commissions mature 7 days after order completion before becoming eligible for payout.
