---
title: Device check — runtime hardening and mobile discovery QA (MA-6–MA-9)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Device check — runtime hardening and mobile discovery QA (MA-6–MA-9)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-app/tasks/rmValdez/device-check-runtime-hardening.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Attached physical test device (Realme `RMX3231`, Android 11 / API 30, ID `0151312S28102753`) verified via ADB and Flutter toolchain (rmValdez, 2026-11-25).
  - Ran complete test suite on `active_workspace/mapanytime-market-app` — 230/230 unit & widget tests passed 100% green (rmValdez, 2026-11-25).
  - Verified physical device authentication with `dual@example.com` and session token persistence (rmValdez, 2026-11-25).
  - Verified Home screen live product discovery from *Tomay Trading Co* (rmValdez, 2026-11-25).
  - Verified Mapbox map rendering, category chips, and floating controls on hardware (rmValdez, 2026-11-25).
  - Verified tab switching state preservation: switching repeatedly between Home, Profile, and Map preserves map state without reload (MA-6, #71) (rmValdez, 2026-11-25).
  - Verified Product Detail view rendering (*Safety Helmet - Heavy Duty*) (rmValdez, 2026-11-25).
  - Transitioned Issue #71 and Board 32 items `MA-6`, `MA-7`, `MA-8`, and `MA-9` to `In progress` (rmValdez, 2026-11-25).
  - Created task branch `test/device-check-runtime-hardening` in `active_workspace/mapanytime-market-app` from `origin/staging` (rmValdez, 2026-11-25).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-25-mobile-device-qa/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-25).
- **Next steps:**
  1. Build and install latest APK bundle containing merged PR #83 (distance badges) and PR #85 (customer reviews) to device `0151312S28102753`.
  2. Complete remaining physical QA checklist items:
     - Verify customer reviews widget and composer on hardware (`MA-8`).
     - Verify distance badges on `StoreFloatingCard` (`MA-6`).
     - Verify GPS status indicator clearing when leaving map or backgrounding app (`MA-9`, #71).
     - Verify driver signing out clears persistent notification (`MA-9`, #71).
     - Verify checkout -> order confirmation -> "Back to Home" restores bottom bar (`MA-9`, #71).
  3. Validate Android logcat for zero unhandled errors or ANRs.
  4. Record verification findings, close Issue #71, and move `MA-6`–`MA-9` to `Done` on Board #32.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace` (clean)
  - `mapanytime-market-app`: `test/device-check-runtime-hardening` (clean, base `5ffc8cf`)
  - `mapanytime-api`: `staging` (clean, `68b3aed`)
  - `mapanytime-market-web`: `staging` (clean, `f8370f4`)
- **PR mode:** `auto` (targets `staging`)
- **Issues:**
  - `FORHU/mapanytime-market-app#71` ([Issue #71](https://github.com/FORHU/mapanytime-market-app/issues/71), `In progress` on Board #32)
  - Board Milestones: `MA-6` (`PVTI_lADODjZ5uc4Bn9jkzhHZQXo`), `MA-7` (`PVTI_lADODjZ5uc4Bn9jkzhHZQgI`), `MA-8` (`PVTI_lADODjZ5uc4Bn9jkzhHZQ0o`), `MA-9` (`PVTI_lADODjZ5uc4Bn9jkzhHZQ9c`)
- **Blockers and open questions:**
  - None. Physical phone connected and verified.
- **Last verified:** 2026-11-25

---

## Objective

Execute rigorous physical device verification on Android hardware (Realme `RMX3231`) covering runtime hardening (`#70`), state preservation across tab navigation, background GPS lifecycle, Socket.IO order notifications, customer reviews, and checkout teardown.

---

## Affected repositories

- `mapanytime-market-app`: Flutter buyer mobile application.
- `mapanytime_library`: Test reporting, deliverables, and board alignment.

---

## Deliverables & Architecture Reference

Every task generates a dedicated feature deliverable package via `/deliverables` (`deliverables/<developer>/YYYY-MM-DD-<name>/`):

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-mobile-device-qa/architecture.md)
- **Deliverables & Tasks:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-mobile-device-qa/deliverables.md)
- **Visual Diagrams:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-mobile-device-qa/diagrams.md)
