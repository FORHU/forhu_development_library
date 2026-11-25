# Architecture Design: Driver Location History & Route Trail API

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Target Repository:** `mapanytime-api`  
**Issue:** [FORHU/mapanytime-api#201](https://github.com/FORHU/mapanytime-api/issues/201) (`feat(mobility): driver vehicle location history and route trail API`)  
**Project Board:** [Board #32 (MapAnytime)](https://github.com/orgs/FORHU/projects/32)

---

## 1. Context & Motivation

In the MapAnytime Mobility subsystem, drivers periodically stream high-frequency GPS fixes to `POST /api/v1/mobility/tracking/location`. 

Currently, `src/modules/mobility/mobility.live-store.ts` stores live vehicle locations exclusively in Redis with a 60-second time-to-live (`LIVE_TTL_SECONDS = 60`). Once a vehicle ceases moving or goes offline, all spatial breadcrumb data disappears. 

Administrators, transport operators, and dispatchers need access to recent vehicle route history (trails) for:
- Operational visibility (reviewing completed delivery journeys, route adherence, and stops).
- Dispute resolution (verifying driver presence at delivery drop-off or pickup timestamps).
- Breadcrumb rendering on admin monitoring dashboards (God's Eye map trails).

---

## 2. Technical Architecture

### 2.1 Storage Layer: Redis Sorted Set
To maintain sub-millisecond query latency and avoid excessive write amplification on Postgres, recent location history is maintained in Redis sorted sets:
- **Key Scheme:** `mobility:trail:{vehicleId}`
- **Score:** Timestamp of the fix in epoch milliseconds (`point.ts`).
- **Member:** JSON-serialized compact point payload `{ lat, lng, speed, heading, accuracy, status, ts }`.
- **Retention & Capping:**
  - `EXPIRE mobility:trail:{vehicleId} 86400` (24-hour TTL, refreshed on each fix).
  - Capped to the most recent 1,000 fixes via `ZREMRANGEBYRANK mobility:trail:{vehicleId} 0 -(1000 + 1)` to prevent unbounded memory growth.

### 2.2 Ingestion Integration
In `src/modules/mobility/mobility.live-store.ts`:
- Extend `putLive(point)` to atomically record into `mobility:trail:{point.id}` inside the existing Redis `MULTI` transaction.
- When `removeLive(vehicleId)` or `stopTracking` is called, the live point and GEO index are cleared, but the 24-hour trail key remains intact so route replays are preserved.

### 2.3 API Endpoint
`GET /api/v1/mobility/vehicles/:id/trail`
- **Authentication & RBAC:**
  - `authenticate` required.
  - Allowed for Platform Admins (`requireAdmin`), the assigned Driver (`vehicle.driverUserId === req.user.id`), or an Operator member (`OPERATOR_ADMIN` / `DRIVER` of the vehicle's `operatorId`).
- **Query Parameters:**
  - `limit`: positive integer, default 100, max 1000.
  - `since`: timestamp (epoch ms) — returns fixes recorded at or after this time (`min = since`).
  - `until`: timestamp (epoch ms) — returns fixes recorded at or before this time (`max = until`).
- **Response Format:**
  ```json
  {
    "status": "success",
    "data": {
      "vehicleId": "veh_123",
      "plateNumber": "ABC-1234",
      "typeCode": "JEEPNEY",
      "points": [
        {
          "lat": 16.4023,
          "lng": 120.5960,
          "speed": 22.4,
          "heading": 180,
          "accuracy": 8.5,
          "status": "moving",
          "ts": 1700000000000
        }
      ]
    }
  }
  ```

---

## 3. Project Collision Analysis

| Repository | Affected? | Details |
| :--- | :--- | :--- |
| `mapanytime-api` | **Yes** | `src/modules/mobility/` (controller, service, route, live-store), unit tests. |
| `mapanytime-market-web` | **No** | Web admin God's Eye map will consume this endpoint in Feature 3. |
| `mapanytime-market-app` | **No** | Ingest endpoint remains backwards-compatible; no mobile code changes required. |
