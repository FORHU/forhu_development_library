---
title: D5 supplier withdrawal user journey
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# D5 supplier withdrawal user journey

## Plain-language summary

A supplier can leave a package for future bookings. The system must tell that apart from an invitation they simply declined or missed. If an optional item leaves, people can still book the package without it. Anyone with an unpaid booking affected by the change must see and accept the updated price before paying. Paid and confirmed bookings keep their agreed terms.

## Supplier and Citizen journey

```mermaid
flowchart TD
  A[Supplier receives an invitation] --> B{Supplier response}
  B -->|Declines or does not answer| C[Invitation stays retryable or replaceable]
  B -->|Accepts then leaves package| D[API records actual withdrawal]
  D --> E{Required item?}
  E -->|Yes| F[Block affected new booking and payment]
  F --> G[Event Foxer replaces supplier]
  E -->|No, optional| H[Package remains bookable without that item]
  H --> I[API removes item from preview and server quote]
  I --> J{Existing unpaid booking?}
  J -->|No| K[New booking sees current item list and price]
  J -->|Yes| L[Invalidate stale checkout; show revised price]
  L --> M{Citizen accepts revised price?}
  M -->|No| N[No payment; Citizen can cancel or wait]
  M -->|Yes| O[Payment proceeds at accepted amount]
  D --> P[Existing paid/confirmed bookings retain agreed terms]
```

## System responsibilities

```mermaid
flowchart LR
  Supplier --> API[API records withdrawal and prices]
  API --> DB[(Package and booking records)]
  API --> Web[Web shows unavailable item and revised quote]
  API --> Mobile[Mobile shows unavailable item and revised quote]
  Web -->|Citizen confirms| API
  Mobile -->|Citizen confirms| API
  API -->|Accepted amount only| Stripe[Stripe checkout]
```

## Glossary

| Term | Plain meaning |
|---|---|
| Ordinary decline/expiry | An invitation outcome that can still be retried or replaced. |
| Supplier withdrawal | A supplier who accepted a package invitation and later leaves it. |
| Optional item | A package item that may be omitted without blocking the rest of the booking. |
| Revised quote | A new server-calculated amount shown to the Citizen before payment. |
| Paid/confirmed commitment | A booking whose agreed amount and supplier obligations stay protected. |
