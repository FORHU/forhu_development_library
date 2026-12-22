---
title: Citizen polish diagrams
created_by: eyyannnn
updated_by: []
---

# In plain words

```mermaid
flowchart LR
  A[Look at a screen] --> B{Looks broken?}
  B -- no --> A
  B -- yes --> C[Fix it and add a test] --> A
```

We look at each screen a citizen sees, fix what looks wrong, and check each fix with a test.
