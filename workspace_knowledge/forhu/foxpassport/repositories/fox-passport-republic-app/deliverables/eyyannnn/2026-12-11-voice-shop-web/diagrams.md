---
title: Paying for voice messages, in plain words
status: active
updated: 2026-12-11
created_by: eyyannnn
updated_by: []
---

# How it works

In a private chat between two citizens, one person pays for the voice messages.

```mermaid
flowchart TD
  A[Open the chat] --> B{Messages left?}
  B -- Yes --> C[Record and send]
  B -- No --> D[Buy with Tokens or money]
  D --> C
  C --> E{Payer stops?}
  E -- Yes --> F[Other person can pay instead]
```
