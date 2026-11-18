---
title: Republic post menu stacking — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic post menu stacking — diagrams

## Plain-language summary

When you opened the "⋯" menu on a post in the Republic feed, the post below it covered the bottom of the menu, so options like "Report Post" were hidden. Now, while the menu is open, its post sits on top of the posts around it, so the whole menu shows and every option can be clicked.

## Layering

```
Before                                   After (menu open)
┌──────────── Post A (layer 0) ──┐       ┌──────────── Post A (layer 20) ─┐
│                  ┌──────────┐  │       │                  ┌──────────┐  │
│                  │ Copy Link│  │       │                  │ Copy Link│  │
│                  │ Save Post│  │       │                  │ Save Post│  │
└──────────────────│ Hide Post│──┘       └──────────────────│ Hide Post│──┘
┌──────────── Post B (layer 0) ──┐       ┌──────────── Post B │──────────│─┐
│ covers "Report Post"           │       │                    │ Report   │ │
└────────────────────────────────┘       └────────────────────└──────────┘─┘
  B comes later in the page, so            A is lifted while its menu is open,
  it paints on top of A's menu             so the whole menu sits above B
```

## Trigger

```mermaid
flowchart LR
  A[Click ⋯] --> B[button aria-expanded=true]
  B --> C[article matches has-aria-expanded]
  C --> D[article z-20 above next card]
  E[Click outside / pick item] --> F[aria-expanded=false] --> G[article back to normal]
```
