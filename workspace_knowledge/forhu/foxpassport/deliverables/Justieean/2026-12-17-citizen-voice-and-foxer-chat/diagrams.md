---
title: Citizen voice requests and Foxer chat: diagrams
status: active
updated: 2026-12-17
created_by: Justieean
updated_by: []
---

# In plain words

Citizens meet other citizens through public comments and videos. To talk privately, a citizen records a short hello and sends it. If the other person accepts, they chat by voice in Messages. Nothing is charged for now. Talking to a Foxer is simpler: a citizen just opens a chat and types.

```mermaid
flowchart TD
  A[Citizen sees a comment or profile] --> B[Voice card: record a hello]
  B --> C{Other citizen answers}
  C -->|Accept| D[Voice chat in Messages]
  C -->|Decline or 48 h| E[Request closes]
  F[Citizen opens a Foxer] --> G[Typed chat opens at once]
```
