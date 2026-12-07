---
title: User menu Log out hidden behind the mobile bottom nav Feature Architecture
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# User menu Log out hidden behind the mobile bottom nav Feature Architecture

Bug fix in `fox-passport-republic-app` on branch `fix/user-menu-bottom-nav-overlap`. No issue is linked (the developer chose not to create one).

## 1. Overview and objective

Below `lg` (1024px), the header's user menu ran down behind the floating bottom nav. Even scrolled to the end, **Log out** (and part of **Sync Account**) stayed covered. This was reported at 727×573. The goal is for the whole menu to be reachable at every width.

## 2. How it works (cause and fix)

- The dropdown in `src/shared/components/layout/UserMenuButton.tsx` was capped at `max-h-[80vh]`. It starts about 72px from the top below `sm` (`fixed top-16`) and about 92px from `sm` up (`absolute top-full mt-2`). Its bottom edge therefore landed at roughly 80vh + 92px, which is under the bottom nav and can be past the bottom of the viewport.
- `MobileBottomNav` (`lg:hidden fixed z-50`, 68px tall, `bottom: max(1rem, safe-area)`, with the centre Republic button raised by about 8px) comes after the header in the DOM. The header is also `z-50` and holds the menu in its stacking context, so the nav paints over the menu. The menu's own `z-[100]` only applies inside the header.
- Fix: the menu's height cap now depends on the viewport, so the menu ends 6.5rem (plus the safe-area inset) above the bottom, which is clear of the nav:
  - `< sm`: `max-h-[calc(100dvh-11rem-env(safe-area-inset-bottom))]` (4.5rem top + 6.5rem bottom)
  - `sm`–`lg`: `max-h-[calc(100dvh-12.5rem-env(safe-area-inset-bottom))]` (6rem top + 6.5rem bottom)
  - `≥ lg`: `max-h-[80vh]`, as before, because there is no bottom nav.
- The menu already uses `overflow-y-auto`, so on short screens the list scrolls and Log out stays reachable.

## 3. How it integrates with the project

| Where | Bottom bar | Covered by the fix |
| :--- | :--- | :--- |
| `LandingHeader` (feed, map, republic, …) | `MobileBottomNav`, `lg:hidden`, 68px + 1rem | Yes, the clearance is sized for this bar |
| `DashboardHeader` | Own capsule, `md:hidden`, 60px + 1rem | Yes, it is shorter than the clearance |
| `AdminHeader` | None | Yes, the menu is only shorter than before below `lg` |

The stacking order (z-index) was not changed. Putting the menu above the nav would cover the nav and still let the menu run off screen.

## 4. Collision analysis

Only one class string changes, in `UserMenuButton.tsx`. The menu's content, behaviour and tests are unaffected. The open branch `fix/back-button-history-loop` (app#447) does not touch this file.
