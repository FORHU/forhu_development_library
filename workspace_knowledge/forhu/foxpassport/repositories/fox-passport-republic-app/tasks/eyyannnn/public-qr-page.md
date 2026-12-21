---
title: A public page for a personal QR link (app#510)
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# A public page for a personal QR link (app#510)

## Status and resume point

- **State:** done (app#514 merged into staging; the phone-camera check was not done; closed 2026-12-21)
- **Done so far:**
  - Task started: branch `feat/public-qr-page` from latest `origin/staging` in the clone `active_workspace/fox-passport-republic-app-notif`; card moved to In progress (eyyannnn, 2026-12-09)
  - Built `src/app/u/[code]/page.tsx` (public, `force-dynamic`, noindex, `referrer: no-referrer`) and `src/features/personal-qr` (`lookupPersonalCode` with `cache: "no-store"`, no logging, session cookie forwarded so the API can apply blocks; code shape check; `PersonalQrCard`). Found / invalid (404: wrong, malformed, replaced or blocked, one page) / unavailable (API down or rate limited, says so without calling the code invalid). Name and photo only. `/u/` added to robots disallow. 17 new tests; `pnpm validate`, eslint, prettier, tsc clean on the touched files; 58 tests across seo + personal-qr passed. Not run: `pnpm build`, the full suite, a browser check (eyyannnn, 2026-12-09)
  - Decision (developer, 2026-12-09): no link to the citizen's profile. The API answer has no id, and a scanned QR must not lead a stranger to a person's page; Signed-in people have other ways to a profile. Issue criterion rewritten to say so (eyyannnn, 2026-12-09)
- **Next steps:** open a real personal QR link with a phone camera; then mark done.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-app`: `feat/public-qr-page` (merged)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#510` (https://github.com/FORHU/fox-passport-republic-app/issues/510), closed, board status `Merged at staging`
- **Blockers and open questions:** none. The lookup the page calls (`GET /personal-code/:code`) is in api#636, not yet merged, so the page shows "can't check this code right now" until then.
- **Last verified:** 2026-12-10

## Objective

What an ordinary phone camera opens when it scans a citizen's personal QR: their name and photo, or one plain "isn't valid" page.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-09-public-qr-page](../../../../deliverables/eyyannnn/2026-12-09-public-qr-page/)
