---
title: Every Provider added to a package gets a request (diagrams)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
flowchart TD
  A[Event Foxer adds an item to the package] --> B{Whose listing?}
  B -->|Their own| C[Accepted]
  B -->|Venue with approved affiliation| C
  B -->|Gear or service that accepted them before| C
  B -->|Anyone else| D[Waiting: request sent to the Provider]
  D -->|Provider joins| C
  D -->|Provider declines with a reason| E[Declined: Event Foxer sees why]
  C --> F[Making it optional or required keeps the answer]
```

## In plain words

When an Event Foxer puts someone's gear or service in a package, that person is asked to join. People who already work with the Event Foxer, the Event Foxer's own listings, and venues they are approved at are in straight away. Making an item optional or required doesn't ask again.
