---
title: Diagrams - Owner fields in public listing responses (api#498)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Diagrams & Plain-Language Guide: Owner fields in public listing responses (api#498)

Public pages showed more about an owner than needed. Now they show only their name and listing.

```mermaid
flowchart LR
    A["Visitor opens a listing"] --> B["Owner's name and listing"]
    C["Approval email"] --> D["Looks up the address itself"]
```
