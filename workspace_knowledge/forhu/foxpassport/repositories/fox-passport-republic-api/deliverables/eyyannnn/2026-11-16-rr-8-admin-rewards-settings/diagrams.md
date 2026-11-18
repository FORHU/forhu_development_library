---
title: RR-8 Admin settings and audit log Diagrams & Plain-Language Guide
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# RR-8: plain-language guide

**Summary.** The Token rewards (daily login, milestones, challenges, referrals, the rewards catalogue) have amounts and limits that today are fixed in the code. This work gives the admin team a control panel behind the scenes to change them without a new release, and keeps a record of every change: who, when, and what it was before and after. Tokens themselves can never be typed in by hand; the system is the only thing that creates them. Admins can also freeze an account's Tokens, or mark a booking as fraud, and see reports on how many Tokens are outstanding.

```mermaid
flowchart LR
  A[Admin changes a setting] --> B[Saved]
  B --> C[Change recorded: who, when, before, after]
  B --> D[App uses the new value]
```

**Glossary.** *Audit log*: the written history of changes. *Freeze*: pause an account's Tokens, no earning or spending. *Outstanding Tokens*: Tokens people hold that could still be spent, valued in pesos.
