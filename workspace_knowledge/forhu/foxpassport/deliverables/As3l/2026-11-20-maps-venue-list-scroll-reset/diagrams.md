---
title: Maps page venue list stops jumping to the top (app#363) — diagrams
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Maps page venue list stops jumping to the top (app#363) — diagrams

## Plain-language summary

On the Venues Map page, the list of venues on the left kept jumping back to the top. It happened when you scrolled to the bottom, when you clicked a venue, and when you switched between list and map on a phone. Now the list stays where you left it. It changes page only when you press **Next** or **Previous**. Moving the map yourself still refreshes the list to show what's in that area.

## What changes the list now

```
You scroll the list          ->  nothing changes
You click a venue            ->  map moves to it, list stays put
You close the venue card     ->  map moves back, list stays put
You switch Map <-> List      ->  list comes back where you left it
You press Next / Previous    ->  next / previous 12 venues
You drag or zoom the map     ->  list shows venues in the new area (page 1)
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Page | A group of 12 venues in the list. |
| Near me | Shows venues whose service area covers where you are. |
| Pinned location | A city or country picked in the map's search box. |
