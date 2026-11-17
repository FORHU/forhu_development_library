---
title: Wishlists page uses the default header — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Wishlists page uses the default header — diagrams

## Plain-language summary

The Wishlists page (from **Wishlists** in the ☰ menu) had no main top bar: no logo, no tabs, no bell and no menu. The only way out was the back arrow. The page also called itself "Saved" while the menu called it "Wishlists". Now the page has the same top bar as the rest of the app, plus the bottom bar on phones. Its title sits under the bar as a normal heading, and the page says "Wishlists" everywhere.

## Before and after

```
Before (desktop)                       After (desktop)
┌───────────────────────────────┐      ┌─────────────────────────────────────────────┐
│ ←  Saved                      │      │ 🦊  Foxers  Map  Republic  Bookings  …  🔔 ☰ │
└───────────────────────────────┘      └─────────────────────────────────────────────┘
                                        Wishlists
 [card] [card] [card] [card]            [card] [card] [card] [card]

 Empty: "Nothing saved yet"            Empty: "Your wishlist is empty"
```

## How the page is built now

```mermaid
flowchart TD
  P["/wishlists page"] --> H[Shared LandingHeader<br/>tabs, bell, ☰, mobile bottom nav]
  P --> M["Phone view: heading 'Wishlists' + 2-column grid"]
  P --> D["Desktop view: heading 'Wishlists' + 4-column grid"]
```
