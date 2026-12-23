---
title: Booking field errors, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# What the citizen sees

```mermaid
flowchart LR
  A[Tap Next with the street empty] --> B[Message at the top]
  A --> C[Street box turns red: Add the street]
  C --> D[Type the street]
  D --> E[Red mark goes away]
```

In plain words: when something is missing, the box that needs filling turns red and says what to add, so the guest does not have to hunt for it.
