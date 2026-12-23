---
title: Event chat on confirmation, diagrams
created_by: eyyannnn
updated_by: []
---

# In plain words

```mermaid
flowchart LR
  A[Event booked and paid] --> B[Group chat made, host inside]
  B --> C{Public or private?}
  C -- public --> D[Each person who joins is added]
  C -- private --> E[Each guest who accepts is added]
  D --> F[Chat closes when the event ends or is cancelled]
  E --> F
```

As soon as an event is booked, its group chat is there with the host. People join it as they join the event or accept the invitation.
