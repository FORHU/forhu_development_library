---
title: Venue category filter — diagrams
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## User journey

Changing a category uses the real list endpoint. Venue cards support the list response and server-rendered data.

```mermaid
flowchart LR
  A[Category selection] --> B[Apply existing access rules]
  B -->|Allowed| C[Matching venue list]
  B -->|Denied| D[Stop without changing records]
```

[Implementation and boundaries](architecture.md)
