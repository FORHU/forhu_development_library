---
title: Payout and follow input validation — diagrams
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## User journey

Bad pagination returns 400. Counts, followers and following for a missing account return 404. Private profiles retain the existing permission checks.

```mermaid
flowchart LR
  A[Request] --> B[Apply existing access rules]
  B -->|Allowed| C[400 or 404 for invalid input]
  B -->|Denied| D[Stop without changing records]
```

[Implementation and boundaries](architecture.md)
