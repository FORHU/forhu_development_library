---
created_by: eyyannnn
updated_by: []
updated: 2026-12-21
---

# Waitlist hold: diagrams

```mermaid
flowchart LR
  A[Package full] --> B[You join the waitlist]
  B --> C[Someone cancels or a booking lapses]
  C --> D[Spot held for the first in line, 2 hours]
  D -->|books in time| E[Booked, off the waitlist]
  D -->|2 hours pass| F[Told it was released, off the waitlist]
  F --> G[Spot held for the next person]
```

**In plain words:** when a full event gets a free spot, the first person waiting gets it reserved just for them for 2 hours, and the app shows until when. If they don't book in time, it passes to the next person and the first one is told.
