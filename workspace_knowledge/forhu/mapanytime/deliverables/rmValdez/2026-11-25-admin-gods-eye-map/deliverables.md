# Deliverables: Web Admin Realtime God's Eye Vehicle Map Overlay

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Target:** `active_workspace/mapanytime-market-web` (`feat/admin-gods-eye-map`)  
**Issue:** [FORHU/mapanytime-market-web#115](https://github.com/FORHU/mapanytime-market-web/issues/115)  
**Pull Request:** [FORHU/mapanytime-market-web#116](https://github.com/FORHU/mapanytime-market-web/pull/116)  
**Status:** Completed (Verified)  

---

## 1. Deliverables Checklist

| ID | Component | Description | Status | Verification Detail |
| :--- | :--- | :--- | :--- | :--- |
| **D1** | **Mobility API Client** | Create `src/features/mobility/api/mobility.client.ts` with typed methods for live vehicles, types, and trails. | **DONE** | Validated with Zod contracts against `GET /api/v1/mobility/vehicles/live` and `/vehicles/:id/trail`. |
| **D2** | **Socket.IO Realtime Hook** | Implement `useGodsEye` hook subscribing to `vehicle:moved` and `vehicle:removed` events. | **DONE** | Uses shared `acquireSocket` with clean cleanup on unmount and ref-counted teardown. |
| **D3** | **Fleet Map Page & Mapbox Component** | Implement `/admin/fleet` page, `GodsEyeMap`, vehicle markers, and breadcrumb route trail rendering. | **DONE** | Mapbox GL rendering with dynamic heading orientation, speed badges, and GeoJSON polyline layers. |
| **D4** | **Sidebar & Navigation** | Add "Fleet God's Eye" to Operations menu in `AdminSidebar.tsx`. | **DONE** | Accessible to `ADMIN` role with active navigation highlight. |
| **D5** | **Unit Tests & CI Verification** | Add Vitest unit test suites covering API client, store, and component rendering. | **DONE** | 52 test files, 410 tests passing; ESLint and `tsc` verified 100% green; PR #116 created to `staging`. |

---

## 2. Verification Criteria

- Live vehicles render on Mapbox map when within viewport bounds.
- Incoming Socket.IO `vehicle:moved` events update positions seamlessly.
- Selecting a vehicle highlights it and draws its 24-hour historical breadcrumb polyline trail.
- Unit tests pass with zero type errors.
