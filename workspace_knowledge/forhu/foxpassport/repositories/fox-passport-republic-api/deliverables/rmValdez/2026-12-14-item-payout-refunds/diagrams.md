---
title: Item payout refunds for API 702 — diagrams
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## What happens after a refund

A customer receives a refund after a completed booking. If the supplier already received money, an administrator handles recovery manually.

```mermaid
flowchart TD
  A[Customer refunded] --> B{Supplier paid?}
  B -->|Yes| C[Record amount owed]
  B -->|No| D[Stop payout]
```

## Systems involved

```mermaid
flowchart LR
  A[Payment processor] --> B[FoxPassport API] --> C[Payout records]
```

## Access and safeguards

```mermaid
flowchart LR
  A[Refund notice] --> B{Verified event or authorized admin?}
  B -->|Yes| C[Check booking and payout]
  B -->|No| D[Reject]
```

| Term | Meaning |
|---|---|
| Net payout | Supplier's share after fees |
| Manual recovery | An administrator follows up on money already sent |
