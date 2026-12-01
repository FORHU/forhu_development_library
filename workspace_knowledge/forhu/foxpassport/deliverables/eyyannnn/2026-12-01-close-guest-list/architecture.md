---
title: Close a guest list and show it to the host, architecture
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Close a guest list and show it to the host: architecture (mobile#563)

## Change

- The citizen closes or reopens the list on the guest list page, after a confirmation. Only while the booking is live and hasn't started; not while guests are unsaved; not an empty list.
- The same page, opened by anyone else, is the host's view: names, answer and checked in on a closed list; nobody on an open one; never an email, even if an older API sends one.
- Way in for the host: "Guest list" on the booked event page (live booking), and "Open event" on a hosted entry in the calendar, as that page was only reachable when an event needed attention.
- `BookingGuests.total` reads `attendeeCount`.

## Collisions

- Built on mobile#560. mobile#562 edits nearby lines: trial merge clean.
- Needs api#551 to reopen, and for the host's view to be safe; api#542 first.

## Limits

- The door team (check-in helpers, organizers) has no screen: the booked event page is the host's only, in the API too.
- A direct venue booking: its host is the venue owner, who reaches it the same way from a calendar where it shows as hosted.
- Once the event's booking is no longer pending or confirmed, the page has no guest list.
