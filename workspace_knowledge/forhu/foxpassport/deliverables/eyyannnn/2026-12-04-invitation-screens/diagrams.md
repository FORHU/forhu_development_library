---
title: Invitation screens: how it works
status: active
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Invitation screens: how it works

```mermaid
flowchart TD
  A[Email invitation] --> B[Envelope opens into a ticket]
  B -->|Can't make it| C[Host is told]
  B -->|I'm going| D{Has an account?}
  D -->|Yes| E[Host is told; pass is ready]
  D -->|No| F[Sign up on the same page, or later]
  F -->|Signs up with the invited email| E
```

In everyday words: a guest opens the invitation and answers. Someone already on FoxPassport is done at once. Someone new signs up first, and only then is the host told they're coming.
