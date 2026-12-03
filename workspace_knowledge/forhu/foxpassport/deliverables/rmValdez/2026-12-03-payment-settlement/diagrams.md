---
title: Payment Settlement — Diagrams & Plain-Language Guide
status: active
updated: 2026-12-03
created_by: rmValdez
updated_by: []
---

# Payment Settlement, in plain words

## Summary

A booking can be paid two ways on the website: the normal **Pay** on the booking, or **Pay Now** on the event's page. Today the two don't see each other, like two cashiers who don't share a till. So someone can pay twice, and paying with **Pay Now** takes the money but leaves the booking unconfirmed: no check-in at the door, no passport stamp.

After this fix there's one till. Whichever button is used, the booking knows what's been paid. Once it's paid, both buttons say "already paid", and the booking is confirmed so the guest can check in and get their stamp.

Nobody has paid with **Pay Now** yet, so no real money was affected.

## What the booker sees

```mermaid
flowchart TD
  A[Booker taps Pay or Pay Now] --> B{Anything still owed?}
  B -- No --> C[Already paid]
  B -- Yes --> D{Another payment started and not finished?}
  D -- It already went through --> C
  D -- Not finished --> E[That one is cancelled]
  D -- None --> F[Card form]
  E --> F
  F --> G[Paid]
  G --> H[Booking confirmed]
  H --> I[Checked in at the door]
  I --> J[Passport stamp]
```

## How the parts connect

```mermaid
flowchart LR
  P1[Pay on the booking] --> T[(One till: what's been paid)]
  P2[Pay Now on the event page] --> T
  T --> S[Settle: confirm booking, approve suppliers]
  S --> D[Door check-in and stamp]
  S --> O[Suppliers paid after the event]
```

## Who can pay

```mermaid
flowchart TD
  A[Someone tries to pay] --> B{Are they the person who booked?}
  B -- No --> X[Refused]
  B -- Yes --> C{Anything still owed?}
  C -- No --> Y[Already paid]
  C -- Yes --> Z[Can pay what's left]
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Booking | A person's reservation for an event. |
| Confirmed | Paid in full; the guest can be checked in. |
| Lines | The venue, gear and talent in the booking. |
| Approved line | The supplier will be paid for it after the event. |
| Settlement | The single check after any payment: is it fully paid? Then confirm and approve. |
| Event checkout / Pay Now | The payment panel on the event's web page. |
| PaymentIntent / Pay | The normal way to pay a booking, on web and mobile. |
