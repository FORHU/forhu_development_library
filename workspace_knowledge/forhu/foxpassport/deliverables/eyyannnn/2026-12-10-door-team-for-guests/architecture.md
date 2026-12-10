---
title: Door team for guests on web - architecture
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# Architecture

The booking page and the invitation page show the `doorTeam` the API (api#605, PR api#636) already adds to `GET /bookings/:id` (booker and guests only) and to the invitation. No new request and no API change.

- `src/shared/components/door-team/` holds the section and its type, because `booking` and `invitation` both use it and features must not import each other.
- Empty or missing list shows nothing, so the web can merge before api#636.
- The `BOOKING_CHECKED_IN` notice needs no code: `booking_*` already sorts under Bookings and `metadata.link` opens the booking. Tests pin both.
- Collisions: app#517 (web door) edits booking check-in files, not these two screens.
