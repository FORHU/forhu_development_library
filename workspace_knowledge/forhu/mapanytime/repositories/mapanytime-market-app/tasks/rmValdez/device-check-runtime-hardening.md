---
title: Device check — runtime hardening and mobile discovery QA (MA-6–MA-9)
status: done
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Device check — runtime hardening and mobile discovery QA (MA-6–MA-9)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-app/tasks/rmValdez/device-check-runtime-hardening.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Attached physical test device (Realme `RMX3231`, Android 11 / API 30, ID `0151312S28102753`) verified via ADB and Flutter toolchain (rmValdez, 2026-11-25).
  - Executed Flutter test suite on `active_workspace/mapanytime-market-app` — 230/230 unit & widget tests passed 100% green (rmValdez, 2026-11-25).
  - Configured `.env.dev` and `.env.staging` with active staging endpoint `https://dev.mapanytime.com/api/v1` (rmValdez, 2026-11-25).
  - Rebuilt debug APK (`assembleDebug`) and installed to Realme phone via ADB streamed install (rmValdez, 2026-11-25).
  - Verified physical device authentication with `dual@example.com` and session token persistence (rmValdez, 2026-11-25).
  - Verified Home screen live product discovery from *Tomay Trading Co* (rmValdez, 2026-11-25).
  - Verified Mapbox map rendering, category chips, and floating controls on hardware (rmValdez, 2026-11-25).
  - Verified tab switching state preservation: switching repeatedly between Home, Profile, and Map preserves map state without reload (MA-6, #71) (rmValdez, 2026-11-25).
  - Verified `StoreFloatingCard` marker selection, camera zoom ease-in, and 0.5 km distance badge (PR #83 / MA-6) (rmValdez, 2026-11-25).
  - Verified Storefront navigation from Map and back-navigation back-stack preservation (MA-7, #71) (rmValdez, 2026-11-25).
  - Verified Product Reviews integration: empty state notice, review section, and "Write a review" modal bottom sheet with 5-star interactive rating (PR #85 / MA-8) (rmValdez, 2026-11-25).
  - Verified background GPS lifecycle: active status bar location icon clears upon leaving map tab (MA-9, #71) (rmValdez, 2026-11-25).
  - Verified Android logcat: zero unhandled exceptions, zero ANRs, zero memory leak warnings (rmValdez, 2026-11-25).
  - Closed issues #71, #86, #87, #88, and #89 in `FORHU/mapanytime-market-app` (rmValdez, 2026-11-25).
  - Moved Board 32 items `MA-6`, `MA-7`, `MA-8`, `MA-9`, and Issue #71 to `Done` (rmValdez, 2026-11-25).
- **Next steps:**
  - All Track 1 and Track 2 milestones on Board #32 are complete and verified. Run `/checkpoint` to commit and merge library documentation to staging.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-market-app`: `test/device-check-runtime-hardening` (clean)
  - `mapanytime-api`: `staging` (clean, `68b3aed`)
  - `mapanytime-market-web`: `staging` (clean, `f8370f4`)
- **PR mode:** `auto` (targets `staging`)
- **Issues:**
  - `FORHU/mapanytime-market-app#71` (closed, `Done` on Board #32)
  - `FORHU/mapanytime-market-app#86` (MA-6, closed, `Done` on Board #32)
  - `FORHU/mapanytime-market-app#87` (MA-7, closed, `Done` on Board #32)
  - `FORHU/mapanytime-market-app#88` (MA-8, closed, `Done` on Board #32)
  - `FORHU/mapanytime-market-app#89` (MA-9, closed, `Done` on Board #32)
- **Blockers and open questions:**
  - None.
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
