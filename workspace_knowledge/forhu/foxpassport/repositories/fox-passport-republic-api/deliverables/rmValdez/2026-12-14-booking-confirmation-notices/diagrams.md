---
title: Booking confirmation notices — diagrams
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## User journey

A guest receives one email and one notification. A distinct organizer receives one notification. A replay produces no new notices.

```mermaid
flowchart LR
  A[Payment settlement] --> B[Apply existing access rules]
  B -->|Allowed| C[Guest and organizer notices]
  B -->|Denied| D[Stop without changing records]
```

[Implementation and boundaries](architecture.md)
