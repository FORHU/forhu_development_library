---
title: Guest check-in refuses cancelled or unpaid bookings and other days (api#583)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Guest check-in refuses cancelled or unpaid bookings and other days (api#583)

## Status and resume point

- **State:** done (merged into `staging` in api#584, 2026-12-03)
- **Done so far:**
  - Found in a loophole review of the booking, guest list and public events work: checking a guest in by their own code checked only who was scanning, so a cancelled or unpaid booking's guests got in, on any day, and two scans at once could both pass (eyyannnn, 2026-12-03)
  - Issue api#583 created and on board 29, with the developer's approval of the draft (12-hour window before and after) (eyyannnn, 2026-12-03)
  - Built: `checkInAttendeeByTicketCode` refuses `pending`, `cancelled` (own message) and `disputed`, allows `confirmed`, `active`, `completed`; allowed from 12 hours before the start to 12 hours after the end; `markAttendeeCheckedIn` is a conditional update (null when already in). The booking's own check-in is unchanged (no window; it releases the payout) (eyyannnn, 2026-12-03)
  - tsc, eslint, validate, validate:rbac clean; check-in tests rewritten and extended in `tests/booking.guest-list-views.http.spec.ts`; 21 booking test files passed (209). The worktree's Prisma client had to be regenerated for `staging`'s schema (eyyannnn, 2026-12-03)
  - PR [api#584](https://github.com/FORHU/fox-passport-republic-api/pull/584) → `staging`, `Closes #583`; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI on api#584; review and merge (manual).
  2. Try the door guest list on a phone with `pnpm seed:door-guests`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/guest-check-in-rules` from `origin/staging` (worktree `active_workspace/fox-passport-republic-api-payment-total`, reused after api#561 merged; pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#583` (https://github.com/FORHU/fox-passport-republic-api/issues/583), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the 12-hour window is a choice, not a team decision, and the booking's own code still has no time window: both in [api#597](https://github.com/FORHU/fox-passport-republic-api/issues/597) (To-Do, `question`). Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

Only a paid booking's guests get in, and only around the event.

## Acceptance criteria

- A cancelled booking's guest is refused with "This booking was cancelled."
- An unpaid or disputed booking's guest is refused.
- A code more than 12 hours before the start, or more than 12 hours after the end, is refused.
- A guest is checked in once only.
