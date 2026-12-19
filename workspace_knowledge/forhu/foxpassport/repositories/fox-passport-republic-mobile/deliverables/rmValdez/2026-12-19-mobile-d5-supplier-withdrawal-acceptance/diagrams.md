---
title: Mobile D5 Supplier Withdrawal Price Review Guide
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# Mobile D5 Supplier Withdrawal Price Review Guide

## What changes for a Citizen

When a Supplier can no longer provide an item in an event package, the Citizen sees that the item is unavailable and sees the updated booking total. If the price can be accepted automatically, the Citizen must approve it. If the host must review the price, the app explains that and does not show an accept button.

## User journey

```mermaid
flowchart TD
  A[Open a booked event] --> B{Supplier withdrew?}
  B -->|No| C[Use booking as usual]
  B -->|Yes| D{Can the API calculate the new total?}
  D -->|Yes| E[Review updated total]
  E --> F[Citizen accepts]
  F --> G[App refreshes booking]
  D -->|No| H[Host must check price]
```

## Roles and safeguards

| Part | Responsibility |
|---|---|
| Mobile app | Explain the change and send the Citizen's acceptance |
| Booking API | Decide the updated price and validate acceptance |
| Citizen | Review and accept the revised price |
| Host | Review cases the API cannot price automatically |

The app never recalculates the booking total or charges the Citizen for an unapproved change.
