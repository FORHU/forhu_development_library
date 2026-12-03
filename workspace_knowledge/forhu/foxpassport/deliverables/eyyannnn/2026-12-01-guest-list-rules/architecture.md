---
title: Guest list rules, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Guest list rules: architecture (api#540)

## Cause

`BookingSvc.addAttendee` never compared the caller with `booking.userId`, and `respondToInvite` (optional sign-in) accepted any attendee id and linked the caller's account. Nothing limited the list to `guestCount`.

## Change

- Adding: only the citizen who booked (403 otherwise); all or none; checked under a row lock on the booking; more than `guestCount` is `409 GUEST_LIST_FULL`; duplicate emails compared without case.
- New event bookings refuse more attendees than `guestCount` (400).
- Answering by attendee id: only the linked account or the verified invited email. By ticket code: the holder may answer; an account is linked only when its verified email was invited. A linked invitation is answered only by that account. Everyone else gets 404.
- The handlers return the error's own status (403, 404, 409) instead of 400.

## Collisions

- Web `appendAttendees` (PUT) has no caller on `staging`; mobile calls none of these routes. Bulk add was one by one, so part of a batch could be saved; now all or none.
- No migration. Over-full lists that already exist stay; they only refuse new guests.
