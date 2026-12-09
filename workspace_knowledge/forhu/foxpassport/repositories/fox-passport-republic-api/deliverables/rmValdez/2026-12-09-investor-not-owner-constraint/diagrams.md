---
title: Investor can't be a Venue or Event Foxer, in the database (api#628) — diagrams
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Investor not owner constraint — diagrams

In plain words: an account that funds projects (Investor) can't also own venues or run events. The app already refused this; now the database refuses it too, so no screen, script or bug can create such an account. The two test accounts that broke the rule have been fixed.

```mermaid
flowchart LR
  A[Role change] --> B{Code check}
  B -->|Investor + Venue/Event Foxer| R[Refused, clear message, audit row]
  B -->|ok| C{Database CHECK}
  C -->|Investor + Venue/Event Foxer| X[Refused by users_investor_not_owner]
  C -->|ok| S[Saved]
```
