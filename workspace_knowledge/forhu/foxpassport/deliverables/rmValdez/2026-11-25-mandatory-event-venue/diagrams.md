---
title: Diagrams - Mandatory event venue
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Diagrams & Plain-Language Guide: Every Event Has a Venue

## Plain-English summary

Every event must happen at a real, listed venue. Today some packages can be published and booked without one. Soon the server will refuse them, and each stamp will name its venue. Who attended and when stays private.

```mermaid
flowchart LR
    A["Event Foxer builds<br/>a package"] --> B{"Venue chosen?"}
    B -- No --> C["Saved as a draft,<br/>can't be published"]
    B -- Yes --> D["Reviewed and published"] --> E["Booked at that venue"] --> F["Stamp names the venue"]
```
