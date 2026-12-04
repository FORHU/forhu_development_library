---
title: Organizer migration (api#614) Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Organizer migration (api#614) Visual Diagrams & Plain-Language Guide

## In plain words

"Organizer" was an old separate role. Event Coordinators are now Providers with an "Event coordinators" specialty. This change moves everyone who still has the old role onto the new setup and stops the app from handing out the old role. Nobody loses their history or their current event assignments, and being able to coordinate new events still needs an approved application with a background check.

```mermaid
flowchart LR
  A[Account with old Organizer role] --> B[Gets Provider role]
  B --> C[Gets Event coordinators specialty]
  C --> D[Old Organizer role removed]
  D --> E{Approved application\nwith background check?}
  E -- yes --> F[Can be invited to coordinate]
  E -- no --> G[Keeps current assignments;\napplies to coordinate new ones]
```
