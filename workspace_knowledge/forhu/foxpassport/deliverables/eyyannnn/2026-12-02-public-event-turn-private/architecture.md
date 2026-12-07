---
title: Public event turned private, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Public event turned private: architecture (api#577)

## Change

- **Migration (additive):** `booking_attendees.askedToStayAt` (asked once) and `staysAfterPrivate` (true = still going; null = no answer, which keeps the place; leaving deletes the row).
- **`BookingVisibilitySvc.set`:** going from public to private calls `PublicEventSvc.turnedPrivate`, which marks every joined guest not asked before and sends each an in-app notification (`PUBLIC_EVENT_TURNED_PRIVATE`, socket push). It never fails the change.
- **`POST /bookings/public/:id/answer` `{ stay }`:** only for someone who joined and was asked, until the event starts. `stay: true` sets `staysAfterPrivate`; `false` leaves (and gives the spot back if the event is public again).
- **`GET /bookings/public/:id`:** people who joined can read it after it turned private (event's own name; `isPublic`, `askedToStay`, `stays`). Others get 404.
- **The citizen who booked** sees `askedToStayAt` and `staysAfterPrivate` on each guest in `GET /bookings/:id` (the whole guest list is theirs already).
- **Cache fix (api#567):** join, leave, answer and asking now retire `bookingCache`, so `GET /bookings/:id` (cached 30 s) shows them at once.

## Not here

Phone push: the API has no push service; notifications are in-app plus the live socket.
