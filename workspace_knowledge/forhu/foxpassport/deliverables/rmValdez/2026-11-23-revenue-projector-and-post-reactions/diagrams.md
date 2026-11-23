---
title: Revenue Projector Placeholders & Reacted Posts Visual Distinction Diagrams
status: active
updated: 2026-11-23
created_by: rmValdez
updated_by: []
---

# Revenue Projector Placeholders & Reacted Posts Visual Distinction — Visual Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-23-revenue-projector-and-post-reactions/diagrams.md`.

## 1. Plain-Language Summary

1. **Left-Aligned Placeholders & Base Price as Placeholder:** When creating a new venue, the Nightly Rate field in the Revenue Projector now starts blank with a left-aligned `"e.g. 15000"` placeholder instead of pre-filling `15,000` as an actual price or pushing placeholder text to the right edge.
2. **Clear Reacted Post Highlight:** On the Republic feed and profile pages, posts you have already reacted to now light up with a colored pill background, glowing border, and full-color emoji, whereas posts you haven't reacted to stay muted.

## 2. Visual Workflow

```mermaid
flowchart TD
  A["Venue Studio Opens"] --> B["Nightly Rate Input is Empty\nShows left-aligned placeholder 'e.g. 15000'"]
  B --> C["Host enters actual Nightly Rate"]
  D["Republic Feed Post"] --> E{"Has User Reacted?"}
  E -->|"No"| F["Muted button + desaturated/outline icon"]
  E -->|"Yes"| G["Tinted pill background + colored border + bold count"]
```
