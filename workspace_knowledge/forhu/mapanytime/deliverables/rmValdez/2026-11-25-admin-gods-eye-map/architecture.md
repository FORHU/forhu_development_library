# Architecture Design: Web Admin Realtime God's Eye Vehicle Map Overlay

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Target Repository:** `mapanytime-market-web`  
**Issue:** [FORHU/mapanytime-market-web#115](https://github.com/FORHU/mapanytime-market-web/issues/115) (`feat(admin): realtime God's Eye vehicle map overlay with breadcrumb trails`)  
**Project Board:** [Board #32 (MapAnytime)](https://github.com/orgs/FORHU/projects/32)

---

## 1. Context & Motivation

In MapAnytime, the mobility subsystem manages vehicle fleets (Jeepneys, Tricycles, Taxis) streaming GPS fixes into `mapanytime-api`. In the mobile app, users can view nearby vehicles via God's Eye. However, platform administrators and dispatchers operating on the web console (`mapanytime-market-web`) previously had no visual interface to view the live fleet on a map.

This feature introduces the **Admin God's Eye Fleet Map** (`/admin/fleet`), rendering:
1. Live vehicle pins with vehicle type markers and heading orientation.
2. Real-time location updates via Socket.IO events (`vehicle:moved`, `vehicle:removed`).
3. Historical breadcrumb route trails queried from `GET /api/v1/mobility/vehicles/:id/trail`.
4. Vehicle inspector drawer displaying speed, accuracy, driver, plate number, and status.

---

## 2. Technical Design

### 2.1 API Client Layer (`src/features/mobility/api/mobility.api.ts`)
- `getLiveVehicles(bounds)`: calls `GET /api/v1/mobility/vehicles/live` with viewport bounding box (`north`, `south`, `east`, `west`).
- `getVehicleTypes()`: calls `GET /api/v1/mobility/vehicle-types`.
- `getVehicleTrail(vehicleId, options)`: calls `GET /api/v1/mobility/vehicles/:id/trail` with `limit`, `since`, and `until`.

### 2.2 Realtime Socket.IO Integration (`useVehicleTracking`)
- Utilizes `acquireSocket()` and `releaseSocket()` from `@/shared/lib/socket`.
- Listens to:
  - `vehicle:moved`: updates existing vehicle coordinates in local store or adds newly tracked vehicle.
  - `vehicle:removed`: removes vehicle marker from live view when timed out or stopped.
- Automatically joins spatial grid cells if cellular fan-out is enabled, or maintains viewport filtered state.

### 2.3 Mapbox Layering & Markers (`GodsEyeMap.tsx`)
- GeoJSON Point source for active vehicles with dynamic symbol/circle styling and heading rotation.
- Selected vehicle polyline GeoJSON source rendering historical breadcrumb trails.
- Interactive click handler on vehicle markers opening the vehicle inspector panel.

---

## 3. Project Collision Analysis

| Repository | Affected? | Details |
| :--- | :--- | :--- |
| `mapanytime-market-web` | **Yes** | New feature under `src/features/mobility/`, admin route `/admin/fleet`, sidebar navigation. |
| `mapanytime-api` | **No** | Consumes existing endpoints `/v1/mobility/vehicles/live` and `/v1/mobility/vehicles/:id/trail`. |
| `mapanytime-market-app` | **No** | Independent client implementation. |
