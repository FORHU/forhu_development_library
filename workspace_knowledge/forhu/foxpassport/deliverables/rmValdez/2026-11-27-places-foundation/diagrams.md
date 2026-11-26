---
title: Diagrams - Place foundation (api#518, api#519)
status: active
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Diagrams: Place foundation (api#518, api#519)

## In plain words
Anyone signed in can save a private location, such as their home, with its address and a map pin, and reuse it later. Nobody else can look it up. When an event is held there (next phase), strangers see only its name and city; the people taking part see the full address.

```mermaid
flowchart LR
  U[Signed-in person] -- create, edit, archive --> P[(Place: name, city, address, pin, notes)]
  P -- creator or admin --> F[Full address]
  P -- anyone else --> N[Not found: private]
  P -. phase 2: event at this Place .-> E{Viewer's part in the event}
  E -- confirmed guest, Event Owner, Coordinator, accepted Supplier --> F
  E -- public, pending guest --> S[Name and city only]
```
