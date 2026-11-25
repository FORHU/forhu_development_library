---
title: Send and show a Supplier's decline reason and note (diagrams)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
sequenceDiagram
  participant V as Venue / Provider (app)
  participant API
  participant H as Event Foxer (app)
  V->>V: Decline → pick a reason, optional note
  V->>API: PATCH review {action, reason, note}
  API-->>H: "A Supplier declined: closed that day"
  H->>API: GET booked event
  API-->>H: declined line with reason and note
  H->>H: "Declined: closed that day" + "Roof repairs that week"
```

## In plain words

When a venue or Provider says no, they pick why and can add a short note. "Something else" needs a note. The person running the event then sees the reason and the note on that event, so they know whether to ask again or find someone else.
