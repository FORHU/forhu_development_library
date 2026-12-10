---
title: Pay Now bookings refund on cancel (api#663) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Diagrams: Pay Now bookings refund on cancel

## In plain words

A citizen can pay for an event in two ways. If they used "Pay Now" and then
cancelled, the system looked for their payment in the wrong place, didn't
find it, and told them nothing had been paid: they got no money back. Now it
looks in both places, so they get the refund the cancellation policy gives.

```mermaid
flowchart LR
  C[Citizen cancels] --> F[Find the booking's payments]
  F --> A[Booking payment invoice]
  F --> B[Pay Now invoice]
  A --> R[Refund by the cancellation policy]
  B --> R
```
