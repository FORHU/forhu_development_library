---
title: All-inclusive pricing: diagram
status: active
updated: 2026-12-31
created_by: rmValdez
updated_by: []
---

# Adding an item before paying

```mermaid
flowchart TD
  A[Customer opens an unpaid booking] --> B[API gives each item's whole price]
  B --> C[Customer adds one]
  C --> D[Total goes up by that price]
  D --> E{Supplier answers}
  E -->|Yes| F[Customer pays the new total]
  E -->|No, or no answer| G[Total goes back down]
  G --> F
```
