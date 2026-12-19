---
title: WUIX-04 scanner camera release and failure recovery (Web)
status: active     # active until State is done, then archived
created_by: rmValdez
owner: rmValdez
updated_by: []
created: 2026-12-19
issue: https://github.com/FORHU/fox-passport-republic-app/issues/592
---

# WUIX-04: Web scanner recovery

Agent: Claude (Web UI/UX, VS Code). Owner: "continue with WUIX-04" (2026-12-19).

## Objective
Web `/scanner` and `/creator-dashboard/check-in` (shared `QRScannerClient`): release the camera, give each failure kind its own message and recovery, retry a network failure without re-scanning, announce outcomes, fix creator copy. No API/permission/route change. Mobile excluded.

## Status and resume point

- **State:** in review (PR open, not merged)
- **Done so far:** issue [app#592](https://github.com/FORHU/fox-passport-republic-app/issues/592) (board `In progress`); PR [app#593](https://github.com/FORHU/fox-passport-republic-app/pull/593) (commit `23138659`). Found and fixed: `stopScanner` called `stop()`/`isScanning` (Html5Qrcode API) on an Html5QrcodeScanner, whose teardown is `clear()`, so the camera stayed on after scans and Cancel. Checks: validate, type-check, lint (0 errors), test 2,049/2,049, build (rmValdez, 2026-12-19).
- **Next steps:** 1) owner review of app#593, ideally a real-webcam check that the camera light turns off after Cancel (local preview `localhost:6011/scanner`); 2) then WUIX-03 (Venue Map).
- **Working branches:** `fox-passport-republic-app`: `feat/wuix-04-scanner-recovery` in `active_workspace/_wt-cl-wuix04-scanner` (PR [#593](https://github.com/FORHU/fox-passport-republic-app/pull/593))
- **PR mode:** `auto` (visibility: `ready`). Owner: open PRs, never merge.
