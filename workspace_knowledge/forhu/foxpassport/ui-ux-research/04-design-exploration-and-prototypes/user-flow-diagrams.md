---
title: User Flow Diagrams
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# User Flow Diagrams

> **Phase:** Day 4 — Phase 4 (`Planned`)

Mermaid user flow diagrams comparing current vs. proposed journeys for Experience Discovery, Collections & Organization, and Booking.

## Web proposed flows (hypotheses)

These flows stay within existing Web destinations. They are planning artifacts, not claims that runtime behavior has been verified. Preserve current routes and page structure.

### Experience discovery

```mermaid
flowchart TD
    A[Open existing browse or search route] --> B[Set supported search, date, category, or location context]
    B --> C{Results found?}
    C -->|Yes| D[Compare result cards and visible availability context]
    D --> E[Open existing package, venue, place, or provider detail]
    E --> F{Continue?}
    F -->|Review details| E
    F -->|Start booking| G[Existing booking or match request flow]
    C -->|No| H[Explain no matches and offer clear filter adjustment]
    H --> B
```

### Booking and payment

```mermaid
flowchart TD
    A[Select experience on existing detail route] --> B[Configure date and options]
    B --> C[Review price, fees, and unresolved provider details]
    C --> D{Price and required details valid?}
    D -->|No| E[Pause payment and explain manual price check or missing detail]
    D -->|Yes| F{Action type?}
    F -->|Request or quotation| G[Submit request and show awaiting provider response]
    F -->|Direct reservation| H[Continue to payment]
    H --> I{Payment result?}
    I -->|Confirmed| J[Show confirmed status and next steps]
    I -->|Pending or uncertain| K[Show pending status and safe next action]
    I -->|Failed| L[Explain failure and offer retry or support]
    G --> M[Update citizen when provider responds]
```

### Validation before design approval

- Confirm actual Web route transitions and status vocabulary in an authorized synthetic Citizen session.
- Confirm which booking paths can request a quotation versus proceed directly to checkout.
- Review refund and ambiguous payment copy with an independent financial reviewer before implementation.
- Collections flow remains pending until current saved-item behavior and the Truffle reference are verified.