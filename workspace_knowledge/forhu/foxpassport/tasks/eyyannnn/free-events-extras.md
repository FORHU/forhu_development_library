---
title: Free events, the left-out parts (api#601, mobile#577)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Free events, the left-out parts (api#601, mobile#577)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Decided by the developer (2026-12-03): photo from the package, else the venue; share = the app link (web later); keep a record of who left and show the host a count; event reports go to the admin Reports queue with reasons spam, unsafe, misleading, other (eyyannnn, 2026-12-03)
  - Issues api#601 and mobile#577 created on board 29 (In progress); branches `feat/free-events-extras` from `origin/staging` in both main clones (eyyannnn, 2026-12-03)
  - API built: `photoUrl` on list and detail (package's first public image, else the venue's); `GET /bookings/public` takes `q`, `city`, `from`, `to` (`to` a whole day); `ReportTargetType.event` (migration `20261203160000_report_target_event`), event reports validated (public or joined, not your own) and shown in the admin queue with name and host; `public_event_departures` table (migration `20261203160100_public_event_departures`) written on leave and on a "no" after it turned private; `leftCount` on the host's visibility (eyyannnn, 2026-12-03)
  - API checks: tsc, eslint (0 errors, 6 older warnings), validate, validate:rbac, build pass; public events and visibility tests 41 passed (4 new); booking, public event, report and admin files 320 tests ran with 2 shape updates for the new fields. Test database migrated (eyyannnn, 2026-12-03)
  - Mobile built: photo on the list tile, Home row and event page (`PhotoBox`); search box (paused typing), City dialog and Any time / This week / This month chips; Share copies `webAppUrl/free-events/<id>`; Report with the four reasons (`ReportTarget.event`, `reasons` on the sheet); host's "N people left"; "Requests to go public" in the venue and Event space menus (only while public events are on, with a count); the deadline to decide on the declined and no-answer screens (eyyannnn, 2026-12-03)
  - Found and fixed in testing: the City dialog disposed its text box while still closing, which would have crashed the app (eyyannnn, 2026-12-03)
  - Mobile checks: analyze clean; public events, guests, agreements and spaces tests 705 + venue menu 68 passed (eyyannnn, 2026-12-03)
  - Full suites passed locally: API 282 files, 3859 tests; mobile 2247 (eyyannnn, 2026-12-03)
  - `prisma format` had realigned whole schema files; a follow-up commit (`e21f877`) keeps the schema's formatting, so the PR's schema change is only the new model and fields (eyyannnn, 2026-12-03)
  - PRs: [api#603](https://github.com/FORHU/fox-passport-republic-api/pull/603) (`Closes #601`) and [mobile#579](https://github.com/FORHU/fox-passport-republic-mobile/pull/579) (`Closes #577`), both to `staging`; board cards Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI and review on api#603 and mobile#579; merge api#603 first (manual).
  2. Web handoff item 12: add the photo, search, report, Left count and requests entry, and say the admin Reports tab needs an "event" filter.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/free-events-extras` (main clone); `fox-passport-republic-mobile`: `feat/free-events-extras` (main clone)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#601` (https://github.com/FORHU/fox-passport-republic-api/issues/601), `fox-passport-republic-mobile#577` (https://github.com/FORHU/fox-passport-republic-mobile/issues/577), board status `Dev - Done`
- **Blockers and open questions:** the shared link has no web page until the website builds public events. The admin web Reports tab may not have an "event" filter yet. The local `fox-passport-republic-api-agreement` worktree still holds an aborted-in-spirit merge the developer hasn't OK'd discarding. Not tried on a phone.
- **Last verified:** 2026-12-03

## Objective

Finish the parts of the public events design that were left out: photo, search and filters, share, report, the host's "Left" count, a way in to the owner's requests, and the deadline to decide.
