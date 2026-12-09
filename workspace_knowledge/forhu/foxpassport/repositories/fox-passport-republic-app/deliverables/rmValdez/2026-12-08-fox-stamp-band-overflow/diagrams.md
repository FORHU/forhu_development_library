---
title: Fox Stamp Band Overflow Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Fox Stamp Band Overflow Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

Every passport stamp has a band across the middle with the place's name. On some computers long names were printed too big and ran off both ends ("ASA VERANDA TAGAYTA"). The website guessed how wide the letters would be using a narrow typeface; computers without it use a much wider one. It now assumes the wide one, so the name always fits.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Open a passport or profile] --> B[Stamps tab]
  B --> C{Name length}
  C -- short --> D[Big letters, as before]
  C -- long --> E[Smaller letters, whole name visible]
  C -- very long --> F[Smallest letters, squeezed to the band]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

Only the stamp drawing on the website changes. The app on phones already measured its text and was fine.

## 4. Privacy & Access Control (Why Data Is Safe)

Nothing about who sees what changes.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Band | The strip across the stamp with the place's name |
| Fallback font | The typeface a computer uses when the preferred one isn't installed |
| Squeeze | Narrowing the letters so a very long name fits the band exactly |
