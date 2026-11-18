---
title: Republic left sidebar scroll and investor-only Partner Resource Pool — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic left sidebar scroll and investor-only Partner Resource Pool — architecture

Task: [republic-sidebar-scroll](../../../tasks/As3l/republic-sidebar-scroll.md) · Issue: fox-passport-republic-app#304

## Cause

- In `app/republic/page.tsx` the left `<aside>` is `sticky top-28` with no max height and no overflow. When a sticky column is taller than the viewport, it stays pinned while the feed scrolls, so its bottom part never appears. With the 360px map open, the bottom of the map and the shortcuts card were out of reach on 768–800px-tall laptops.
- The inline `PartnerInventoryMap` was mounted with the default `dragPan = true`. That turns cooperative gestures off, so the wheel and drag were captured by the map. The component already has a `dragPan={false}` mode for exactly this kind of inline use, but the feed didn't pass it.
- `RepublicLeftSidebar.tsx`'s comment said the page wraps it in `<aside w-[280px] overflow-y-auto>`. That had stopped being true: the aside is `w-[320px]` with no overflow.

## Decision (acceptance criterion 1)

The user (As3l) decided on 2026-11-17: **show the card only to investors.** The depot/capital map is an investor (Partner Foxer) tool. Everyone else can still reach it from `/republic/investments`, the user menu ("Equipment depots, capital map & inventory"), and the mobile control bar banner.

"Investor" uses the existing shared rule `isPartnerUser()` (`src/shared/auth/roles.ts`): `roleType` includes `"investor"`. Admins without the investor role don't count, which matches the Partner Foxer badge.

## Design

| Piece | Before | After |
|---|---|---|
| `app/republic/page.tsx` left `<aside>` | `sticky top-28` | adds `max-h-[calc(100vh-7rem)] overflow-y-auto`. The column scrolls on its own and is always fully reachable. No `overscroll-contain`, so at the column's end the wheel moves on to the page. |
| Inline `PartnerInventoryMap` | default `dragPan` (true) | `dragPan={false}`: Mapbox `cooperativeGestures`, so a plain wheel or drag scrolls the column or page, and Ctrl/⌘ + wheel zooms the map |
| `RepublicLeftSidebar.tsx` | always renders `PartnerEquipmentDepotCard` | renders it only when `isPartnerUser(user)`, using `useAuthStore`; the comment is corrected |
| `PartnerEquipmentDepotCard.tsx` | comment pointed at a `w-64` sidebar that no longer exists | outdated reference removed |

## Collision analysis

- `RepublicLeftSidebar` is used only by `app/republic/page.tsx`. `PartnerEquipmentDepotCard` is used only by the sidebar. The `/republic/investments` page and its map are unchanged.
- Non-investors no longer see the sidebar's "Become a Partner" button. The investor application is still reachable from `/republic/investments` ("Register") and the role application flow.
- `RepublicMobileControlBar`'s Equipment Depots banner (below `lg`) is still shown to everyone. It's a one-line link, not the heavy card, and it isn't part of the desktop scroll bug.
- The right `<aside>` has the same `sticky top-28` pattern, but its content (the following widget) is short. Left unchanged.
- The branch is stacked on `fix/post-menu-stacking` (#332 → #331 → #330, the user's choice). Those PRs touch `PostCard`/`PostOptionsMenu`, the dashboard KPI cards, and the country/phone/TIN fields, none of which are files this task changes.
- Auth: a client-side display check only. It is not a permission boundary; the data on `/republic/investments` is unchanged. No server, caching, or API impact.
