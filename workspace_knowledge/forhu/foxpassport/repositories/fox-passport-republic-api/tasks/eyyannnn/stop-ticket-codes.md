---
title: Stop issuing ticket codes (api#632)
status: done
updated: 2026-12-15
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Stop issuing ticket codes (api#632)

## Status and resume point

- **State:** done: PR api#758 merged into `staging`, issue api#632 closed, card Merged at staging (2026-12-15)
- **Done so far:** no BKG-/TKT- codes for new bookings or guests, database default dropped, ticket-code search and backfill removed; 143 tests in 9 affected files pass. Mobile ticket QR shows nothing for new tickets until it shows the personal QR (eyyannnn, 2026-12-14)
- **Next steps:** review of [api#758](https://github.com/FORHU/fox-passport-republic-api/pull/758).
- **Working branches:** `fox-passport-republic-api-letter` worktree: `feat/stop-ticket-codes`
- **PR mode:** `auto` (ready)
- **Issues:** `fox-passport-republic-api#632`, board `Dev - Done`
- **Last verified:** 2026-12-14
