---
title: MapAnytime
status: active
updated: 2026-11-10
updated_by: [rmValdez]
---

# MapAnytime

## Overview

- **Purpose:** Hyperlocal, pickup-only marketplace for the Philippines. Buyers find stores on a live map, reserve stock, and pay through a gateway or in cash at pickup (API `README.md`).
- **Main features:** Live store map (Mapbox) with distance and sponsored pins, single-store reservation & checkout, multi-gateway payments (Stripe, Xendit, PayMongo, cash), buyer product/store reviews & wishlists, tri-domain economic ledger (seller settlements, buyer loyalty rewards, seller incentive campaigns, agent recruiter commissions), analytics with view deduplication and daily rollups, and web admin/seller/agent portal. Detailed specs and the findings register (F-ids) live in the API's `docs/specs/`.
- **Intended users:** Buyers (Flutter app); sellers, admins, and agents (web portal, the only admin frontend).
- **Goals and constraints:** Single source of financial truth (`PricingEngineService`), append-only immutable ledgers, no VAT charged by platform, 15-minute inventory reservation TTL, 7-day settlement/commission holding period.

## Technology stack

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend | Next.js 15 + React 19, Tailwind, TanStack Query, Zustand, Mapbox GL (web); Flutter, Riverpod, go_router, Dio, Mapbox Maps (mobile) | Pending |
| Backend | Express 4 + TypeScript, Joi, Socket.IO (Redis adapter), separate worker process (node-cron, SQS consumers) | Pending |
| Database | PostgreSQL via Prisma 6; Redis for carts, idempotency, rate limits, locks | Pending |
| Infrastructure | AWS: SNS/SQS events, S3 (MinIO locally), Docker image to ECR rolled out over SSM | Pending |
| Authentication | Better Auth (API, web, and mobile clients); Google and Facebook sign-in on mobile | Pending |
| Payments | Stripe, Xendit, and PayMongo adapters (with dynamic failover and reconciliation sweeper), mock gateway for development, cash | Pending |

## Repositories

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`mapanytime-api`](repositories/mapanytime-api/README.md) | https://github.com/FORHU/mapanytime-api | Backend API, worker, and Prisma schema | |
| [`mapanytime-market-web`](repositories/mapanytime-market-web/README.md) | https://github.com/FORHU/mapanytime-market-web | Next.js seller/admin/agent web portal | API |
| [`mapanytime-market-app`](repositories/mapanytime-market-app/README.md) | https://github.com/FORHU/mapanytime-market-app | Flutter buyer mobile app | API |

Repository guides, commands, and quirks live in each repository's `README.md` above. The former `mapanytime-market-admin` repository was retired (web #87) after its pricing-engine screens were ported into `mapanytime-market-web` (PR #99).

## Issue tracking

- **Board:** `FORHU` project `32` ("MapAnytime"), https://github.com/orgs/FORHU/projects/32. Linked to all three repositories.
- **Status mapping:** planned → `To-Do`; in progress → `In progress`; done → `Done`. `Backlog` is set by people, not agents.
- **Default repository for new issues:** the repository the work belongs to; cross-repo work gets one issue per repository, each linking the others.
- **Per-repository boards:** none open. All three repositories' `CLAUDE.md` files have been updated to reference Project #32 (`mapanytime-api` PR #187, `mapanytime-market-web` PR #105, `mapanytime-market-app` PR #85).

## Architecture summary

The API owns data, auth, payments, events, and realtime; it runs as two processes (API and worker) from one image. The web portal and mobile app are clients of the API. See high-level architecture and feature deliverables index in [`architecture.md`](architecture.md), and full system architecture in API `docs/specs/MAPANYTIME_SYSTEM_ARCHITECTURE_AND_SPECS.md`.

## Constraints and conventions

- **Branching:** `main` is production; `staging` is integration. Task branches start from the latest `staging` and PR into `staging`. `staging` → `main` only when the team decides to deliver.
- **Approval:** the repository owner or team lead approves merges; an agent's judgment is not approval.
- **Deployments:** API deploys to dev on push to `staging`; web deploys to production on push to `main`. Merging is a deployment decision.
- **Findings:** cite findings by F-id (API `docs/specs/FLAGS.md`, `OPEN-FLAGS.md`), never by filename.

## Team

Everyone who works on this project, added by their agent the first time they start a session
here (`AGENTS.md` step 10). The GitHub login is what `created_by`, `updated_by`, and `owner`
use; the name and role come from the developer, never guessed from the login.

| GitHub login | Name | Role | Since |
|---|---|---|---|
| rmValdez | Reign Mark Valdez | Full-stack Developer | 2026-11-09 |

## Project and product management

- **Project Management:** [`Project Management/README.md`](Project%20Management/README.md)
  - Active Weekly Deliverables: [`Project Management/Weekly Deliverables/2026/2026-W46.md`](Project%20Management/Weekly%20Deliverables/2026/2026-W46.md)
  - Active Weekly Task Plan: [`tasks/rmValdez/2026-w46-weekly-tasks.md`](tasks/rmValdez/2026-w46-weekly-tasks.md)
- **Product Management:** [`Product Management/README.md`](Product%20Management/README.md)
  - Product Roadmap: [`Product Management/Product Roadmap.md`](Product%20Management/Product%20Roadmap.md)
  - Product Requirements: [`Product Management/Product Requirements.md`](Product%20Management/Product%20Requirements.md)
  - Feature Planning: [`Product Management/Feature Planning.md`](Product%20Management/Feature%20Planning.md)
  - Product Decisions: [`Product Management/Product Decisions.md`](Product%20Management/Product%20Decisions.md)

## Related references

- Requirements: API `docs/specs/REQUIREMENTS.md`
- Master Execution Plan: API `docs/specs/MASTER_EXECUTION_PLAN.md`
- Immediate Execution Checklist: API `docs/specs/NEXT-SESSION.md`
- Economic & Payment System Spec: API `docs/specs/ECONOMIC_AND_PAYMENT_SYSTEM_IMPLEMENTATION_SPEC.md`
- Stripe Implementation Plan: API `docs/specs/STRIPE_PAYMENT_IMPLEMENTATION_PLAN.md`

## Current status

- **Status:** active (Phases 1–4 / P0–P3 completed on `staging`; product & store reviews `CAT-6`/`STO-6` and board #32 spec alignment PRs open and CI-verified on `staging`).
- **Blockers:** Production AWS event-bus/SSM pre-deploy setup (`mapanytime-api` #115, #116, #134) and mail provider selection (#135).
- **Current priorities:**
  1. Review and merge open `staging` pull requests (`mapanytime-api` #187, `mapanytime-market-web` #105, `mapanytime-market-app` #85).
  2. Physical device verification of runtime hardening and Map Pin → Storefront flow (`mapanytime-market-app` #71).
  3. Production pre-deploy verification and rollout (`mapanytime-api` #115, #116, #134).
  4. Remaining Phase 4 (P4) post-launch features: web admin invite/financial/audit dashboards (`ID-5`, `ADM-4`, `FIN-1`–`FIN-3`) and push notifications (`NTF-4`).
