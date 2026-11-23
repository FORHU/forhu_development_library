---
title: Remove "Open the full map" from the landing page (app#378), architecture
status: active
updated: 2026-11-23
created_by: Luwijiiiiiiii
updated_by: []
---

# Remove "Open the full map" from the landing page (app#378)

## How it works

The landing hero (`src/features/landing/journey/JourneyHero.tsx`) ends its scroll tour with an outro card ("Your night is next."). The card's CTA row holds the primary button ("Create a free account" when signed out, "Find an event" when signed in) and a secondary text link, "Open the full map", that goes to `/venues/map`.

The change removes that secondary `<Link>` only. The row (`flex items-center justify-center gap-3`) then holds one centered button, so no empty space is left behind.

## How it collides / integrates with the project

- **Layers:** one client component in the landing feature. No API, route, schema, cache tag or auth change.
- **Route kept:** `/venues/map` is the Maps page. It is still linked from the app nav (`shared/lib/app-nav.ts`), the landing footer, the "Venue map" tour tile (`journey/data.ts`), search results and venue pages. Nothing was routed for this button alone, so there is nothing else to remove.
- **Out of scope (decided 2026-11-23):** the "Venue map" feature tile and the footer "Map" link stay.
- **Tests:** no existing test asserts the "Open the full map" text. The tour-tile test (`__tests__/landing/journey.test.tsx`, "keeps a link where the page shows the feature") is unaffected.
- **Security / RBAC:** none.

## Added scope: hydration mismatch under a saved Light theme

- **Symptom:** on `/`, with Light saved, React reported a hydration mismatch in `TourHero`: the plane icon's colour and the NASA night-lights credit differed between server and browser.
- **Cause:** `useThemeStore` starts from `currentTheme()`. That is `dark` on the server (no `document`), but in the browser it reads the `light` class that the pre-paint script (`THEME_INIT_SCRIPT`) set before the bundle loaded. Zustand hydrates from that initial state, so the first browser render differed from the HTML.
- **Fix:** `useHydratedTheme()` (`useSyncExternalStore` with `DEFAULT_THEME` as the server snapshot) for markup only. React hydrates with the server's theme, then re-renders with the saved one straight away. Map layers, basemap and lights keep reading the store directly; they're set in effects, so they never were in the HTML.
- **Collisions:** none outside the hero. `useThemeStore` itself is unchanged, so other pages and the pre-paint script behave as before.

## Interaction

```mermaid
flowchart LR
  Outro[Outro card: Your night is next.] --> CTA{Signed in?}
  CTA -- no --> Signup[Create a free account]
  CTA -- yes --> Packages["Find an event (/packages)"]
  Outro -. removed .-> Map["Open the full map (/venues/map)"]
```
