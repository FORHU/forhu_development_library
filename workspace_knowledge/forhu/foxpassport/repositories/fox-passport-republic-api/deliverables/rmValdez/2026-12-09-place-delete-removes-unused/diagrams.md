---
title: Deleting an unused Place removes its address and coordinates (api#641) — diagrams
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Place delete removes unused — diagrams

In plain words: when someone deletes a Place they saved but never used, it is now really gone, address and map pin included. A Place that an event, request or Passport stamp still points to is only hidden from their list, because those still need its name, city or address.

```mermaid
flowchart LR
  A[Owner deletes a Place] --> B{Their Place?}
  B -->|no| N[Not found]
  B -->|yes| C{Used by an event, package, request, stamp or location change?}
  C -->|no| D[Row removed: address and coordinates gone]
  C -->|yes| E[Archived: hidden from their list, kept for the links]
  D -.->|database refuses because a link appeared| E
```
