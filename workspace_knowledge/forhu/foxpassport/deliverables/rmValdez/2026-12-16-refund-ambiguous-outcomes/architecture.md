---
title: Refund protection after an ambiguous Stripe response
status: active
updated: 2026-12-16
created_by: rmValdez
updated_by: []
---

# Refund protection after an ambiguous Stripe response

## How it works

The API atomically claims a failed refund before calling Stripe. If Stripe returns a definite client rejection, the claim returns to `failed` and an administrator can retry. If the request times out or Stripe returns an outcome that may follow acceptance (408, 409, 5xx, or a transport error), the claim stays `pending`. A later retry is refused until the payment state is reconciled against Stripe.

The fix is contained in the refund service and its regression tests. It adds no schema, endpoint, or client contract changes.

## Integration and safety boundaries

- Affected layer: API service and refund integration tests.
- Existing status claim remains the concurrency boundary.
- The API must not create a new retry idempotency key while an earlier Stripe outcome is unknown.
- Reconciliation is a human/operational follow-up; this change does not query or mutate shared Dev or production.
- Authentication and authorization behavior are unchanged.
- Zero-decimal currency conversion is explicitly outside this correction and remains a separate financial review item.

## Data flow

```mermaid
sequenceDiagram
  participant Admin
  participant API
  participant DB
  participant Stripe
  Admin->>API: retry failed refund
  API->>DB: atomically claim as pending
  DB-->>API: claim won
  API->>Stripe: create refund with idempotency key
  alt definite client rejection
    Stripe-->>API: rejected response
    API->>DB: return claim to failed
  else ambiguous outcome
    Stripe--xAPI: accepted or unknown; response lost/error
    API->>DB: keep pending
    API-->>Admin: reconciliation required
  end
```
