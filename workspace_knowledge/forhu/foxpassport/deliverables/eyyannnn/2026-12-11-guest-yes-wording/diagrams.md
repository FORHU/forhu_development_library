---
title: Wording for a guest without an account (api#651): diagrams
created_by: eyyannnn
updated_by: []
---

# Wording for a guest without an account (api#651): diagrams

## In plain words

A guest can't get a stamp until they sign up, so the booker sees that they still need to.

```mermaid
flowchart LR
  A[Guest says yes] --> B{Has an account?}
  B -- yes --> C[Going]
  B -- no --> D[Said yes, not signed up]
```
