---
title: Event Foxer package status (diagrams)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
flowchart LR
  B[Building: Suppliers answering] -->|every required Supplier accepted| R[Ready to send]
  R -->|Send for review| P[Admin review]
  P -->|approved| L[Live]
  P -->|rejected| X[Rejected: fix and resend]
  L -->|a required Supplier leaves| B
```

```mermaid
flowchart TD
  H[Home: Packages waiting] --> S[Package status]
  E[Events tab: status line] --> S
  S -->|Supplier waiting| M[Message them]
  S -->|Supplier declined or expired| O[Open in builder: swap or remove]
  S -->|everyone agreed| SR[Send for review]
```

## In plain words

An Event Foxer can now see, without opening the builder, which packages are stuck and on whom: who still has to answer and how many days they have, who said no and why, and when a package is ready to send. Home lists the packages that need a nudge, and each one opens a page that says what happens next.
