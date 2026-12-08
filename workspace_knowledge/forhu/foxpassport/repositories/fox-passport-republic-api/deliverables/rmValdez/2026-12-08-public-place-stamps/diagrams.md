---
title: Public Place Stamps Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Public Place Stamps Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

When you look at someone else's passport, each stamp shows where they went, never when. Stamps from private Places (a home, a garden) showed nothing at all, because they aren't at a venue. Now they show the Place's name and city, like any other stamp.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Open a friend's profile] --> B[Stamps] --> C["Lola's Garden · Tagaytay"]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

Only the server's list of what others may see changes.

## 4. Privacy & Access Control (Why Data Is Safe)

The address, the event and the dates stay private; only the owner sees those.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Place | Someone's own location (home, garden, hall); its address is private |
| Stamp | Proof in the passport that someone attended an event there |
