---
title: Foxer agreements, diagrams
status: active
updated: 2026-12-28
created_by: rmValdez
updated_by: []
---

# Foxer agreements: how it works

```mermaid
flowchart LR
  A[Admin prepares the agreement] --> B[Sent to the Foxer]
  B --> C{Foxer reads it}
  C -->|Accepts| D[Admin signs for the company]
  C -->|Declines| E[Closed]
  D --> F[Active]
  F --> G[Changed by a new agreement]
  F --> H[Ends or expires]
```

The Foxer reads the text and the terms, ticks "I agree" and accepts. An admin then signs for the company, and the agreement is active. Neither side can change it after that. A change is a new agreement that both sign.

If nobody signs within 30 days, it closes and a new one is needed.

The step where the Foxer reads and accepts has no screen yet.
