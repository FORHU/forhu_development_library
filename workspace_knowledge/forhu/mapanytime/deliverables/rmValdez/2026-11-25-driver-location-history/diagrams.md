# Diagrams & Stakeholder Guide: Driver Location History & Route Trail API

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Feature:** Driver Location History & Route Trail API (`feat/driver-location-history`)  
**Issue:** [FORHU/mapanytime-api#201](https://github.com/FORHU/mapanytime-api/issues/201)  

---

## 1. Redis Trail Architecture

```mermaid
flowchart TD
    Driver[Driver Mobile GPS Stream] --> API[POST /mobility/tracking/location]
    API --> Ingest[MobilityService.recordLocation]
    
    subgraph Redis Cache & Storage
        Ingest --> LivePoint["mobility:vehicle:{id}<br/>(TTL: 60s)"]
        Ingest --> GeoSet["mobility:geo:vehicles<br/>(GEO Spatial Index)"]
        Ingest --> TrailZSet["mobility:trail:{id}<br/>(Sorted Set, TTL: 24h, Max: 1,000 pts)"]
    end
    
    Viewer[Web Admin / Operator Console] --> TrailAPI["GET /mobility/vehicles/:id/trail<br/>(?since=&until=&limit=)"]
    TrailAPI --> TrailQuery[MobilityService.getVehicleTrail]
    TrailQuery --> TrailZSet
    TrailZSet --> Result[Breadcrumb Trail Polyline Points]
```

---

## 2. Trail Query Sequence & Access Control

```mermaid
sequenceDiagram
    autonumber
    actor Client as Admin / Operator Client
    participant API as mobility.route.ts
    participant Ctrl as MobilityController.getVehicleTrail
    participant Svc as MobilityService.getVehicleTrail
    participant DB as Prisma (Vehicles & Operators)
    participant Redis as Redis (mobility:trail:{id})
    
    Client->>API: GET /api/v1/mobility/vehicles/:id/trail?since=...&limit=100
    API->>Ctrl: handle request with query params
    Ctrl->>Svc: getVehicleTrail(vehicleId, callerUserId, callerRole, query)
    Svc->>DB: findUnique(vehicle with operator members)
    Note over Svc,DB: Check if caller is Admin, Operator Member, or Assigned Driver
    alt Not Authorized
        Svc-->>Ctrl: throw 403 Forbidden
        Ctrl-->>Client: 403 Unauthorized to view trail
    else Authorized
        Svc->>Redis: ZRANGEBYSCORE mobility:trail:{id} min max LIMIT 0 limit
        Redis-->>Svc: Array of serialized location points
        Svc-->>Ctrl: { vehicleId, plateNumber, typeCode, points }
        Ctrl-->>Client: 200 OK with trail breadcrumbs
    end
```

---

## 3. Plain-Language Stakeholder Summary

### What is this feature?
We are adding route history tracking for vehicles on MapAnytime. When drivers drive their routes, the system now securely saves their path for 24 hours in our high-speed cache.

### Why is this important?
1. **Route Verification:** Admins and transport operators can look back at where a vehicle traveled over the last 24 hours, confirming whether a delivery or passenger trip followed the expected route.
2. **Dispute Resolution:** If a customer or merchant claims a driver never arrived, managers can instantly pull up the exact timestamped GPS breadcrumbs to verify when the driver was at the location.
3. **No Heavy Database Load:** Because points are stored in a fast Redis cache with an automatic 24-hour expiration, our main database stays fast, lightweight, and clutter-free.
