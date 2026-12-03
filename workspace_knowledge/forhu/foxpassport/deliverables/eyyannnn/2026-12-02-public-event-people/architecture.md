---
title: Turning a public event private, mobile, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Turning a public event private (mobile): architecture (mobile#570)

Screens 7, 8, 15, 16 and 17 of the public-events design, on api#577 (PR api#581). Stacked on mobile#573 (branch `feat/public-events-join`), as decided 2026-12-02.

## Change

- **Guest:** `joinedAt`, `askedToStay`, `stays` from the booking's attendees.
- **Visibility:** `VisibilityRepository.fetch` and `bookingVisibilityProvider(bookingId)`; `EventVisibility.fromJson`.
- **`PublicPeopleSection`** (shared/guests) on top of the citizen's own guest list: Public card with "X of Y open spots taken" and Make private (bottom sheet saying who will be asked); once private, Staying / No answer yet counts; the people who joined with their status. People who joined leave the editable list (their places count against it).
- **`PublicEventPage`** for someone who joined: "Do you still want to come?" with Keep my spot / Leave event (`POST /bookings/public/:id/answer`); a note once answered or when private; house rules when the owner set them (api#578).
- **Notification** `PUBLIC_EVENT_TURNED_PRIVATE` opens `/free-events/<bookingId>`.

## Left out

The design's "Left" count: the API removes someone who leaves, so there is nothing to count. Making the event public again from this screen (that is the booking's who-can-come step).
