---
title: Database Architecture, Booking Ownership & API Modernization
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Database Architecture, Booking Ownership & API Modernization

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapestgo-api-v2/tasks/rmValdez/api-modernization-and-booking-integrity.md`.

## Status and resume point

- **State:** planned
- **Done so far:**
  - Audited `cheapestgo-api-v2` architecture, 70+ Prisma models, and 4-tier layer hierarchy (rmValdez, 2026-11-05)
  - Authored comprehensive system architecture document with Mermaid diagrams and layer contracts in [architecture.md](../../../architecture.md) (rmValdez, 2026-11-05)
  - Authored ADR-0001 (Database Architecture & Booking Integrity) in [decisions/0001-database-architecture-and-booking-integrity.md](../../../decisions/0001-database-architecture-and-booking-integrity.md) (rmValdez, 2026-11-05)
  - Evaluated `node-betterAuth-postg-tempalte` reference architecture for multi-client Better Auth (cookies + Bearer plugin) and background worker offloading (rmValdez, 2026-11-05)
  - Authored 6-phase implementation plan in [requirements/api-modernization-and-booking-integrity-plan.md](../../../requirements/api-modernization-and-booking-integrity-plan.md) (rmValdez, 2026-11-05)
- **Next steps:**
  1. Pull live PostgreSQL schema or model `golf_bookings` into `prisma/schema.prisma`
  2. Refactor `GolfBookingsRepository` from raw SQL strings to typed Prisma operations with concurrency locking
  3. Run `pnpm run db:generate`, `pnpm run type-check`, and `pnpm run test` in `cheapestgo-api-v2`
  4. Consolidate booking ownership: make `hotel_bookings` authoritative write model and aggregate across verticals in `BookingsRepository`
  5. Implement two-phase capture state machine for payments and automated supplier failure refunds
  6. Port Better Auth with `bearer()` plugin to support both Next.js 15 cookies and Flutter mobile Bearer tokens
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapestgo-api-v2`: `staging` (working tree clean)
- **Issues:** none
- **Blockers and open questions:** None
- **Last verified:** 2026-11-05

## Objective

Strengthen database integrity, resolve schema-database drift (`golf_bookings`), establish single authoritative booking ownership per travel product, implement resilient financial workflows (two-phase capture with automated void/refund), and modernize identity handling across web and mobile clients via Better Auth.

## Affected repositories

- `cheapestgo-api-v2`: Prisma schema, repositories, booking lifecycle services, Stripe webhook handlers, Better Auth migration, worker process.
- `cheapest-go-mobile`: Live endpoint integration, Bearer session token authentication.

## Requirements

- **In scope:**
  - Synchronize `schema.prisma` with live PostgreSQL database (resolving `golf_bookings`).
  - Refactor `GolfBookingsRepository` to typed Prisma queries.
  - Establish `hotel_bookings`, `flight_bookings`, and `golf_bookings` as sole product authorities.
  - Implement two-phase Stripe authorization holds and automated supplier decline voids/refunds.
  - Replace Lucia v3 with Better Auth (`bearer()` plugin enabled).
  - Offload heavy tasks (sweepers, PDF generation, emails) to `worker.ts`.
- **Out of scope:**
  - Full rewrite of working provider integrations (TravelgateX, Duffel, Mystifly remain intact).
  - Breaking changes to mobile API response formats during ongoing v1-to-v2 migration.

## Acceptance criteria

1. `prisma validate` and `prisma generate` succeed without errors.
2. `GolfBookingsRepository` uses typed Prisma queries without raw SQL strings while preserving atomic concurrency locks.
3. Zero orphaned or conflicting booking records between `bookings`, `hotel_bookings`, and `unified_bookings`.
4. Supplier declines or timeouts automatically trigger Stripe authorization release or immediate refund.
5. Unified authentication middleware accepts both Next.js session cookies and mobile Bearer tokens.
6. 100% test pass rate across `cheapestgo-api-v2` and `cheapest-go-mobile`.

## Testing requirements

- `pnpm run type-check` in `cheapestgo-api-v2`.
- `vitest run` unit and integration test suite.
- Mobile client smoke test on Android physical device.
