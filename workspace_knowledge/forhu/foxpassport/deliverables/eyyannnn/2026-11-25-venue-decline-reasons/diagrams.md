---
title: Venue declines a booking with a reason and can block the day (diagrams)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
flowchart TD
  D[Venue taps Decline] --> S[Why can't Sky Hall host this?]
  S -->|pick a reason, note for Other| B{Also block the day?}
  B -->|yes| X[Decline, then block the day]
  B -->|no| Y[Decline]
  X -->|block failed| T[Declined; block it from the calendar]
```

## In plain words

When a venue says no to a booking, it now picks why (already booked, closed that day, doesn't suit the event, or something else) and can close that day on its calendar at the same time, so it isn't asked again for the same date. The Event Foxer will see the reason once the server can store it; for now they're told the venue can't host it.
