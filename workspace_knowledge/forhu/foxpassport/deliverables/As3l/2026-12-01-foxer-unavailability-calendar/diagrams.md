---
title: Foxer unavailability on booking calendars and service on/off Diagrams
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Foxer unavailability on booking calendars and service on/off: diagrams and plain-language guide

## Plain-English summary

Think of a shared appointment book for each foxer, like the one a hair salon keeps.

- **Booked days.** When a client books a foxer, that day is written in the book. Other clients now see it crossed out in red and can't pick it.
- **Days off.** Foxers can also cross out days themselves, one day or a whole week, when they're on holiday or busy elsewhere. Clients see those days crossed out too, and aren't told why.
- **Turning a service off.** A foxer can pause a service. A paused service disappears from their profile and search, and nobody can book it, even with a saved link.

## What a client sees

```mermaid
flowchart TD
  A[Client opens a foxer's profile] --> B[Picks a service, package or 'Plan with']
  B --> C{Is the service turned on?}
  C -- No --> D["Shows: This service isn't currently offered"]
  C -- Yes --> E[Calendar opens]
  E --> F[Booked days and days off are crossed out in red]
  F --> G[Client picks a free day]
  G --> H{Still free when they book?}
  H -- Yes --> I[Booking goes ahead]
  H -- No, someone just took it --> J[Message: that date was just taken, pick another]
```

## What a foxer sees

```mermaid
flowchart TD
  A[Foxer opens Creator Dashboard → Calendar] --> B[Picks a start and end date]
  B --> C{Any booking in those days?}
  C -- Yes --> D[Refused: cancel or move that booking first]
  C -- No --> E[Days shown gray: you're unavailable]
  E --> F[Unblock any time]
```

## How the pieces connect

```mermaid
flowchart LR
  Client[Client's calendar] --> API[FoxPassport server]
  Foxer[Foxer's calendar] --> API
  API --> Book[(Bookings)]
  API --> Off[(Days off)]
  API --> Rule{Checks every booking:<br/>day free? service on?}
```

## Privacy

Clients only see that a day is unavailable. They never see who booked it, or why the foxer took it off. Only the foxer can add or remove their own days off.

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| EF / PF / VF | Event Foxer (builds event packages), Provider Foxer (offers services such as DJ or photographer), Venue Foxer (rents out a venue) |
| Booked day | Someone already booked this foxer that day |
| Day off / blocked day | The foxer marked themselves busy |
| Paused service | Turned off by the foxer: hidden and can't be booked |
| 409 | The server's way of saying "that's taken, try another" |
