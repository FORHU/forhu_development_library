---
title: Venue declines a booking with a reason and can block the day (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Venue declines a booking with a reason and can block the day

Issue: mobile#511. Mobile only. Canvas: Venue Foxer page (VenueDecline, VenueDetail).

## What the API takes today

- `PATCH /event-transactions/:id/review` `{ type, action: reject | decline, cause?: busy | other }`. Joi rejects unknown keys, so the reason and note are **not sent** until the API takes them (follow-up).
- `POST /venues/:id/blocked-dates` blocks a day (used by the calendar already).
- `GET /event-transactions/provider` rows carry `venueId` and `event.startAt`.

## Mobile

- `BookingDeclineReason` (`alreadyBooked`, `closed`, `notSuitable`, `other`), mapped to `DeclineCause` (`alreadyBooked` → `busy`, else `other`).
- `VenueRequest.venueId` read from the row (venues only).
- `BookingDeclineSheet` (`spaces/presentation/widgets/booking_decline_sheet.dart`): reasons (no note field: the API can't store one yet, so nothing typed is thrown away), "Also block {date} on my calendar" for a venue with a known date (ticked when the reason is Already booked or Closed, until the person changes it). Returns the choice; the caller sends it.
- `answerVenueRequest(accept: false)` and `declineBookedRequest` open the sheet instead of their dialogs, then decline, then block the day if asked. A failed block after a decline that went through says so and leaves the decline.

## Collisions

- `answerVenueRequest` is shared by the Requests page and the Venue and Provider Overviews; its signature doesn't change.
- `declineBookedRequest` loses its two-button dialog (busy / other): the reason picks the cause.
