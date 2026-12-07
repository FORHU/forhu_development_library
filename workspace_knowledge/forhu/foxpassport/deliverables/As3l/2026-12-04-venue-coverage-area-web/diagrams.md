---
title: Venue coverage area on the web Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Venue coverage area on the web Visual Diagrams & Plain-Language Guide

## 1. In plain English

A venue owner no longer draws an area on a map to say where they serve. They pick one of six sizes instead, from "Local" (the barangay) up to "International". The phone app already works this way. This change adds the same choice to the website, on the pages where a venue is created or edited. Guests see the choice on the venue's public page, for example "Serves: City-wide". The choice is optional. Venues that drew an area before keep it.

## 2. Picking and showing the area

```mermaid
flowchart LR
  O[Owner creates or edits a venue] --> P[Picks one of six areas, or leaves it empty]
  P --> S[Save: the area is stored with the venue]
  S --> V[Public venue page: Serves City-wide]
  S -->|no area picked| N[Public venue page: no coverage row]
```
