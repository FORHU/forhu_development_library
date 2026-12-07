---
title: Match page View Details dead on Provider cards Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Match page View Details dead on Provider cards Visual Diagrams & Plain-Language Guide

## 1. In plain English

When you plan an event with a Provider, the page shows what they offer and says **View Details** when you point at it. Clicking did nothing, because the page only knew how to open event packages, venues and gear, not services. Now every card that says **View Details** opens, and the popup links to the item's own page for the full story.

## 2. What happens on click

```mermaid
flowchart LR
  C[Click a card] --> K{What is it?}
  K -->|Package| P[Popup + link to package page]
  K -->|Service| S[Popup + link to service page]
  K -->|Gear| G[Popup + link to gear page]
  K -->|Venue| V[Popup + link to venue page]
  K -->|Nothing listed| E[No card: tell them your idea]
```
