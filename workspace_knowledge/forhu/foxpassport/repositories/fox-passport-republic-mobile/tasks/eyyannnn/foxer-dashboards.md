---
title: Foxer dashboards, the full layout on each Overview
status: active
updated: 2026-11-03
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Foxer dashboards, the full layout on each Overview

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-dashboards.md`.

## Status and resume point

- **State:** in progress. Venue and Event are built and in review; Gear, Talent, Performer and Organizer are not started.
- **Issues:**
  - [#301](https://github.com/FORHU/fox-passport-republic-mobile/issues/301) Venue dashboard, board 29 In progress (pull request [#305](https://github.com/FORHU/fox-passport-republic-mobile/pull/305), open, CI passed).
  - [#306](https://github.com/FORHU/fox-passport-republic-mobile/issues/306) Event dashboard, In progress (pull request [#308](https://github.com/FORHU/fox-passport-republic-mobile/pull/308), open, CI passed, stacked on #305).
  - [#307](https://github.com/FORHU/fox-passport-republic-mobile/issues/307) Gear, Talent and Performer dashboards, To-Do.
- **Done so far (eyyannnn, 2026-11-03):**
  - Design (Foxer Studio Mobile, https://claude.ai/artifact/Bn8aPhADmjD2RESExRpQCz): data check against the app and API, guests card replaced by "Venues live" / "Events live", spec board 13 gained a data-source table, new board 14 (loading, empty, error for Event, Gear, Talent, Performer, Organizer).
  - Venue (#305): Calendar and lime "Add a venue" buttons; Needs you first; getting started as one line once a step is done; earnings card (paid, change since last month, pending, 8-week bars with 3 or more payouts, from the payouts the app loads, now requested with limit 60); Venues live and Upcoming bookings; My venues photo cards. Pure functions `weeklyPaid` and `monthChange` in `earnings_trend.dart`.
  - Event (#308): same pattern with Events live and In review, My events; Check in, Partners, Team and Bids shortcuts left the Overview (they are in More).
  - The role chip and the "+N" were removed from the greeting of every Overview (in #308).
  - Left out because the app has no data: guests, listing views, rating, per-venue and per-event figures, the Event "happening now" ring, an Upcoming events card.
- **Next steps:**
  1. Owner reviews and merges #305, then #308 (never merged by the agent).
  2. Build #307 (Gear, Talent, Performer) in the same pattern, then an Organizer space and Overview.
  3. Real photos in the boards and a check with one test Foxer per role need the owner.
  4. Decide the event search route: the app calls `/events/browse`, which the API does not have (`/event-templates/browse` is the public one).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/venue-dashboard` (#305), `feat/event-dashboard` (#308, stacked); both clean and pushed.
- **Blockers and open questions:** the event search route decision above; unused `overviewRole...` strings remain in the language file.
- **Last verified:** 2026-11-03 (1215 tests, analyze and isolation scan clean; not seen on a phone).
