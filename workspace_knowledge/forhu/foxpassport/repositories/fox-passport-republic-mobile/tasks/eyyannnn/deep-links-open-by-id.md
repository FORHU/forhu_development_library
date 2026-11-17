---
title: Deep links: open a venue, event or booking by id (mobile#110)
status: blocked
updated: 2026-11-17
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Deep links: open a venue, event or booking by id (mobile#110)

## Status and resume point

- **State:** blocked on decisions. Nothing built.
- **Done so far:** found that `/venue`, `/event` and `/foxer` need the item passed in memory, so a bare link falls back to Search; an event page only needs an id to load, so id routes (`/venue/<id>`, `/event/<id>`, `/foxer/<id>`) are a small, safe first step. The API sends `/event/<id>` for one notification, and it is unclear whether that is a template id or a booked event's id. (eyyannnn, 2026-11-17)
- **Next steps:** (1) decide whether to build the id routes now as plumbing (nothing uses them yet); (2) find who can set up the web domain's `assetlinks.json` and Apple association file plus the app's link settings (outside this repo); (3) check what the API's `/event/<id>` link carries.
- **Working branches:** none (an empty local branch `feat/open-by-id` exists in the mobile clone, no commits). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#110`, board `To-Do`.
- **Blockers and open questions:** the three decisions above.
- **Last verified:** 2026-11-17 (read-only).
