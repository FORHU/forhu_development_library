---
title: Places v1 on mobile (mobile#533) – diagrams
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Diagrams: mobile#533 (v1)

```mermaid
flowchart TD
  A[Passport: My places] --> S[Add a place sheet]
  B[Match request: own idea] --> C[Place chips] --> S
  E[Event Studio: Venue or place] --> C
  S -->|POST /places| P[(Your places)]
  C -->|choose| R[Request at the Place]
  C -->|choose| T[Event at the Place: venue taken out, PUT /place on save]
  T --> K[Cards show the Place's name and city]
```

**In plain words:** the app now lets you save your own places, like your home or a garden. You can pick one when you ask a Foxer for your own idea, and a Foxer can hold an event at one of theirs instead of a venue. Others only see the place's name and city, never the address.
