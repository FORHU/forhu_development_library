---
title: Supplier payouts in local currency, diagrams
status: planned
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Supplier payouts in local currency: diagrams

## Where the money goes

```mermaid
flowchart LR
  C[Customer pays PHP 1,000] --> S[Stripe, US account<br/>settles about USD 15.57]
  S --> W{72 hours passed,<br/>no problem reported?}
  W -- no --> H[Held]
  W -- yes --> R{Supplier's country}
  R -- US, UK, Singapore... --> T[Connect transfer]
  R -- Philippines, Japan... --> G[Global Payouts<br/>converts to PHP, JPY...]
  T --> B1[Supplier's bank]
  G --> B2[Supplier's bank]
```

The customer pays in their own currency. Stripe turns it into dollars because the account is American. When the Supplier is paid, Stripe turns it into the Supplier's currency.

## If the customer gets a refund

```mermaid
flowchart TD
  A[Refund or chargeback] --> B{Was the Supplier paid already?}
  B -- no --> C[Their payout is reduced or held]
  B -- yes, by Connect --> D[Stripe takes it back]
  B -- yes, abroad --> E[It can't be taken back.<br/>The owner decides how it is recovered: D21]
```
