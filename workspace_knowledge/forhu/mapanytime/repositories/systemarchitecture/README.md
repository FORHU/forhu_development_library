---
title: MapAnytime System Architecture & Feature Design
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# MapAnytime System Architecture

Saved in `workspace_knowledge/forhu/mapanytime/repositories/systemarchitecture/README.md`.  
Central architectural design and cross-repository feature blueprint for the MapAnytime multi-vendor marketplace ecosystem.

---

## 1. System Topology & Repository Matrix

MapAnytime operates as a multi-tier, event-driven marketplace platform spanning three production codebases:

```mermaid
flowchart TD
  subgraph Clients["Client Layer"]
    App["Flutter Buyer Mobile App<br/>(mapanytime-market-app)"]
    Web["Next.js 15 Web Portal<br/>(mapanytime-market-web)<br/>Merchants & Administrators"]
  end

  subgraph API["API & Ingestion Layer"]
    Gateway["Express HTTP Gateway & Middleware<br/>(mapanytime-api)"]
    Auth["Better Auth & JWT Engine"]
    Worker["Async Worker & Background Sweepers<br/>(mapanytime-api/worker)"]
  end

  subgraph Storage["Persistence & Infrastructure"]
    PG[(PostgreSQL + PostGIS<br/>Primary Datastore)]
    Redis[(Redis Cache & Rate Limiter<br/>Upstash / Cluster)]
    EventBus[["AWS SNS Topic & SQS Queues<br/>Event-Driven Bus"]]
    S3[("AWS S3 Asset Buckets<br/>Media & Documents")]
  end

  subgraph Gateways["External Payment Gateways"]
    Stripe["Stripe Gateway (Intl Cards)"]
    Xendit["Xendit Gateway (SEA / PH)"]
    PayMongo["PayMongo Gateway (GCash / Maya)"]
  end

  App -->|REST API + Geolocation| Gateway
  Web -->|Server Actions & REST| Gateway
  Gateway --> Auth
  Gateway --> PG
  Gateway --> Redis
  Gateway --> EventBus
  EventBus --> Worker
  Worker --> PG
  Worker --> Redis
  Gateway --> Stripe
  Gateway --> Xendit
  Gateway --> PayMongo
```

### Component Codebases

| Repository | Tech Stack | Role & Scope |
| :--- | :--- | :--- |
| [`mapanytime-api`](../mapanytime-api/README.md) | Node.js, Express, TypeScript, Prisma, Redis, AWS SDK | Central marketplace API, database migrations, authentication, payment failover, and async workers. |
| [`mapanytime-market-web`](../mapanytime-market-web/README.md) | Next.js 15 App Router, TypeScript, Tailwind CSS, Lucide | Merchant storefront management, administrative user invites, financial settlement oversight, and payout tracking. |
| [`mapanytime-market-app`](../mapanytime-market-app/README.md) | Flutter 3.x, Dart, Riverpod / BLoC, Google Maps | Consumer mobile app featuring real-time map pin browsing, storefront navigation, product reviews, and in-app checkout. |

---

## 2. Feature Design Index

The `systemarchitecture/` directory documents the end-to-end architectural designs, data flows, and cross-repo contracts for each major feature:

1. [**Authentication and Identity**](Authentication%20and%20Identity.md)  
   Better Auth integration, JWT token rotation, role hierarchies (`SUPER_ADMIN`, `ADMIN`, `SUPPORT_AGENT`, `DEVELOPER`, `MERCHANT`, `BUYER`), and staff onboarding invitations (`ID-5`, `MA-1`).

2. [**Catalog and Geospatial Storefront**](Catalog%20and%20Geospatial%20Storefront.md)  
   Geospatial bounding box queries, store clustering, `StoreFloatingCard` distance badges, product catalog management, and buyer reviews (`CAT-6`, `STO-6`).

3. [**Multi-Gateway Payments and Settlements**](Multi-Gateway%20Payments%20and%20Settlements.md)  
   Dynamic multi-gateway routing (Stripe, Xendit, PayMongo), 7-day held balance maturation, settlement sweeper, merchant bank payouts, and agent recruiter commission splits (`PAY-1`–`PAY-6`, `FIN-1`–`FIN-3`).

4. [**Loyalty Rewards and Incentives**](Loyalty%20Rewards%20and%20Incentives.md)  
   Buyer loyalty points engine, merchant-funded and platform promotional campaigns, referral rewards, and redemption checkout validation (`LOY-1`–`LOY-3`, `INC-1`–`INC-3`).

5. [**Event Bus and Async Messaging**](Event%20Bus%20and%20Async%20Messaging.md)  
   Distributed event-driven architecture using AWS SNS and SQS, consumer worker pipelines, dead-letter queues (DLQs), and Redis rate limiting (`EVT-1`–`EVT-4`).

---

## 3. Cross-Cutting Design Principles

1. **API Single Source of Truth:** `mapanytime-api` acts as the authoritative domain model. Client applications consume strongly typed contracts and never compute pricing, fees, or settlement schedules locally.
2. **Fail-Safe Payments:** Payment intents transition across idempotent states. Automatic fallback between gateways ensures zero transaction loss during third-party outages.
3. **Auditability & Traceability:** All administrative decisions (invitations, role assignments, settlement releases, commission approvals) write immutable audit entries.
4. **Geospatial Precision:** Mobile map views stream store coordinates within viewable bounding boxes with radial distance caching to minimize map render overhead.
