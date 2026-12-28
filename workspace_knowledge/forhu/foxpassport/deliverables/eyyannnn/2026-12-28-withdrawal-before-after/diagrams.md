---
title: Withdrawal price review Before and After, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# In plain words

When a Supplier drops out of a booked event, the customer is asked to accept a new price. The screen only showed the new price. It now shows the old price and the new price side by side, so the customer can see what changed before accepting.

```mermaid
flowchart LR
  A[Supplier drops out] --> B[Customer opens the booking]
  B --> C[Card shows Before and After]
  C --> D[Customer accepts the new price]
```
