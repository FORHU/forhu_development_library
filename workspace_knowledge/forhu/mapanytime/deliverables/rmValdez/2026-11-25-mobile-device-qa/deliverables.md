---
title: Mobile Physical Device QA & Runtime Hardening Deliverables & Execution Plan (MA-6–MA-9)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Mobile Physical Device QA & Runtime Hardening Deliverables & Execution Plan (MA-6–MA-9)

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-25-mobile-device-qa/deliverables.md`.  
Step-by-step phased execution plan and verification checklist for Android device QA on Realme `RMX3231`.

---

## 1. Deliverables Breakdown

1. **Deliverable 1 (MA-6): Map Discovery & Navigation Persistence**
   - Verify tab switching does not trigger map reload or coordinate reset.
   - Verify tap from Map Pin / Floating Card to Storefront preserves map position upon returning.
2. **Deliverable 2 (MA-7): Storefront & Product Catalogue**
   - Verify store details, inventory items, and category filtering render smoothly on physical screen.
   - Verify image caching and network resilience.
3. **Deliverable 3 (MA-8): Customer Product & Store Reviews**
   - Verify `/v1/reviews` component displays ratings, customer comments, and date timestamps.
   - Verify empty-state UI for items with no reviews yet.
4. **Deliverable 4 (MA-9 & Issue #71): Performance, Hardening & Background Cleanup**
   - Verify GPS indicator disappears when leaving Map tab or backgrounding app.
   - Verify live order toasts arrive and cease completely upon logout.
   - Verify checkout → order confirmation → "Back to Home" cleanly restores Home tab with bottom navigation bar.

---

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Environment & Device Connection Verification**
  - [x] Verify physical phone connection via `adb devices -l` (Realme `RMX3231`, ID `0151312S28102753`).
  - [x] Confirm Flutter recognizes target device (`android-arm`, Android 11 / API 30).
  - [ ] Launch application on physical device (`flutter run -d 0151312S28102753`).

- [ ] **Phase 2: Execution of Runtime Hardening Tests (Issue #71 & MA-6)**
  - [ ] Test 1: Rapid Tab Switching (Map ↔ Home ↔ Orders) — assert map does not reload.
  - [ ] Test 2: Storefront Navigation & Back Stack — assert map pan/zoom preserved.
  - [ ] Test 3: Geolocation Indicator Teardown — assert GPS icon in Android status bar clears on tab exit and app backgrounding.

- [ ] **Phase 3: Storefront, Product & Review Verification (MA-7 & MA-8)**
  - [ ] Test 4: Open store detail page; verify product lists, pricing, and options.
  - [ ] Test 5: Verify reviews widget renders reviews and average score rating.

- [ ] **Phase 4: Order Lifecycle & Session Teardown (MA-9)**
  - [ ] Test 6: Place test pickup reservation; verify navigation lands on confirmation with bottom bar restored.
  - [ ] Test 7: Verify Socket.IO notification toasts arrive during active session.
  - [ ] Test 8: Log out; assert persistent notifications and socket streams disconnect immediately.

- [ ] **Phase 5: Logcat & Performance Audit**
  - [ ] Audit `adb logcat` for unhandled exceptions, memory warnings, or native jank.
  - [ ] Compile final device QA verification artifact.

---

## 3. Acceptance Criteria Checklist

- [ ] **AC-1 (Map State):** Map never flashes, re-renders, or resets coordinates during tab navigation.
- [ ] **AC-2 (Back Stack):** Returning from storefront preserves previous scroll and map zoom.
- [ ] **AC-3 (Privacy):** Hardware GPS icon disappears immediately when not on Map tab.
- [ ] **AC-4 (Review UI):** Reviews render accurately without UI clipping or overflow errors.
- [ ] **AC-5 (Socket Isolation):** Logged-out state receives zero background socket events or toasts.
- [ ] **AC-6 (Stability):** Zero ANRs (Application Not Responding) or uncaught Flutter exceptions in logcat.
