---
title: Included items have no price and are never add-ons (api#494) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Diagrams: included items vs add-ons

## In plain words

When a host builds a venue, each feature goes in one of two boxes:

- **Standard Features (Included):** part of the rental, free. No price can be set.
- **Monetized Add-ons:** optional extras the guest pays for.

A feature can only be in one box. Moving it to Included removes its price;
moving it back to Add-ons lets the host set a price again. The server refuses
a venue that breaks either rule, so a guest is never charged twice.

```mermaid
flowchart LR
  P[Feature in palette] -->|drop on Standard Features| I[Included, price 0]
  P -->|drop on Add-ons| A[Add-on, host sets price]
  A -->|move to Standard Features| I
  I -->|move to Add-ons| A
  I --> S[Save venue]
  A --> S
  S --> V{API check}
  V -->|price on Included, or in both| R[Refused with a clear message]
  V -->|ok| OK[Saved]
```
