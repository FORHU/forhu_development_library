---
title: Passport profile opens on Republic Activity — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Passport profile opens on Republic Activity — diagrams

## Plain-language summary

When you open someone's passport profile, it now shows their posts first, instead of their venue stamps. The posts tab also moves to the far left, so the tab that is open is the first one you see. If the person hasn't posted anything yet, the tab says so ("No Republic Posts Yet"), and the other tabs are one click away.

## Before and after

```
Before
[ Venue Stamps ✓ ] [ Milestone Badges ] [ Republic Activity ] [ Offerings ]

After
[ Republic Activity ✓ ] [ Venue Stamps ] [ Milestone Badges ] [ Offerings ]
```

```mermaid
flowchart LR
  O[Open /user/id] --> A[Republic Activity tab]
  A -->|has posts| P[Post list]
  A -->|no posts| E[No Republic Posts Yet]
```
