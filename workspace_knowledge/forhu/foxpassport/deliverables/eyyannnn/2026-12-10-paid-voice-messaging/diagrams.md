---
title: Paid voice messaging and Token top-up - diagrams
status: planned
created_by: eyyannnn
updated: 2026-12-10
---

# In plain words

Two citizens talk by voice. One of them pays: they have a number of messages left, and every message in that chat takes one, whoever sends it. When it reaches zero, someone buys more. Typing to a Foxer is free, and so is the event group chat.

```mermaid
flowchart TD
  A[Send a message] --> B{Event group chat?}
  B -- yes --> F[Voice, free]
  B -- no --> C{Is either person a Foxer?}
  C -- yes --> T[Typed, free]
  C -- no --> D{Payer has messages left?}
  D -- yes --> E[Voice, take one from the payer]
  D -- no --> G[Buy a package with money or Tokens]
```
