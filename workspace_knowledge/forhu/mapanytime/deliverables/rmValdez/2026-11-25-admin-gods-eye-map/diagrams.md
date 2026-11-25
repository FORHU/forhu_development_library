# Diagrams & Stakeholder Guide: Admin God's Eye Fleet Map

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Feature:** Web Admin Realtime God's Eye Vehicle Map Overlay (`feat/admin-gods-eye-map`)  
**Issue:** [FORHU/mapanytime-market-web#115](https://github.com/FORHU/mapanytime-market-web/issues/115)  

---

## 1. Component Architecture

```mermaid
flowchart TD
    Admin[Admin Browser] --> Route["/admin/fleet (FleetMapPage)"]
    Route --> MapComp[GodsEyeMap Component]
    Route --> Inspector[VehicleInspector Drawer]
    
    MapComp --> Mapbox[Mapbox GL JS]
    MapComp --> TrackingHook[useGodsEye Hook]
    
    TrackingHook --> LiveAPI["REST: GET /mobility/vehicles/live"]
    TrackingHook --> TrailAPI["REST: GET /mobility/vehicles/:id/trail"]
    TrackingHook --> Socket["Socket.IO Client (shared)"]
    
    Socket -.->|vehicle:moved| TrackingHook
    Socket -.->|vehicle:removed| TrackingHook
```

---

## 2. Real-Time Update Flow

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Operations Admin
    participant Page as /admin/fleet
    participant Hook as useGodsEye
    participant API as mapanytime-api
    participant Socket as Socket.IO Gateway
    
    Admin->>Page: Open Fleet Map
    Page->>Hook: Mount & get viewport bounds
    Hook->>API: GET /api/v1/mobility/vehicles/live?bounds=...
    API-->>Hook: Array of active vehicles
    Hook-->>Page: Render initial vehicle markers
    
    Hook->>Socket: acquireSocket()
    loop Realtime Stream
        Socket-->>Hook: event 'vehicle:moved' (lat, lng, speed, heading)
        Hook-->>Page: Smoothly update marker position & rotation
    end
    
    Admin->>Page: Click Vehicle Marker
    Page->>API: GET /api/v1/mobility/vehicles/:id/trail
    API-->>Page: Historical 24h breadcrumb points
    Page-->>Admin: Draw polyline route trail on Mapbox
```

---

## 3. Plain-Language Stakeholder Summary

### What is this feature?
We are adding a live "God's Eye" fleet radar to the web admin console. Platform managers can now see all active delivery drivers and vehicles moving on a real-time map directly in their browser.

### Key Benefits:
1. **Live Visibility:** Watch vehicles move in real time without refreshing the page.
2. **Route History on Demand:** Clicking any vehicle displays its exact 24-hour route trail directly on the map.
3. **Vehicle Details:** Instantly see driver name, vehicle plate number, current speed, and status (moving or stopped).
