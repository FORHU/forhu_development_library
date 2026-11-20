---
title: Service Studio sends the category slug (app#321) — diagrams
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Service Studio sends the category slug (app#321) — diagrams

## Plain-language summary

When a Provider created a service on the website, the Studio turned the chosen category, for example "Catering", into an internal number before sending it. The server only understands the category's name, so it refused every service, and nothing could be created. Now the Studio sends the name, and the service is saved with the category the Provider picked.

## Before and after

```
Before:  Provider picks "Catering" -> Studio sends "12"        -> server: refused
After:   Provider picks "Catering" -> Studio sends "catering"  -> server: created
```

## Who gets the fix

```mermaid
flowchart LR
  H[useServicesBuilder] --> S[Service Studio: Publish and Save Draft]
  H --> E[Edit service page: Save Draft]
```
