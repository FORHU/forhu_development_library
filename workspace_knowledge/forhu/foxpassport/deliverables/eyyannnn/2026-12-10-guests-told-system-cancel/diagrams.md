---
title: Guests told when the system cancels - diagrams
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# In plain words

If a booking is cancelled because nobody paid or answered in time, its invited guests now get told, so nobody turns up with a ticket that no longer works.

```mermaid
flowchart LR
  A[Time runs out] --> B[System cancels the booking]
  B --> C{Guest has an account?}
  C -- yes --> D[Notice in the app]
  C -- no, email only --> E[Email]
```
