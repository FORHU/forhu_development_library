---
title: Clear location filter on search and packages (api#182) Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Clear location filter on search and packages (api#182) Visual Diagrams & Plain-Language Guide

## In plain words

When browsing events or Foxers filtered by city/location, users previously had to clear *all* filters (losing their event type, date, specialty, or price filters) or manually delete the city text. Now a dedicated **Clear** button appears whenever a location filter is active and removes only the location filter immediately.

```mermaid
flowchart LR
  A[Active location filter\ne.g. Wedding in Cebu] --> B[Clear location button visible]
  B --> C[User clicks Clear location]
  C --> D[Removes city/country/lat/lng only\nKeeps category, date, specialty, max price]
  D --> E[Results update immediately\nClear button hides]
```
