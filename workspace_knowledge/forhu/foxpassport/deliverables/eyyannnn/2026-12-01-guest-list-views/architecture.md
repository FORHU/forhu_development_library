---
title: Who sees a guest list, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Who sees a guest list: architecture (api#550)

## Cause

`GET /bookings/:id` returned every guest's email, phone and ticket code to everyone who could open the booking, other guests and staff included. Only the host was filtered, and only while the list was open. A closed list couldn't be reopened.

## Change

- `getBookingForViewer` shapes the list after the cache: all for the citizen and admins; a guest's own entry; on a closed list, names, answer and check-in state for whoever may check guests in (`booking:check-in`); nobody for the rest. `attendeeCount` for everyone.
- `POST /bookings/:id/reopen-guests`. Closing and reopening: the citizen only, pending or confirmed, before the start; under the row lock adding guests takes.
- No migration.

## Collisions

- Built on api#542. api#543 and api#548 also touch the booking service and repository: trial-merge.
- mobile#560 reads its own booking (the citizen), so nothing changes for it.

## Not covered

- The booking's own ticket code, and the rest of the booking, are still shown to linked guests and staff.
