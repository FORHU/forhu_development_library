---
title: Booking polish Diagrams & Guide
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Booking polish: plain-language guide

```mermaid
flowchart LR
  A[Review] --> B{Suppliers to ask?}
  B -- yes --> C[Waiting for Suppliers<br/>button: See it in Bookings]
  B -- no --> D[Pay<br/>Secured by Stripe · See the breakdown · Card only]
  D --> E[You're booked<br/>View ticket · Invite guests · Message the owner]
```

What changes for people: clearer words where the app pointed to the wrong place ("Tickets tab",
"View ticket" before any ticket exists), reassurance on the payment screen, and a quick way to
invite guests right after booking.
