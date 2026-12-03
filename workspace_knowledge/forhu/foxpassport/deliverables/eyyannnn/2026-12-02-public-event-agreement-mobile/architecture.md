---
title: Owner agrees before an event goes public, mobile, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Owner agrees before an event goes public (mobile): architecture (mobile#571)

Screens 6, 18–22 and 24–28 of the public-events design, on api#578 (PR api#582). Stacked on mobile#575 (C), itself on mobile#573 (A).

## Change

- **`shared/public_agreements/`:** models (party, view, booking summary, request), repository (`/public-agreements` mine, agree, decline, counter; citizen view and accept; booking total and currency from `GET /bookings/:id`), providers, actions (including book as private).
- **Owner (venue owner or Event Foxer):** `/public-requests` list and `/public-requests/:id` request (terms, Agree, Change terms, Decline with an optional reason in its own sheet); `ChangeTermsPage` (fewer open spots, house rules).
- **Citizen:** `/public-agreement/:bookingId`: request sent / waiting for everyone (parties and their answers), changed terms to accept, everyone agreed (pay by), booked and public, declined (reason) or no answer; Book as private (instead) stops asking and pays.
- **Booking flow:** a public booking makes the booking and saves who can come, then opens the agreement page; nothing is paid. Review's button reads "Send request". A failed save stays on Review to send again. Private bookings pay as before.
- **Payments:** `PaymentsRepository.payDue` sends only the booking (the server sets amount and currency since api#561).
- **Notifications:** requests and reminders open `/public-requests`; agreed, declined, changed terms and no answer open `/public-agreement/<bookingId>`.

## Left out

The design's "Note to Dani" on changed terms (the API has no field), "Message owner", "Find another venue", "Cancel request" and "Ask again" (no API calls for them), and an entry to requests outside notifications.
