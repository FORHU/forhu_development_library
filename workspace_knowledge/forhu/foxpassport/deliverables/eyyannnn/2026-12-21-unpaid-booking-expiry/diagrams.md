---
created_by: eyyannnn
updated_by: []
updated: 2026-12-21
---

# Unpaid booking expiry: diagrams

```mermaid
flowchart LR
  A[Citizen books, Suppliers agree] --> B[24 hours to pay]
  B -->|paid| C[Booked]
  B -->|not paid| D[Every 5 minutes the sweep runs]
  D --> E[Booking cancelled, date free again]
  E --> F[Booker and guests are told]
```

**In plain words:** if someone doesn't pay in time, the app now cancels the booking within a few minutes on its own, frees the date for others, and tells them why. Before, the booking could sit there holding the date until someone happened to open it.
