---
title: Store a Supplier's decline reason and note (diagrams)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
sequenceDiagram
  participant V as Venue (phone)
  participant API
  participant EF as Event Foxer
  V->>API: Decline: reason "closed", note
  API->>API: Store reason and note on the line
  API-->>EF: Notification: "Sky Hall declined ... Closed that day"
  EF->>API: Open the booked event
  API-->>EF: Sky Hall · declined · Closed that day · "note"
```

## In plain words

When a venue or Provider turns down a booking, the reason they picked and any note they wrote are now saved, and the Event Foxer sees them in the notification and on the event, so they know whether to try another date or find someone else.
