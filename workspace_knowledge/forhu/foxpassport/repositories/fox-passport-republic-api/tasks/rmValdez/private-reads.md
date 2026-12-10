---
title: Signed-in reads stop returning other people's private data (api#681, audit SEC-05)
status: archived   # active until State is done, then archived
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Signed-in reads stop returning other people's private data (api#681)

## Status and resume point

- **State:** done (PR api#686 merged into `staging` 2026-12-10 16:06 UTC, `c4abd95`; not yet on `main`)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Issue api#681 board `In progress`. Worktree `active_workspace/_wt-private-reads`, branch `fix/private-reads` from `staging` `3fe1661` (rmValdez, 2026-12-10).
  - Callers checked: no web or mobile caller of `GET /users/:id` (web uses `/users/profile/...`, `/users/:id/presence`); every web caller of `GET /events?organizerId=` passes the signed-in user's id, mobile has none; edit requests are read by web booking detail, fulfilment pass and provider row, and mobile tickets, all handling `null`.
  - Fix: `/users/:id` returns `email`, `systemRole`, `isEmailVerified` only to the user or `users:read`; `/events?organizerId=` 403 unless the caller or `bookings:read:all`; `/booking-edit-requests` answers `null` to anyone but the booker, the owner/provider or `bookings:read:all`, checked before the overdue-expiry write.
  - New `tests/private-reads.http.spec.ts` (9 passed; the 3 "someone else" tests fail on `staging`).
  - Checks (2026-12-10): validate, rbac, build passed; lint 0 errors (6 warnings, same as `staging`); test 316 files passed, 1 skipped (4,255 tests). Committed `263548a`, pushed, [PR api#686](https://github.com/FORHU/fox-passport-republic-api/pull/686) to `staging` (rmValdez, 2026-12-10).
  - Owner merged PR api#686 into `staging` (2026-12-10 16:06 UTC); api#681 closed (merged to staging), board `Dev - Done` (rmValdez, 2026-12-11).
- **Next steps:**
  1. None. Reaches dev with the next release to `main` (owner).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/private-reads` (worktree `_wt-private-reads`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#681` (https://github.com/FORHU/fox-passport-republic-api/issues/681), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), SEC-05.
- **Blockers and open questions:** Door-team members opening a booking page now get no edit request (they never act on one).
- **Last verified:** 2026-12-11

## Objective

A signed-in user sees only their own private data, their own events and edit requests on their own bookings.

## Deliverables & Architecture Reference

Small fix; the design is the audit finding SEC-05 in [audit-report.md](../../../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md) and issue api#681.
