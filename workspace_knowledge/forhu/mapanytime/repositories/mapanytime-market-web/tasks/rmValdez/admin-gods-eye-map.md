---
title: Web Admin Realtime God's Eye Vehicle Map Overlay
status: in progress
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Web Admin Realtime God's Eye Vehicle Map Overlay

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-web/tasks/rmValdez/admin-gods-eye-map.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Created GitHub Issue `FORHU/mapanytime-market-web#115` and added to Project Board #32 in `In progress` (rmValdez, 2026-11-25).
  - Created task branch `feat/admin-gods-eye-map` from `origin/staging` in `active_workspace/mapanytime-market-web` (rmValdez, 2026-11-25).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-25-admin-gods-eye-map/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-25).
- **Next steps:**
  - Implement Mobility API client in `src/features/mobility/api/mobility.api.ts`.
  - Implement `useGodsEye` hook in `src/features/mobility/hooks/useGodsEye.ts`.
  - Build `GodsEyeMap` and `VehicleInspector` components.
  - Create `/admin/fleet` page and update `AdminSidebar.tsx`.
  - Add unit test coverage in `src/features/mobility/__tests__/mobility.test.ts`.
  - Validate with `pnpm lint`, `pnpm type-check`, `pnpm test`.
  - Push branch and open PR targeting `staging` (`Closes #115`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-market-web`: `feat/admin-gods-eye-map`
- **Issues:**
  - `FORHU/mapanytime-market-web#115` (https://github.com/FORHU/mapanytime-market-web/issues/115), board status `In progress`
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-25

## Objective

Provide a real-time web admin fleet management and vehicle tracking map console under `/admin/fleet` that connects to the backend Socket.IO tracking stream (`vehicle:moved`, `vehicle:removed`) and displays interactive vehicle markers and 24-hour historical breadcrumb route trails.

## Affected repositories

- `mapanytime-market-web`: Mobility feature, admin navigation, fleet page, unit tests.

## Requirements

- **In scope:**
  - Mobility REST client for live vehicles and trails.
  - Real-time Socket.IO vehicle tracking event listener.
  - Mapbox GL JS map component with vehicle symbol/marker rendering.
  - Breadcrumb polyline trail visualization for selected vehicle.
  - Vehicle inspector details drawer (driver, vehicle type, speed, accuracy, timestamps).
  - Vitest unit tests.
- **Out of scope:**
  - Driver mobile dispatch controls (driver app responsibility).

## Acceptance criteria

- `/admin/fleet` displays full-screen interactive Mapbox map with active vehicle pins.
- Socket.IO updates move vehicle pins in real time.
- Clicking a vehicle displays its details and renders its route trail.
- All lint, type-check, and tests pass.

## Testing requirements

- `pnpm lint`
- `pnpm type-check`
- `pnpm test`
