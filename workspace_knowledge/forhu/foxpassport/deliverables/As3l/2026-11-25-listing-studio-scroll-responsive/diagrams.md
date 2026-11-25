---
title: Listing Studio scroll lock and small-screen layout — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Listing Studio scroll lock and small-screen layout — diagrams

## Plain-language summary

In the screen where providers create a service or listing, picking a status near the bottom of the left panel made the whole screen jump up. The top was cut off, an empty strip appeared at the bottom, and scrolling couldn't fix it; only reloading did. A hidden part of the status picker was poking out of its panel, and the browser moved the screen to show it. After the fix, it stays inside its panel and the screen doesn't move.

On phones and tablets the three panels no longer squeeze side by side. They stack into one page you scroll top to bottom.

## What the user sees

```mermaid
flowchart LR
  A[Open the Studio] --> B[Pick a status]
  B -->|before| C[Screen jumps, top cut off, gap at bottom]
  B -->|after| D[Screen stays put]
  A --> E{Screen size}
  E -->|desktop| F[Three panels side by side]
  E -->|phone or tablet| G[One column: details, settings, publish]
```

## Glossary

| Term | Meaning |
|---|---|
| Studio | The screen where providers create or edit a service or listing |
| Initial Status | Whether the listing starts as active, paused or unavailable |
| Stacked layout | Panels shown one under another instead of side by side |
