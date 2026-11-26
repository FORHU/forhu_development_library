---
title: Diagrams - Event venue rule on web and mobile (app#427)
status: active
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Diagrams: Event venue rule on web and mobile (app#427)

## In plain words

Every event happens somewhere. Before, the website and the phone app let an organiser mark the venue as "optional" and let a guest remove it when booking. Now the venue is always part of the package, and if the system can't attach it, the organiser is told why instead of seeing a false "saved".

```mermaid
flowchart LR
  A[Organiser picks a venue] --> B{Venue attached?}
  B -- yes --> C[Submit or publish]
  B -- no --> D[Stop and show the reason]
  C --> E{API: has a venue?}
  E -- yes --> F[Event goes for review or is bookable]
  E -- no, VENUE_REQUIRED --> D
  G[Guest books] --> H[Venue always included]
```
