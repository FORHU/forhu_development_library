---
title: A booking's ticket is for the citizen who booked, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# A booking's ticket is for the citizen who booked: architecture (api#552)

## Cause

Everyone who could open or list a booking got its ticket code and payment id, and check-in answered with the whole guest list.

## Change

- `booking.view.ts` shapes a booking for its viewer: both fields are null for anyone but its citizen and admins; applied after the cache.
- Filtering a list by ticket code covers only the caller's own bookings.
- Check-in answers with the door view; guest check-in without contacts.
- No migration.

## Collisions

- Built on api#551. Trial-merged clean with api#426, #542, #543, #544, #548, #551.
