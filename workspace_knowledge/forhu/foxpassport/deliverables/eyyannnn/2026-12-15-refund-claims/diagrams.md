---
title: Refund claims in plain words
status: in review
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
---

# In plain words

Think of a refund as a single cheque. Before, two clerks could each see "not refunded yet" at the same moment and each write a cheque. Now the first clerk puts a stamp on the file ("claimed") before writing, and the second clerk sees the stamp and stops. The cheque also has a serial number, so the bank refuses a second one with the same number.

```mermaid
sequenceDiagram
    participant A as Request 1
    participant B as Request 2
    participant DB as Database
    participant S as Stripe
    A->>DB: claim (only if still open)
    B->>DB: claim (only if still open)
    DB-->>A: you got it
    DB-->>B: already taken (409)
    A->>S: refund, with its key
    S-->>A: refunded once
```

If Stripe refuses, the claim is given back so the person can try again.
