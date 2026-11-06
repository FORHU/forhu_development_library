---
title: CheapestGo
status: draft
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-11-05
---

# CheapestGo

## Overview

- **Purpose:** Travel booking platform (hotels + flights) with AI personalization.
- **Main features:** Pending.
- **Intended users:** Pending.
- **Goals and constraints:** V2 app (`cheapestgo-app-v2`) is being brought to functional
  parity with a prior V1 frontend (`cheapest-go-app`, not registered in this project — not
  in use) through a "Feature Port," while keeping its own independent design. `cheapestgo-api-v2`
  owns all V2 domain logic; `cheapestgo-app-v2` holds none.

## Technology stack

Use verified information. Mark uncertain items as Pending. Planned items are never described as
existing functionality.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend (Web) | Next.js 15, React 18, Tailwind, next-intl (`cheapestgo-app-v2`) | |
| Frontend (Mobile) | Flutter 3.44.2 with 3-Tier FAOS architecture (`lib/app`, `lib/features`, `lib/shared`) | |
| Backend | Express + TypeScript (`cheapestgo-api-v2`) | |
| Database | PostgreSQL via Prisma | |
| Infrastructure | Docker, EC2 (`cheapestgo-api-v2`); EAS Build (`cheapest-go-mobile`) | |
| Authentication | Lucia v3 session auth | |
| AI services | ChatWonder AI (`forhu.ai` WebSocket + REST) planned for Phase 2 | Phase 2 / 3 |

## Repositories

This table is the project's repository registry. One row per repository; register only
verified names and URLs. Clones live in `active_workspace/<repository>/`.

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [cheapestgo-api-v2](repositories/cheapestgo-api-v2/README.md) | https://github.com/FORHU/cheapestgo-api-v2.git | API — Express/TypeScript/Prisma backend owning all V2 domain logic (auth, bookings, flights, hotels, golf) | PostgreSQL |
| cheapestgo-app-v2 | https://github.com/FORHU/cheapestgo-app-v2.git | Web — Next.js 15 frontend, feature-based structure, owns its own design | cheapestgo-api-v2 |
| [cheapest-go-mobile](repositories/cheapest-go-mobile/README.md) | https://github.com/FORHU/cheapest-go-mobile.git | Mobile — Flutter 3-Tier FAOS app on `staging` | Web API (`cheapestgo-api-v2`) |
| [cheapest-go-app](repositories/cheapest-go-app/README.md) | https://github.com/FORHU/cheapest-go-app.git | Reference — Live V1 Next.js web application (read-only reference for UI, workflows, and schemas) | PostgreSQL, TravelgateX, Stripe |

All three repositories branch feature work from `staging` (confirmed via each repo's CI
workflow, which gates every push and pull request toward `staging`) and merge to `main`.
None has an `AGENTS.md` or `CLAUDE.md`.

## Issue tracking

The GitHub Project board where this project's issues are tracked, used by `/create-issue`,
`/start-task`, and checkpoints.

- **Board:** FORHU project 17, https://github.com/orgs/FORHU/projects/17
- **Status mapping:** planned → `Todo`; in progress → `In progress`; done → `Done`
- **Default repository for new issues:** `cheapest-go-mobile`

## Architecture summary

Documented in detail in [architecture.md](architecture.md). `cheapestgo-api-v2` serves as the centralized domain backend across web and mobile clients, following a strict 4-tier layer contract:
$$\text{Route} \longrightarrow \text{Controller} \longrightarrow \text{Service} \longrightarrow \text{Repository} \longrightarrow \text{Provider Client}$$
Currently implemented and verified for Hotels (TravelgateX), Flights (Duffel/Mystifly), Golf (Curated courses & tee-time holds), Unified Bookings, and Lucia/Redis authentication. Database access uses PostgreSQL with Prisma ORM, financial decimal precision, and atomic SQL concurrency locks.

## Constraints and conventions

- Feature branches: `feat/*`, opened from `staging`, PR target `staging`.
- `cheapestgo-api-v2` CI mirrors a prior V1 repo's CI (type check, test, lint, build; plus
  a Prisma step).
- `cheapestgo-app-v2` CI mirrors the same pattern using pnpm instead of npm.
- `cheapest-go-mobile` CI uses subosito/flutter-action, validate_architecture.dart, flutter analyze, and flutter test.

## Team

| GitHub login | Name | Role | Since |
|---|---|---|---|
| rmValdez | Reign Mark Valdez | Full Stack Mobile & Web Developer | 2026-10-29 |

## Related references

- Shared knowledge:
- Related projects:
- Requirements:
  - [API Modernization & Booking Integrity Implementation Plan](requirements/api-modernization-and-booking-integrity-plan.md)
- Decisions:
  - [0001 — Database architecture and booking integrity recommendation](decisions/0001-database-architecture-and-booking-integrity.md)
- Tasks:
  - [cheapestgo-api-v2: Database Architecture, Booking Ownership & API Modernization](repositories/cheapestgo-api-v2/tasks/rmValdez/api-modernization-and-booking-integrity.md)
  - [cheapest-go-mobile: Flutter FAOS Migration](repositories/cheapest-go-mobile/tasks/rmValdez/flutter-faos-migration.md)
  - [cheapest-go-mobile: Interactive 2D/3D Map with Airport Hubs and In-Flight Tracker](repositories/cheapest-go-mobile/tasks/rmValdez/map-hub-and-flight-tracker.md)
  - [cheapest-go-mobile: Native Mapbox 3D Globe and 2D Engine Integration](repositories/cheapest-go-mobile/tasks/rmValdez/mapbox-globe-engine-integration.md)

## Current status

- **Status:** active
- **Blockers:** None known.
- **Current priorities:** Mobile v2 redesign, Map v2, Track my flight, and Presentation polish done and merged into `staging`. Phase 1 live catalog browsing (cheapest-go-mobile#22 / [PR #30](https://github.com/FORHU/cheapest-go-mobile/pull/30)) and Phase 2 checkout rate lock & revalidation (cheapest-go-mobile#31 / [PR #32](https://github.com/FORHU/cheapest-go-mobile/pull/32)) completed and merged into `staging`. Standalone production presentation APK verified on hardware. Next priority is Phase 3 booking confirmation lifecycle and payment synchronization.
