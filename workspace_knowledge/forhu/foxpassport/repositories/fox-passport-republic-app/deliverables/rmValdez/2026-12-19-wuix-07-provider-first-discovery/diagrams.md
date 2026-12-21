---
title: WUIX-07 Provider-first discovery Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# WUIX-07 Provider-first discovery Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

A Provider is a person or business, like a photographer or a sound-rental company. What they offer
(a photo package, a speaker set) belongs to them. Today the website sometimes hides part of what a
Provider offers, and lists offerings as if they were separate kinds of people. After this change
you find the Provider first, see everything they offer, and can book any single item straight away.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Search page] --> B[Providers]
  B --> C[Provider card: photos and '3 services · 2 gear']
  B --> D[Offering list: each item says who offers it]
  C --> E[Provider profile: Services & Talent, and Gear]
  E --> F[Book one item]
  D --> F
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  W[Website pages] -->|already returns both| L[Provider list data]
  W -->|already returns item ids| I[Gear and service lists]
  W --> P[Booking pages for one item]
```

Only the website changes. The server data and booking pages stay as they are.

## 4. Privacy & Access Control (Why Data Is Safe)

The pages show public catalog information that is already visible today. Nothing new is fetched
about users, and booking still checks sign-in, availability and the server's price.

## 5. Plain-Language Glossary

- **Provider:** a Foxer who offers services or gear for hire.
- **Offering:** one bookable thing a Provider lists: a service (or talent) or a piece of gear.
- **Standalone booking:** booking one offering on its own, without an event, venue or package.
