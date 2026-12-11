---
title: Paying for voice messages on the phone, in plain words
status: active
updated: 2026-12-11
created_by: eyyannnn
updated_by: []
---

# How it works

```mermaid
flowchart TD
  A[Open a private chat] --> B{Messages left?}
  B -- Yes --> C[Tap to record and send]
  B -- No --> D[Get messages with Tokens]
  D --> C
  C --> E{Payer stops?}
  E -- Yes --> F[Other person can pay instead]
```
