---
title: A venue cannot be published without a price (api#662) — Diagrams & Guide
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# A venue cannot be published without a price (api#662) — Diagrams & Guide

## In Plain Words

A Venue is a space rented out for a fee (whereas a free personal location is a Place). Just like Gear and Services, a Venue Foxer can save a Venue draft before deciding on a price, and admins or owners can still archive or reject an unpriced venue — but submitting a venue for review or updating a live venue now requires a price greater than zero.

```mermaid
flowchart TD
  A[Create or Update Venue] --> B{Resulting Status}
  B -->|draft / archived / rejected| C[Allow ₱0 or unpriced]
  B -->|pending / available| D{Resulting Price > 0?}
  D -->|Yes| E[Save / Submit for Review]
  D -->|No| F["Refuse (400): Add a price greater than 0 before publishing"]
```
