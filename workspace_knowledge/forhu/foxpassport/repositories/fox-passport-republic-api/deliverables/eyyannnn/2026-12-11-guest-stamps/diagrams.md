---
title: Guest stamps, in plain words
status: active
updated: 2026-12-11
created_by: eyyannnn
updated_by: []
---

# How it works

```mermaid
flowchart TD
  A[Guest is checked in at the door] --> B{Has an account?}
  B -- Yes --> C[Stamp in their passport]
  B -- No --> D[Signs up with the invited email] --> C
```
