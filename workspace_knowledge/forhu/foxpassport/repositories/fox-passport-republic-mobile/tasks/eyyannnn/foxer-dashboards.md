---
title: Foxer dashboards, the full layout on each Overview
status: done
updated: 2026-11-04
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Foxer dashboards, the full layout on each Overview

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-dashboards.md`.

## Status and resume point

- **State:** done. Every Foxer space (Venue, Event, Gear, Talent, Performer) and the new Organizer space follow the new dashboard design, and all of it is merged into `staging`.
- **Issues** (all closed, merged to staging, board Dev - Done):
  - [#301](https://github.com/FORHU/fox-passport-republic-mobile/issues/301) Venue dashboard, [#305](https://github.com/FORHU/fox-passport-republic-mobile/pull/305).
  - [#306](https://github.com/FORHU/fox-passport-republic-mobile/issues/306) Event dashboard, [#308](https://github.com/FORHU/fox-passport-republic-mobile/pull/308).
  - [#307](https://github.com/FORHU/fox-passport-republic-mobile/issues/307) Gear, Talent and Performer dashboards, [#309](https://github.com/FORHU/fox-passport-republic-mobile/pull/309).
  - [#310](https://github.com/FORHU/fox-passport-republic-mobile/issues/310) Organizer space, [#311](https://github.com/FORHU/fox-passport-republic-mobile/pull/311).
  - [#312](https://github.com/FORHU/fox-passport-republic-mobile/issues/312) Foxer More screens (fewer rows, Take the tour always there), [#313](https://github.com/FORHU/fox-passport-republic-mobile/pull/313).
  - [#314](https://github.com/FORHU/fox-passport-republic-mobile/issues/314) Space switcher in the top bar, spotlight tour shown once, Overview renamed Dashboard, title at the left of the top bar, unused overviewRole strings removed, [#315](https://github.com/FORHU/fox-passport-republic-mobile/pull/315).
- **Done so far:**
  - Dashboards: buttons, Needs you first, one-line getting started (new Foxers only), earnings card with 8-week bars, live counts and My ... photo cards, for each role; the role chip is gone from the greeting.
  - Organizer space: Dashboard, Calendar, Check-in, Messages and More; invitations accepted or declined from `/appointments/mine`.
  - Spotlight tour that zooms into each part, shown once per account and tab, replayed from More.
  - Checked against the real local API with the multi-role seed account (see [foxer-actions-check](foxer-actions-check.md)).
- **Next steps:** none for this task. Left out because the API has no data: guests, listing views, rating, the Event "happening now" ring.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: the task branches are merged and left in place.
- **Blockers and open questions:** event search is not a mobile problem: the app already calls `/events/browse`, which exists on the API branches `dev/api-combined` and `feat/seed-photos` but not on API `staging` or `main`; it needs that API change merged. Real photos in the design boards need the owner.
- **Last verified:** 2026-11-04 (1239 tests, format and analyze clean; not seen on a phone).
