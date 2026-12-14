---
title: Citizen waitlist — diagrams
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## Citizen journey

A waitlist is a request for an opportunity. Only membership is in Phase 1. The remaining steps require further delivery and approval.

```mermaid
flowchart TD
  A[Package full] --> B[Join waitlist]
  B --> C[Check membership or leave]
  C -->|Still waiting| D[Receive an availability notice]
  D --> E{Claim valid and capacity available?}
  E -->|Yes| F[Continue to normal booking and payment]
  E -->|Expired| G[Release capacity once and offer to next eligible Citizen]
```

## Systems

```mermaid
flowchart LR
  A[Web or mobile] --> B[API verifies Citizen]
  B --> C[Membership records]
  C --> D[Future availability and claim process]
  D --> E[Existing booking and payment process]
```

## Account protection

```mermaid
flowchart TD
  A[Request] --> B{Authorized for this membership?}
  B -->|No| C[Refuse]
  B -->|Yes| D[Check current state and prevent duplicates]
```

| Term | Meaning |
|---|---|
| Membership | A request to wait |
| Claim | A future time-limited opportunity to continue to checkout |
| FIFO | Proposed first-in, first-out order, pending approval |
