---
title: Republic Activity goes media-first — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic Activity goes media-first — diagrams

## Plain-language summary

On someone's passport profile, the posts tab now looks like a photo wall. Photos and videos show as square tiles, and videos carry a ▶ so you can tell them apart. Tapping a tile opens the post, where the video plays. Posts with only text appear below the wall as short cards. Previously, the media was a tiny strip that often showed a broken picture, and videos never worked.

## Before and after

```
Before                                  After
┌──────────────────────────────┐        ┌────────┬────────┬────────┐
│ EXPERIENCE          Nov 1    │        │  img   │ ▶ vid  │ img ⧉  │
│ test video                   │        ├────────┼────────┼────────┤
│ [▯ broken] (112×80)          │        │ ▶ vid  │  img   │        │
│ ♥ 2  💬 1      View in Feed →│        └────────┴────────┴────────┘
└──────────────────────────────┘        Posts
                                        ┌──────────────────────────┐
                                        │ text-only post card      │
                                        └──────────────────────────┘
```

```mermaid
flowchart LR
  P[Profile posts] --> M{Has media?}
  M -->|yes| G[Square tile: image, or video + ▶]
  M -->|no| T[Compact text card]
  G -->|click| D[/republic?postId=… detail view/]
```
