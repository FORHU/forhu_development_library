---
title: Event place picker, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# What the citizen sees

```mermaid
flowchart LR
  A[Where is the event?] --> B{Pick from the list}
  B -->|A venue booked for those days| C[Venue and its address]
  B -->|A saved place| D[Place and its address]
  B -->|Somewhere else| E[Type the address in labelled boxes]
  C --> F[Review shows the place]
  D --> F
  E --> F
```

In plain words: instead of typing anything into one box, the guest picks the venue they already booked or one of their saved places. Only for a new place do they type an address, in separate labelled boxes, so the provider always gets a full address.
