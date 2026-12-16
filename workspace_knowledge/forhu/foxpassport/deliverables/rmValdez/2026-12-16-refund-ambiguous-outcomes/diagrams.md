---
title: Refund response outcomes in plain language
status: active
updated: 2026-12-16
created_by: rmValdez
updated_by: []
---

# When the refund provider's reply is unclear

## Plain-English summary

If the payment provider may have sent the money but the app did not receive its reply, the refund is held for checking. The app does not send the money again until someone confirms what happened.

## Outcome guide

```mermaid
flowchart TD
  A[Admin requests retry] --> B{Did provider give a definite rejection?}
  B -->|Yes| C[Return refund to failed]
  C --> D[Later retry can be requested]
  B -->|No, reply is unclear| E[Keep refund pending]
  E --> F[Check provider records]
  F --> G[Resolve before another retry]
```

| Term | Plain meaning |
| --- | --- |
| Failed | The provider definitely rejected the attempt; a later retry can be considered. |
| Pending | The provider may have accepted the refund; do not send another request yet. |
| Reconciliation | Compare the app's record with the provider's record to determine the outcome. |
| Idempotency key | A request identifier that lets the provider recognize a repeated request. |
