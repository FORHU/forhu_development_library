---
title: Service Images Not Displaying Diagrams & Guide
status: active
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Service Images Not Displaying: Diagrams & Plain-Language Guide

## Plain-English summary

When a Foxer creates a Service with a photo, the photo should appear next to the Service on their dashboard. Right now some show a broken-picture icon instead. The photo is saved somewhere, but the address the dashboard is given for it does not work. We are finding out why the address is wrong, and making sure that a photo that can't load shows a neat placeholder instead of a broken icon.

## User journey

```mermaid
flowchart TD
  A[Foxer opens Service Studio] --> B[Picks a photo]
  B --> C[Fills in details and publishes]
  C --> D[Photo is uploaded and saved]
  D --> E[Dashboard lists the Service]
  E --> F{Does the photo load?}
  F -- yes --> G[Photo shown]
  F -- no, today --> H[Broken-picture icon]
  F -- no, after fix --> I[Category icon placeholder]
```

## How the pieces connect

```mermaid
flowchart LR
  W[Web app] -- upload photo --> S[(Photo storage)]
  W -- register photo --> A[API]
  A -- saves photo address --> D[(Database)]
  W -- list my services --> A
  A -- service + photo address --> W
  W -- show photo --> S
```

## Privacy and security

Photos of listings are public by design. Only the owner can upload and attach photos to their Service; the API checks that the file is a real image before saving it.

## Everyday glossary

| Term | Plain meaning |
|---|---|
| Overview | The Services list on the creator dashboard |
| Image URL | The web address of the photo |
| CDN (CloudFront) | The fast public photo server |
| Presigned link | A temporary photo address that stops working after an hour |
| Fallback | What we show when the photo can't load |
