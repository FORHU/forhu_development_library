---
title: Places v1 on the web (app#444) – diagrams
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Diagrams: app#444 (v1)

```mermaid
flowchart TD
  A[My places page] --> F[Place form]
  B[Request: own idea] --> C[Place chooser] --> F
  E[Event Builder] --> C
  F -->|POST /places| P[(Your places)]
  C -->|choose| R[Request at the Place]
  C -->|choose| T[Package at the Place: PUT /event-templates/:id/place]
  T --> K[Cards show the Place's name and city]
```

**In plain words:** you can now save your own places, like your home or a garden, on the website. You can use one when you ask a Foxer for your own idea, and a Foxer can hold a package at one of theirs instead of a venue. Others only ever see the place's name and city, never the address.
