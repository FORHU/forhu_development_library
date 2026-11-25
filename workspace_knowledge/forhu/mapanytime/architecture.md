---
title: MapAnytime Architecture Overview
status: active
updated: 2026-11-12
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime Architecture Overview

Saved in `workspace_knowledge/forhu/mapanytime/architecture.md`.  
High-level architectural overview and registry of feature-level deliverables for the MapAnytime platform. Detailed system specifications live in `active_workspace/mapanytime-api/docs/specs/MAPANYTIME_SYSTEM_ARCHITECTURE_AND_SPECS.md`.

---

## 1. System Topology

MapAnytime operates as a multi-client, API-centric marketplace architecture:
- **`mapanytime-api`:** Express 4 + TypeScript single authority backend process and background worker process running from a unified container image. Owns data persistence (PostgreSQL via Prisma), cache & rate limiting (Redis), AWS SNS/SQS event bus, and payments.
- **`mapanytime-market-web`:** Next.js 15 + React 19 web application serving merchants (store management, inventory), recruiter agents (commission tracking), and administrators (invitations, settlements, audit logs).
- **`mapanytime-market-app`:** Flutter buyer mobile application handling geolocation store discovery, real-time map browsing, product reservations, and pickup checkout.

---

## 2. Core Architectural Principles

1. **Single Source of Financial Truth:** All pricing, fee computations, commission rules, and settlement maturation are computed exclusively by `PricingEngineService` in `mapanytime-api`. Frontends never compute prices or fees independently.
2. **Immutable Append-Only Ledgers:** Financial transactions, loyalty point rewards, seller campaign payouts, agent recruiter commissions, and administrative audit logs are written to immutable, append-only database tables.
3. **No Over-Engineering:** Solutions prioritize simplicity, direct Prisma queries, explicit TypeScript typing, and standard REST/HTTP patterns over speculative abstractions.
4. **Isolated Feature Deliverables:** To prevent Git merge collisions and keep global documentation lightweight, feature-specific architecture and step-by-step execution plans are modularized into dedicated per-developer packages under `deliverables/<developer>/YYYY-MM-DD-<name>/`.

---

## 3. Deliverables & Feature Architecture

Index of scoped feature architectures and technical specifications:

| Deliverable | Date | Developer | Scope | Architecture & Roadmap |
| :--- | :--- | :--- | :--- | :--- |
| **Admin Audit Log (MA-10, MA-11)** | 2026-11-12 | `rmValdez` | `mapanytime-api`, `mapanytime-market-web` | [architecture.md](deliverables/rmValdez/2026-11-12-platform-audit-logging/architecture.md) |
| **Production Pre-Deploy & Cloud Infrastructure (MA-12–MA-15)** | 2026-11-13 | `rmValdez` | `mapanytime-api` | [architecture.md](deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/architecture.md) |
| **Mobile Physical Device QA & Runtime Hardening (MA-6–MA-9)** | 2026-11-25 | `rmValdez` | `mapanytime-market-app` | [architecture.md](deliverables/rmValdez/2026-11-25-mobile-device-qa/architecture.md) |

---

## 4. Related Specifications

- Master Execution Plan: `mapanytime-api/docs/specs/MASTER_EXECUTION_PLAN.md`
- Economic & Payment Spec: `mapanytime-api/docs/specs/ECONOMIC_AND_PAYMENT_SYSTEM_IMPLEMENTATION_SPEC.md`
- Requirements Register: `mapanytime-api/docs/specs/REQUIREMENTS.md`
- System Architecture & Specs: `mapanytime-api/docs/specs/MAPANYTIME_SYSTEM_ARCHITECTURE_AND_SPECS.md`

