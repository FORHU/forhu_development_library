---
title: Package calendar and pay-by deadline, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# In plain words

When someone picks a date for a package, the calendar used to close only the days the venue and the host were busy. A DJ or a piece of gear could still be taken, and the booking then failed. The calendar now also closes those days. Once every Supplier has agreed, the booker has 24 hours to pay or the booking is cancelled; the app can now be told that deadline, so it can say "Pay by ...".

```mermaid
flowchart LR
  A[Citizen opens the calendar] --> B[Venue and host days closed]
  A --> C[Service and gear days closed - new]
  D[Every Supplier agreed] --> E[24 hours to pay]
  E --> F[App shows Pay by - new]
  E --> G[Not paid in time: booking cancelled]
```
