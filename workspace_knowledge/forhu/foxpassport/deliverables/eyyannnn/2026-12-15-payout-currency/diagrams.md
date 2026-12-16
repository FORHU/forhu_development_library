---
title: Payout currency (api#785) — guide
status: active
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
---

# Payout currency: plain-language guide

A customer paying in yen should lead to the provider being paid in yen.

```mermaid
flowchart LR
    A[Customer pays in the country's currency] --> B[Booking completed]
    B --> C[Payout records that currency]
    C --> D[Stripe transfer in the same currency]
```

The "Pay Now" panel for events only charges pesos, so it now refuses a booking priced in any
other currency.
