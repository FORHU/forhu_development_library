---
title: Door team for guests on web - diagrams
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# In plain words

A guest sees who is allowed to check them in: each person's photo, name and part. A stranger holding up a phone is not on that list.

```mermaid
flowchart LR
  A[Guest opens booking or invitation] --> B{Door team sent?}
  B -- yes --> C[Who runs the door]
  B -- no --> D[Nothing extra]
```
