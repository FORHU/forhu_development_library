---
title: Gear & Service Studio draft without price (app#324) Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Gear & Service Studio draft without price (app#324) Visual Diagrams & Plain-Language Guide

## In plain words

Previously, saving a Gear or Service draft before entering a price quietly saved it at a price of **1**, and saving a Service draft without a location filled in `"N/A"` and `"PH"` that the Provider never chose. With this fix, drafts stay unpriced (`0`) and without a made-up location, display **"No price yet"** in the dashboard and previews, and still require a real positive price (and location for services) before publishing.

```mermaid
flowchart LR
  A[Provider clicks Save Draft\nwith empty price] --> B[Web sends price: 0\nno fake city or country]
  B --> C[API accepts draft\nstores price = 0]
  C --> D[Dashboard & Preview\nshow No price yet]
  D --> E{Provider clicks Publish}
  E -- price <= 0 --> F[Blocked: must enter\na price greater than 0]
  E -- price > 0 --> G[Listing submitted]
```
