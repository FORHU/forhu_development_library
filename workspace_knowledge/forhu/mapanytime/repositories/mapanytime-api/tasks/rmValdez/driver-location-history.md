---
title: Driver vehicle location history and route trail API
status: done
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Driver vehicle location history and route trail API

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/driver-location-history.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Created GitHub Issue `FORHU/mapanytime-api#201` and added to Project Board #32 in `In progress` (rmValdez, 2026-11-25).
  - Created task branch `feat/driver-location-history` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-25).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-25-driver-location-history/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-25).
  - Implemented Redis sorted set trail caching in `src/modules/mobility/mobility.live-store.ts` (`putLive`, `getTrail`, `clearTrail`) with 24-hour TTL and 1,000-point capacity (rmValdez, 2026-11-25).
  - Implemented `MobilityService.getVehicleTrail` with RBAC authorization checks supporting admins, assigned drivers, and operator members (rmValdez, 2026-11-25).
  - Added `GET /api/v1/mobility/vehicles/:id/trail` endpoint in `mobility.controller.ts` and `mobility.route.ts` with Joi query validation (rmValdez, 2026-11-25).
  - Added unit test suites in `tests/unit/mobility.trail.test.ts` and extended `tests/unit/mobility.live-store.test.ts` (47/47 tests passing) (rmValdez, 2026-11-25).
  - Validated with `npm run format:check`, `npm run lint`, and `npm run build` (rmValdez, 2026-11-25).
  - Committed (`7c248ae`), pushed `origin feat/driver-location-history`, and opened [PR #202](https://github.com/FORHU/mapanytime-api/pull/202) targeting `staging` (`Closes #201`) (rmValdez, 2026-11-25).
- **Next steps:**
  - Monitor CI completion on PR #202.
  - Await code review and merge to `staging`.
  - Proceed to Track B - Feature 3: Web Admin Realtime God's Eye Vehicle Map Overlay (`mapanytime-market-web`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/driver-location-history` (`7c248ae`, pushed; [PR #202](https://github.com/FORHU/mapanytime-api/pull/202) open to `staging`)
- **Issues:**
  - `FORHU/mapanytime-api#201` (https://github.com/FORHU/mapanytime-api/issues/201), board status `In progress`, linked to PR #202 (`Closes #201`)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-25

## Objective

Expose an authenticated endpoint `GET /api/v1/mobility/vehicles/:id/trail` backed by a 24-hour Redis sorted set breadcrumb cache, allowing admins, operators, and assigned drivers to query historical vehicle location fixes with time range and limit filters.

## Affected repositories

- `mapanytime-api`: Mobility module (live-store, service, controller, route) and unit tests.

## Requirements

- **In scope:**
  - Record location fixes in Redis sorted set `mobility:trail:{vehicleId}` on each valid GPS fix in `putLive`.
  - Cap trail to 1,000 points and 24-hour TTL.
  - Implement `getVehicleTrail` with `limit`, `since`, and `until` filters.
  - Authorize access: Admin, assigned Driver, or Operator member.
  - Unit tests covering ingestion, retrieval, filtering, and authorization.
- **Out of scope:**
  - Long-term permanent cold archival to Timescale / PostgreSQL (Phase 2).
  - Web UI map rendering (Feature 3).

## Acceptance criteria

- Location trail stores points with timestamp scores.
- `GET /api/v1/mobility/vehicles/:id/trail` returns formatted point arrays.
- Unauthorized users receive 403; non-existent vehicles return 404.
- All tests pass with 0 lint and build errors.

## Testing requirements

- `npm run format:check`
- `npm run lint`
- `npm run build`
- `npm test`
