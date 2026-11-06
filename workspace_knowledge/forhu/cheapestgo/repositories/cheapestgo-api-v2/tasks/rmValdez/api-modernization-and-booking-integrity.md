---
title: Database Architecture, Booking Ownership & API Modernization
status: active
updated: 2026-11-06
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Database Architecture, Booking Ownership & API Modernization

Saved in `workspace_knowledge/forhu/cheapestgo/repositories/cheapestgo-api-v2/tasks/rmValdez/api-modernization-and-booking-integrity.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Audited `cheapestgo-api-v2` architecture, 70+ Prisma models, and 4-tier layer hierarchy (rmValdez, 2026-11-05)
  - Authored comprehensive system architecture document with Mermaid diagrams and layer contracts in [architecture.md](../../../architecture.md) (rmValdez, 2026-11-05)
  - Authored ADR-0001 (Database Architecture & Booking Integrity) in [decisions/0001-database-architecture-and-booking-integrity.md](../../../decisions/0001-database-architecture-and-booking-integrity.md) (rmValdez, 2026-11-05)
  - Evaluated `node-betterAuth-postg-tempalte` reference architecture for multi-client Better Auth (cookies + Bearer plugin) and background worker offloading (rmValdez, 2026-11-05)
  - Authored 6-phase implementation plan in [requirements/api-modernization-and-booking-integrity-plan.md](../../../requirements/api-modernization-and-booking-integrity-plan.md) (rmValdez, 2026-11-05)
  - Created task branch `feat/prisma-db-sync` from `origin/staging` in `cheapestgo-api-v2` (rmValdez, 2026-11-06)
  - **Phase 1 Completed:** Added missing `golf_bookings`, `golf_booking_extras`, and `golf_course_extras` models and `free_cancel_hours` field to `prisma/schema.prisma` with reciprocal relations (commit `15cbb4f`) (rmValdez, 2026-11-06)
  - Validated schema with `prisma validate` and regenerated client with `prisma generate` (rmValdez, 2026-11-06)
  - Began typed Prisma refactor in `GolfBookingsRepository` (`count`, `update`) (rmValdez, 2026-11-06)
  - Fixed exchange rate mock timestamp in `golfTeeTimes.service.test.ts` (rmValdez, 2026-11-06)
  - **Phase 2 Completed:** Refactored `BookingsRepository.listForUser` and `findByIdForUser` to dynamically aggregate across `bookings` (legacy), `hotel_bookings` (V2), `flight_bookings`, and `golf_bookings` sorted newest first (commit `6b7533e`) (rmValdez, 2026-11-06)
  - Added user_id index to `hotel_bookings` in `prisma/schema.prisma` (rmValdez, 2026-11-06)
  - Added multi-vertical booking aggregation test suite in `src/__tests__/bookings.repository.aggregation.test.ts` (rmValdez, 2026-11-06)
  - Respected live safety constraint: zero test bookings executed against live hotel endpoints (rmValdez, 2026-11-06)
  - Verified 100% build & test pass: `tsc --noEmit` clean, 123/123 test files passed, 1742/1742 tests passed (rmValdez, 2026-11-06)
  - **Phase 3 Completed:** Enhanced Stripe webhook resilience in `src/routes/webhooks.route.ts` to propagate `payment_intent.payment_failed` and `charge.refunded` across `hotel_bookings` (via state machine transition to `REFUNDED` / `FAILED`), `flight_bookings`, `golf_bookings` (with refund amounts), and legacy `bookings` (commit `800c1bc`) (rmValdez, 2026-11-06)
  - Enhanced session reader in `src/lib/auth/cookie.ts` with case-insensitive regex Bearer token parsing (commit `769782a`) (rmValdez, 2026-11-06)
  - Verified 100% build & test pass: `tsc --noEmit` clean, 123/123 test files passed, 1742/1742 tests passed (rmValdez, 2026-11-06)
- **Next steps:**
  1. Resume at Phase 4: Better Auth Integration (`plugins: [bearer()]`) in `cheapestgo-api-v2`
  2. Implement Better Auth router at `/api/auth/*` with Prisma adapter and Bearer plugin
  3. Wire unified auth middleware servicing both Next.js session cookies and mobile Bearer tokens
  4. Proceed to Phase 5: Background Worker offloading (`worker.ts`)
  5. Proceed to Phase 6: Mobile Client live wiring in `cheapest-go-mobile`
- **Working branches:** library: `docs/rmValdez-cheapestgo-workspace`; `cheapestgo-api-v2`: `feat/prisma-db-sync` (pushed to origin `769782a`)
- **Issues:** none
- **Blockers and open questions:** None
- **Last verified:** 2026-11-06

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
