---
title: Venue upload verification — diagrams
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## User journey

Reject missing, malformed and oversized images. Store a valid PNG as WebP and link the returned file to a new venue. No production or shared storage changes.

```mermaid
flowchart LR
  A[Synthetic image] --> B[Apply existing access rules]
  B -->|Allowed| C[Stored venue photo]
  B -->|Denied| D[Stop without changing records]
```

[Implementation and boundaries](architecture.md)
