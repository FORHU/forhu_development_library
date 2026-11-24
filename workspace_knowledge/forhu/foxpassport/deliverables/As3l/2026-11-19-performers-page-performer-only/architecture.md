---
title: Performers page lists non-performer services (app#325) — architecture
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Performers page lists non-performer services (app#325) — architecture

## How it works today

- `src/app/creator-dashboard/performers/page.tsx` passes every service from `getServicesByHostId` to `HostPerformersClient` as `initialServices`.
- `HostPerformersClient` (`src/features/dashboard/components/HostPerformersClient.tsx`) puts all of them in its `services` state. The gigs grid (`filteredServices`) and the stats strip (Total Gigs / Available / Pending / Paused) read that state without a category filter, so catering and staffing show up as gigs.
- `isPerformerService` (`PerformersSection.tsx`, exported from the components barrel) decides what counts as a performer service. Categories: entertainment, photography, videography, dj, live_band, mc. It falls back to performer tags. `HostServicesClient` (Performer Gigs tab) and `HostDashboardClient` already filter with it.

## Change (app only)

- `HostPerformersClient` creates its state as `initialServices.filter(isPerformerService)`. The grid, the stats and `handleStatusChange` all read that state.
- The page and the API stay as they are.

## Collisions and integration

- **app#326** (no performer category in the Studio) is a separate issue. It doesn't touch this file.
- **API, auth, caching:** no change. The dashboard stays dynamic.

```mermaid
flowchart LR
  A[getServicesByHostId: all services] --> B[HostPerformersClient]
  B --> C{isPerformerService?}
  C -- yes --> D[Gigs grid + stats]
  C -- no --> E[Not shown here; still on Services page]
```
