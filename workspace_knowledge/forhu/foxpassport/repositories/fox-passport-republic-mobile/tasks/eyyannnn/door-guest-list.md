---
title: Guest list for the door team at check-in (mobile#565)
status: done
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Guest list for the door team at check-in (mobile#565)

## Status and resume point

- **State:** done (merged into `staging` in mobile#566, 2026-12-02)
- **Done so far:**
  - Issue created and on board 29; approach decided: booking code first, then its list; guests checked in only with their own code (eyyannnn, 2026-12-02)
  - Read the API on `staging`: booking check-in returns the door view of the booking and is safe to repeat; `PATCH /bookings/attendees/check-in` takes a guest's code (404, 403, 409 already in) (eyyannnn, 2026-12-02)
  - Built: `CheckInResult` reads booking id and guest count; Check-in opens `DoorGuestListPage` (shared guests) for a booking with guests; guest check-in by scanned or typed code, list read again; no contact details shown (eyyannnn, 2026-12-02)
  - gen-l10n, format, analyze, isolation clean; full suite 2176 passed (13 new); code review pass; PR [mobile#566](https://github.com/FORHU/fox-passport-republic-mobile/pull/566) → `staging`, `Closes #565`, CI passed (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Phone check at a real door (QA), e.g. with `pnpm seed:door-guests` (api#565, merged).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/door-guest-list` (worktree `active_workspace/fox-passport-republic-mobile-door-guests`, `a1a5260`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#565` (https://github.com/FORHU/fox-passport-republic-mobile/issues/565), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the list doesn't update live when another door person checks a guest in. A guest's code typed in the booking field is refused as invalid; left as is. Not tried on a phone.
- **Last verified:** 2026-12-02

## Objective

The door team sees a booking's closed guest list after checking the booking in, and checks each guest in with their own code.

## Affected repositories

- `fox-passport-republic-mobile`: spaces Check-in page, shared guests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-door-guest-list/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-door-guest-list/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-door-guest-list/diagrams.md)
