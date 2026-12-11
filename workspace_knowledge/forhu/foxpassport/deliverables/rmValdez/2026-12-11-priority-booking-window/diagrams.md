---
title: Verified Citizen priority booking window (api#675) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-11
---

# Diagrams: Verified Citizen priority booking window

## In plain words

An Event Foxer can choose two dates for a package: when Citizens with a
verified ID can start booking, and when everyone can. Verified Citizens get a
head start. Booking early never skips paying. If no dates are set, the package
books exactly as it does today.

## Timeline example

```mermaid
timeline
    title Booking opens for each group
    Dec 10 9:00 : Verified Citizens (priority window)
    Dec 15 9:00 : Everyone (public window)
```

## Booking check (runs before anything is created)

```mermaid
flowchart TD
    A[Citizen books a package] --> B{Public opening date set?}
    B -- no --> OK[Continue: capacity, price, reservation, payment]
    B -- yes --> C{Now past the public date?}
    C -- yes --> OK
    C -- no --> D{Priority date reached and identity verified?}
    D -- yes --> OK
    D -- no --> R[Refused with the date it opens for them. Nothing is created]
```
