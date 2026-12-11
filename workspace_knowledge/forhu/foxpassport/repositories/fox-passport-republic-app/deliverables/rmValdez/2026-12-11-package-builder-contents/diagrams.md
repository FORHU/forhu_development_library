---
title: Package builder materials & live Citizen-matching contents view (app#469) Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# Package builder materials & live Citizen-matching contents view (app#469) Visual Diagrams & Plain-Language Guide

## In plain words

When an Event Foxer builds a package on the web, they can now see who supplies every venue, service, talent, or piece of gear while picking items, and they see a live **"What's in this package"** preview right inside the builder that uses the exact same layout Citizens see on the event page. We also fixed a bug where Talent items (DJs, photographers, bands, MCs) were dropped when saving or publishing a package.

```mermaid
flowchart LR
  A[Resource Palette\nVenues · Talent · Services · Equipment\nwith Provider names] --> B[Core Package\nAgreed price & Optional toggle]
  B --> C[builderPackageContents\nmaps draft to template shape]
  C --> D[packageContents\nsingle source of truth from app#527]
  D --> E[EventInclusions\nLive 'What's in this package' view]
  D --> F[Citizen Event Page\n& Preview Listing]
```
