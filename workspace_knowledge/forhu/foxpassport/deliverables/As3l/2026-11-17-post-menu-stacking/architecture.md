---
title: Republic post menu stacking — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic post menu stacking — architecture

Task: [post-menu-stacking](../../../tasks/As3l/post-menu-stacking.md) · Issue: fox-passport-republic-app#302

## Cause

- A regular `PostCard` `<article>` has `backdrop-blur-md`. A backdrop filter makes the element a stacking context, even though it has no `z-index`.
- The `PostOptionsMenu` dropdown's `z-20` only ranks it inside its own card. The next card is a sibling later in the DOM at the same level, so it paints over the menu.
- Partner posts (no blur) don't trap their own menu. But a regular card after them is still a later sibling, so the fix applies to every card.
- In `PostDetailModal`, the `sticky z-10` header can cover the menu while the modal scrolls.

## Design

| Piece | Before | After |
|---|---|---|
| `PostCard.tsx` `<article>` | `relative`, no z-index | adds `has-[[aria-expanded=true]]:z-20`: the card rises above its siblings while any menu inside it is open |
| `PostOptionsMenu.tsx` ⋯ button | `aria-label` only | adds `aria-haspopup="menu"` and `aria-expanded={open}`; the dropdown gets `role="menu"` and its items `role="menuitem"` |

This is the same pattern as `InventoryServicesSection.tsx:92` (`has-[[aria-expanded=true]]:z-40`). `PostShareMenu` already sets `aria-expanded`, so the Share menu gets lifted too.

## Collision analysis

- `PostCard` renders on `/republic`, `/republic/saved` and in `PostDetailModal`. The class only takes effect while a menu is open.
- `z-20` stays below the feed's sticky search bar (`z-30`), the mobile control bar (`z-40`) and the modals (`z-[100]`).
- The branch is stacked on `fix/kpi-card-icons` → `fix/tin-country-format`. Those touch the dashboard and role application, not Republic, so there's no file overlap.
- No server, caching or auth impact.
