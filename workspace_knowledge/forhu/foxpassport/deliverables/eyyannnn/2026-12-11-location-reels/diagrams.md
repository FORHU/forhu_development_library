---
title: Location-based reels (api#646): diagrams
created_by: eyyannnn
updated_by: []
---

# Location-based reels (api#646): diagrams

## In plain words

People see videos from their own city first, then from further away.

```mermaid
flowchart TD
  V[Viewer shares location] --> U[Unseen reels]
  U --> C[Their city] --> P[Their province] --> N[Their country] --> E[Everywhere else]
  E --> S[Then seen reels, same order]
```
