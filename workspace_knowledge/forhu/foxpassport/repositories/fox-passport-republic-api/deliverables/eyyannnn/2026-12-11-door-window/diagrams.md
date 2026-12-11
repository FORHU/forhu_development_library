---
title: 3-hour check-in window (api#597): diagrams
created_by: eyyannnn
updated_by: []
---

# 3-hour check-in window (api#597): diagrams

## In plain words

The door can only check people in around the event itself.

```mermaid
flowchart LR
  A[Scan at the door] --> B{From 3 h before the start to 3 h after the end?}
  B -- yes --> C[Checked in]
  B -- no --> D[Refused, nothing paid out]
```
