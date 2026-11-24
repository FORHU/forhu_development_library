---
title: Package goes live, expiry, swap and the builder (diagrams)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
stateDiagram-v2
  [*] --> Waiting: Event Foxer adds a Supplier
  [*] --> Accepted: own listing or partner
  Waiting --> Accepted: Supplier joins
  Waiting --> Declined: Supplier declines (reason)
  Waiting --> Expired: 3 days, no answer
  Declined --> [*]: Swap or Remove
  Expired --> [*]: Swap or Remove
  Accepted --> Declined: Supplier leaves
```

```mermaid
flowchart LR
  O[Open: building the team] -->|every required Supplier accepted| S[Submitted]
  S -->|admin approves| L[Live for guests]
  L -->|a required Supplier leaves| O
```

## In plain words

Each Supplier asked has three days to answer, with a reminder after two. The Event Foxer hears about every answer. A package can go for review only when everyone it needs has said yes; the admin's approval puts it live. If someone the package needs leaves later, it goes back to being built so the Event Foxer can find someone else.
