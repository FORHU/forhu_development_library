---
title: Republic left sidebar scroll and investor-only Partner Resource Pool — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic left sidebar scroll and investor-only Partner Resource Pool — diagrams

## Plain-language summary

On a laptop screen, the left column of the Republic feed was taller than the window and stuck in place. Once you opened the partner map, you couldn't reach the bottom of the map or the shortcuts underneath it. Now that column scrolls on its own, so everything in it can be reached. Scrolling over the map scrolls the page; hold Ctrl (⌘ on Mac) to zoom the map.

The "Partner Resource Pool" card (equipment depots and capital map) is a tool for investors. Only investors see it in the feed sidebar now. Everyone else can still open the full map from the user menu or the Partner Hub page.

## Sidebar height

```
Before (768px-tall screen)              After
┌ window ─────────────┐                 ┌ window ─────────────┐
│ Profile card        │                 │ Profile card        │ ▲
│ Partner Pool card   │                 │ Partner Pool card   │ │ column
│ ┌ map ────────────┐ │                 │ ┌ map ────────────┐ │ │ scrolls
│ │                 │ │                 │ │                 │ │ │ on its
└─┼─────────────────┼─┘ ← cut off,      │ └─────────────────┘ │ │ own
  │ Fly to location │   never scrolls   │ Shortcuts           │ ▼
  └─────────────────┘   into view       └─────────────────────┘
  Shortcuts
```

## Who sees the card

```mermaid
flowchart LR
  A[Open /republic on desktop] --> B{Signed-in user has the investor role?}
  B -- yes --> C[Profile → Partner Resource Pool + map → Shortcuts]
  B -- no / guest --> D[Profile → Shortcuts]
  D -.-> E[Map still in the user menu and at /republic/investments]
```
