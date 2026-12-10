---
title: Bookings only for your own event (api#672) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Diagrams: bookings only for your own event

## In plain words

Someone could book another person's private event just by knowing its id, and members at level 5 got their booking confirmed without paying. That showed them the host's home address, and checking them in at the door would have paid the providers for a booking nobody paid for. Now you can only book your own event, and every booking waits for its payment.

## When money is released

```mermaid
flowchart LR
  P[Client pays] --> H[Money held by FoxPassport]
  H --> C{Booking completed?}
  C -->|check-in or marked done| O[Suppliers, venue owner, Event Foxer paid]
  O --> I[Investor share taken from the owner's payout, sent at the same time]
  C -->|cancelled and refunded| R[Refund, no payouts]
```
