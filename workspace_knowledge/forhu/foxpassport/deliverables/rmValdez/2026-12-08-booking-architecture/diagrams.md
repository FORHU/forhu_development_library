---
title: Booking Architecture (Proposed) Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Booking Architecture (Proposed) Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

Today each kind of thing you can book (a package, a venue, a service, gear) has its own booking system, and "public or private" is treated almost like a kind of booking. The proposal describes every booking the same way: **what** you book (a ticket, a reservation, an activity session or a package), **how it gets confirmed** (straight away, after someone approves, or after a price quote), and a few **settings** (who can see it, how and when you pay, how many people). The existing booking systems stay as they are underneath; they just follow one shared set of steps, so the app feels the same whatever you book.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Find something] --> B{What is it?}
  B --> C[Ticket]
  B --> D[Reservation]
  B --> E[Activity session]
  B --> F[Package]
  C & D & E & F --> G{How is it confirmed?}
  G --> H[Straight away]
  G --> I[After approval]
  G --> J[After a price quote]
  H & I & J --> K[Same steps after: pay, confirm, check in, stamp]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

One booking core, with each way of booking adding only what's special about it. Every booking still happens at exactly one Venue or Place.

## 4. Privacy & Access Control (Why Data Is Safe)

Who can see and book something stays decided by the server, as today: private events by invitation, Place addresses never shown, blocked people kept apart.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Booking method | What is booked: ticket, reservation, activity session or package |
| Visibility | Who can find and book it: Public, Private (invited only), Unlisted (link only) |
| Workflow | How a booking is confirmed: straight away, after approval, or after a price quote |
| Venue / Place | A business location with an owner (Mayor) / a private location like a home |
