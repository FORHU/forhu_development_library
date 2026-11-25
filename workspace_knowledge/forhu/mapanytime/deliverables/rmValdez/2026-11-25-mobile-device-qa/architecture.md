---
title: Mobile Physical Device QA & Runtime Hardening Architecture (MA-6–MA-9)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Mobile Physical Device QA & Runtime Hardening Architecture (MA-6–MA-9)

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-25-mobile-device-qa/architecture.md`.  
Technical architecture specification for physical mobile runtime validation, navigation stack preservation, GPS background lifecycle management, and Socket.IO real-time notification stability on Android hardware.

---

## 1. Feature Overview & Objectives

- **Purpose:** Validate runtime hardening (`#70`), state preservation across tab switches, GPS background disposal, and real-time order notifications on a physical Android device (Realme `RMX3231`, Android 11 / API 30) before public distribution.
- **Milestones Addressed:**
  - **Issue #71:** Device check: runtime hardening (`#70`)
  - **`MA-6`:** FE — Device check (Realme Android): map discovery
  - **`MA-7`:** FE — Device check (Realme Android): storefront and products
  - **`MA-8`:** FE — Device check (Realme Android): customer reviews (`CAT-6`, `STO-6`)
  - **`MA-9`:** FE — Device check (Realme Android): performance, stability & cleanup
- **Target Hardware:** Realme `RMX3231` (ARM64, Android 11, physical device ID `0151312S28102753`).

---

## 2. Technical Architecture & Lifecycle Mechanisms

```mermaid
flowchart TD
    subgraph UI_Navigation ["📱 Navigation & State Tree (Riverpod + go_router)"]
        TabShell["Main Navigation Shell (IndexedStack)"]
        TabMap["Map View Tab\n(Preserved State)"]
        TabHome["Home Tab\n(Bottom Navigation)"]
        TabOrders["Orders Tab"]
        Storefront["Storefront Screen\n(Pushed Route)"]
        
        TabShell --> TabMap
        TabShell --> TabHome
        TabShell --> TabOrders
        TabMap -->|Tap Pin / Store Card| Storefront
        Storefront -->|Back Navigation| TabMap
    end

    subgraph Hardware_Services ["⚙️ Hardware & Device Services"]
        GPS["Location Manager / GPS Indicator"]
        Socket["Socket.IO Client (Real-time Toasts)"]
        NotificationMgr["Android Notification Manager"]
    end

    TabMap -->|Active & Foreground| GPS
    TabShell -.->|Leaving Map Tab / App Backgrounded| GPS_Kill["Cancel Stream & Clear Indicator"]
    GPS_Kill -.-> GPS

    Socket -->|Authenticated Session| NotificationMgr
    Socket -.->|User Logout| Socket_Drop["Disconnect Socket & Drop Room"]
```

---

## 3. Core Verification Vectors

### 3.1 Tab Switching & Map Re-render Prevention
- **Issue:** Previously, navigating between bottom navigation tabs caused the Mapbox GL native surface to dispose and re-initialize, consuming battery, spiking memory, and dropping user pan/zoom coordinates.
- **Architectural Solution:** `IndexedStack` maintains the `MapScreen` in the widget tree with an off-stage flag, retaining the underlying native OpenGL/Vulkan surface and zoom level.

### 3.2 GPS Background Cleanup & Privacy Guarantee
- **Issue:** Leaving geolocation streams active in the background causes Android battery drain and leaves the persistent green location dot visible in the status bar.
- **Architectural Solution:** When the user switches away from the Map tab or backgrounds the application (`AppLifecycleState.paused`), the geolocator stream subscription is cancelled immediately, removing the hardware location indicator.

### 3.3 Socket.IO Session Lifecycle & Teardown
- **Issue:** Lingering socket rooms after sign-out could leak live order notifications to subsequent users on shared household devices.
- **Architectural Solution:** On sign-out, `SocketService.disconnect()` explicitly closes the connection, clears user channel subscriptions, and suppresses all in-app toasts.

---

## 4. Test Execution & Automation Topology

- **ADB Transport:** USB bridge (`0151312S28102753`) targeting Android API 30.
- **Testing Layers:**
  1. Automated UI Driver: Flutter Driver / Integration Test runners executing programmatic taps, gestures, and assertions.
  2. Logcat System Monitoring: Capturing native crashes, ANRs, and memory leaks (`adb logcat -s flutter:*`).
  3. UI Interaction Validation: Programmatic input simulation via `adb shell input tap/swipe/keyevent`.
