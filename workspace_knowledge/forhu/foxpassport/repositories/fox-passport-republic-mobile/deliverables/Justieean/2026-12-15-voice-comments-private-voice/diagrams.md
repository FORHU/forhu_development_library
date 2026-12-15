---
title: Comment → private voice — diagrams
created: 2026-12-15
updated: 2026-12-15
created_by: Justieean
updated_by: []
---

# Comment → private voice — diagrams

## The flow in plain words

1. Someone leaves a voice comment on a video.
2. You tap their picture and see their Voice card.
3. You record a short hello. 50 Tokens are set aside, not spent yet.
4. They hear your hello and accept or decline.
   - If they accept, the 50 Tokens are spent and you both get 24 hours of voice-only chat.
   - If they decline, or don't answer within 48 hours, you get the Tokens back.
5. Either of you can pay 30 Tokens to extend the chat by another 24 hours.

```mermaid
flowchart LR
  C[Voice comment] --> V[Voice card]
  V --> R[Record hello<br/>50 Tokens held]
  R -->|short on Tokens| T[Top up by card] --> R
  R --> S[Request sent]
  S --> I[Their Requests inbox]
  I -->|Accept: charged| P[24 h voice-only chat]
  I -->|Decline or 48 h: refunded| X[Closed]
  P -->|Extend · 30| P
```
