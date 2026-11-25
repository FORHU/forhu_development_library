---
title: Diagrams - Release to Google Play internal testing (mobile#518)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Diagrams & Plain-Language Guide: Release to Google Play internal testing (mobile#518)

A person starts the release, approves it, and publishes it. The app must carry the signature Play has on record.

```mermaid
flowchart LR
    A["Start release"] --> B["Approve"] --> C["Build and sign"] --> D{"Signature on record?"}
    D -- Yes --> E["Draft in Play"] --> F["A person publishes it"]
    D -- No --> G["Play refuses it"]
```
