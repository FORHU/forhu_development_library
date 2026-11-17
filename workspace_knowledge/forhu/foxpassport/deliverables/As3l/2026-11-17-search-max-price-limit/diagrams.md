---
title: Search Max Price limit Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-17
created_by: As3l
updated_by: []
---

# Search Max Price limit Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/As3l/2026-11-17-search-max-price-limit/diagrams.md`.

---

## 1. What Is This Fix in Plain English?

- **Real-world analogy:** a price tag gun that won't print an amount the shop never charges.
- **The problem it solves:**
  - You could type any amount, even a negative one, into Max Price.
  - The page quietly changed it without saying why.
  - A broken price in the link could make the search fail.
- **What changes for the user:**
  - The field says plainly when an amount is too high or not valid, and it doesn't apply that amount.
  - The highest allowed amount is shown under the field.
  - A broken link just shows results with no price filter.

---

## 2. User Journey

```mermaid
flowchart LR
    A(["Visitor types a Max Price"]) --> B{"Valid? above 0, up to 9,999,999.99"}
    B -- "Yes" --> C["Filter applied, results update"]
    B -- "No" --> D["Message under the field, nothing applied"]
```

## 3. Request Path

```mermaid
flowchart LR
    U["URL ?maxPrice="] --> P["App: maxPriceParam()"]
    P --> F["Search fetchers"]
    F --> API["API: maxPriceFilter()"]
    API --> DB[("Prisma price lte")]
```
