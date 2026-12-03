---
title: Guest list on a booking (mobile#559)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Guest list on a booking (mobile#559)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge, after api#542)
- **Done so far:**
  - Guest list while booking and from a ticket; unsaved guests kept with a retry (eyyannnn, 2026-12-01)
  - Format, analyze and isolation clean; 161 tests in guests, booking and tickets passed (eyyannnn, 2026-12-01)
  - Full suite 2129 passed; PR [mobile#560](https://github.com/FORHU/fox-passport-republic-mobile/pull/560) → `staging`, linked, CI passed (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of mobile#560, merge after api#542, phone check.
  2. Then public or private, API first (draft 3), with Public hidden in the app.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/booking-guest-list` (worktree `active_workspace/fox-passport-republic-mobile-guest-list`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#559` (https://github.com/FORHU/fox-passport-republic-mobile/issues/559), board status `Dev - Done`
- **Blockers and open questions:** closing the list isn't built. Not tried on a phone.
- **Last verified:** 2026-12-01

## Objective

Citizens can keep a guest list for a booking, while booking and later.

## Affected repositories

- `fox-passport-republic-mobile`: shared guests, booking and tickets.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-guest-list/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-guest-list/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-guest-list/diagrams.md)
