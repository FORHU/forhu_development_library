---
title: Listing card contrast (app#376) — diagrams
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Listing card contrast (app#376) — diagrams

## Plain-language summary

Venue, package, wishlist and search results were shown on faint grey cards that blended into the page, especially in Light theme. Now every listing card uses the same clearly separated card: white with a visible edge and soft shadow in Light theme, a lifted dark panel with a visible edge in Dark theme. Category labels such as "INDOOR" and small details such as location and capacity are darker and easier to read.

## Where the colours come from

```
globals.css tokens            used by
-----------------------       -------------------------------------------
--color-listing        --+
--color-listing-edge   --+--> Venues Map list cards, /packages, /wishlists,
--color-listing-hover  --+    /search provider rows and Foxer cards

--category-ink-mix     ----> categoryBadgeStyle() --> INDOOR / HOTEL badges
  (0% dark, 62% light)
```

## Before and after

| Element | Before (light) | After (light) |
| :--- | :--- | :--- |
| Card | 5% grey wash, faint hairline | White card, visible edge, soft shadow |
| "INDOOR" badge | Pale lime on pale lime (~1.3:1) | Dark olive on light lime (≥ 4.5:1) |
| "Live Viewport" pill | Lime at 60% | Full dark lime |
| Location, capacity, "/day" | 40–50% ink | 60–70% ink |
