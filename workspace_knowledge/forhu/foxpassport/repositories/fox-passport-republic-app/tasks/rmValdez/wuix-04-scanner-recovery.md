---
title: WUIX-04 scanner camera release and failure recovery (Web)
status: done
created_by: rmValdez
owner: rmValdez
updated_by: [rmValdez]
created: 2026-12-19
issue: https://github.com/FORHU/fox-passport-republic-app/issues/592
---

# WUIX-04: Web scanner recovery

Agent: Claude (Web UI/UX, VS Code). Owner: "continue with WUIX-04" (2026-12-19).

## Objective
Web `/scanner` and `/creator-dashboard/check-in` (shared `QRScannerClient`): release the camera, give each failure kind its own message and recovery, retry a network failure without re-scanning, announce outcomes, fix creator copy. No API/permission/route change. Mobile excluded.

## Status and resume point

- **State:** done (PR #593 merged into `staging` with owner approval, 2026-12-19; `staging` CI passed on `f98bb0ba`)
- **Done so far:** issue [app#592](https://github.com/FORHU/fox-passport-republic-app/issues/592) (board `In progress`); PR [app#593](https://github.com/FORHU/fox-passport-republic-app/pull/593) (commit `23138659`). Found and fixed: `stopScanner` called `stop()`/`isScanning` (Html5Qrcode API) on an Html5QrcodeScanner, whose teardown is `clear()`, so the camera stayed on after scans and Cancel. Checks: validate, type-check, lint (0 errors), test 2,049/2,049, build (rmValdez, 2026-12-19).
- **Next steps:** none for this task; delivery to `main` is the owner's decision. A real-webcam check on Dev is still worthwhile.
- **Last verified:** 2026-12-19
- **Issues:** `fox-passport-republic-app#592` (https://github.com/FORHU/fox-passport-republic-app/issues/592), closed (merged to staging), board `Dev - Done`
- **Working branches:** `fox-passport-republic-app`: `feat/wuix-04-scanner-recovery` in `active_workspace/_wt-cl-wuix04-scanner` (PR [#593](https://github.com/FORHU/fox-passport-republic-app/pull/593))
- **PR mode:** `auto` (visibility: `ready`). Owner: open PRs, never merge.
