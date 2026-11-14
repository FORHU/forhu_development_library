---
title: MapAnytime Product Management
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime — Product Management

## Purpose

This directory contains **Product Management** documentation for **MapAnytime**, defining product vision, strategy, roadmap milestones, user and business requirements, feature prioritization, improvement opportunities, and canonical product decisions.

> **Scope Separation:** This folder is strictly independent from [`../Project Management/`](../Project%20Management/README.md). Weekly deliverables, developer coordination, QA test runs, and sprint execution tracking live in `Project Management/`, while product strategy, requirements, feature lifecycle states, and business rationale live here.

---

## Directory Structure

```text
Product Management/
├── README.md
├── Product Roadmap.md
├── Product Requirements.md
├── Feature Planning.md
└── Product Decisions.md
```

| Document | Scope |
| :--- | :--- |
| [`Product Roadmap.md`](Product%20Roadmap.md) | Product vision, strategic pillars, phased milestone sequence, and release status across all domains. |
| [`Product Requirements.md`](Product%20Requirements.md) | Complete product requirements catalog (`ID`, `STO`, `MAP`, `CAT`, `PROP`, `CART`, `INV`, `ORD`, `PAY`, `FEE`, `VAT`, `LED`, `PRM`, `ADS`, `NTF`, `ANL`, `ADM`, `AGT`, `PLT`, `ECO`), user personas, and business rules. |
| [`Feature Planning.md`](Feature%20Planning.md) | Feature lifecycle classification (`Released`, `In-Development`, `Approved`, `Proposed`, `Rejected`), prioritization framework, UX flows, and product improvement opportunities. |
| [`Product Decisions.md`](Product%20Decisions.md) | Record of product, financial, fulfillment, and governance decisions with business rationale and trade-offs. |

---

## Product Vision & Strategy

**MapAnytime** is a hyperlocal, map-first, pickup-only marketplace built for the Philippines.

1. **Map-First Local Discovery:** Buyers open an interactive Mapbox map to discover verified nearby stores and promoted deals within walking or short travel distance, inspect real-time stock, and view store hours and ratings.
2. **Reserve Online, Collect In-Store (Pickup-Only):** Buyers reserve inventory for 15 minutes (`CART-3`), pay online (Stripe, Xendit, PayMongo) or via cash at pickup, and present a digital QR pickup pass (`ORD-7`) at the physical store. Delivery shipping was intentionally cut (`F36`, `ORD-5`) to eliminate last-mile logistics friction and focus on foot-traffic conversion for local merchants.
3. **One Order → One Payment → One Financial Truth:** Every transaction flows through a single authoritative server-side pricing engine (`PricingEngineService`, `FEE-8`) and writes append-only ledger rows (`LED-1`–`LED-5`), ensuring buyer checkout totals, gateway captures, seller settlements, buyer rewards, and agent commissions always reconcile.
4. **Tri-Domain Economic Flywheel (`ECO-1`–`ECO-11`):**
   - **Buyers** earn 1 Reward Point per ₱100 eligible spend (`ECO-2`) and redeem points (100 pts = ₱10, up to 20% of subtotal, `ECO-3`).
   - **Sellers** run targeted promotional campaigns (`ECO-5`) and proximity-based sponsored map pins (`ADS-1`–`ADS-5`).
   - **Agents** onboard local merchants (`AGT-1`–`AGT-2`) and earn real-money commissions on recruited sellers' completed sales after a 7-day maturation period (`AGT-3`–`AGT-4`, `ECO-6`).

---

## Feature Lifecycle Status Definitions

All features and requirements across `Product Management/` use five explicit lifecycle states:

| Lifecycle Status | Definition |
| :--- | :--- |
| **Released** (`staging`) | Implemented, verified by automated tests, and merged into the `staging` integration environment (or ready in CI-verified PRs #187 / #105 / #85). |
| **In-Development** | Actively being wired or verified on an open task branch or device verification pass. |
| **Approved** | Approved in the Master Execution Plan (`MASTER_EXECUTION_PLAN.md`) and queued for implementation. |
| **Proposed** | Identified product improvement opportunity or partial enhancement awaiting prioritization or business sign-off. |
| **Rejected** | Explicitly withdrawn or cut from product scope by business/architectural decision (e.g., platform-collected VAT `VAT-1`–`VAT-5` and shipping/delivery fulfillment `ORD-5`). |

---

## Related Canonical Sources

- **Project Overview:** [`../README.md`](../README.md)
- **API Canonical Specs (Reused & Referenced):**
  - `FORHU/mapanytime-api`: `docs/specs/REQUIREMENTS.md`
  - `FORHU/mapanytime-api`: `docs/specs/MASTER_EXECUTION_PLAN.md`
  - `FORHU/mapanytime-api`: `docs/specs/ECONOMIC_AND_PAYMENT_SYSTEM_IMPLEMENTATION_SPEC.md`
  - `FORHU/mapanytime-api`: `docs/specs/STRIPE_PAYMENT_IMPLEMENTATION_PLAN.md`
- **Project Management Documentation:** [`../Project Management/README.md`](../Project%20Management/README.md)
