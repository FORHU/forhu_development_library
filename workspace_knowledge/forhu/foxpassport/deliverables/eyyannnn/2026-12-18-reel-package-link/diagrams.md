---
title: Reel I'm in opens the package Diagrams
status: active
updated: 2026-12-18
created_by: eyyannnn
updated_by: []
---

# Reel I'm in opens the package: diagrams

## Before and after

```mermaid
flowchart LR
  R[Reel: I'm in] -->|before| E[Read-only event page]
  E --> L[List of packages]
  R -->|after, package is public| P[Package details]
  P -->|I'm in| D[Choose a date]
  R -->|after, no public package| E
```

## In plain words

A reel shows one party that already happened or is booked. That party was made from a package anyone can book. The server now tells the app which package, so I'm in takes people to that package, where they pick their own date. If the package is private, nothing changes.
