---
title: Light/dark theme switch in the landing header — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Light/dark theme switch in the landing header — architecture

Task: [landing-theme-toggle](../../../tasks/As3l/landing-theme-toggle.md) · Issue: fox-passport-republic-app#380

## Scope

#380 asks for a toggle switch in the landing header, in the spot circled in its screenshot (right of the tabs, before Sign In). The developer confirmed on 2026-11-25 that it is a **light/dark theme switch**.

A first build read it as an events show/hide switch. That was PR #430: closed, not merged, and its branch `feat/380-landing-events-toggle` is kept.

The theme system already exists:
- `shared/store/useThemeStore`
- `shared/lib/theme`: the `.light` / `.dark` class on `<html>`, `fp-theme` in localStorage, and the pre-paint script.

The only picker is `ThemeSwitcher`, inside the signed-in user menu, so signed-out visitors had no way to change the theme.

## Design

- **`shared/components/ui/Switch.tsx` (new):** the app's first shared switch.
  - A native `<button role="switch" aria-checked>`, so Space and Enter work, with a focus-visible outline.
  - On: accent track, black knob on the right. Off: `white/15` track, `white/70` knob on the left. This is the `TeamPanel` look; the profile switch's black-on-`white/10` off state vanished in the dark header.
  - An optional `thumb` slot draws an icon in the knob.
- **`shared/components/layout/ThemeToggle.tsx` (new):**
  - `Switch` labelled "Dark mode". On means dark (the default), with a moon in the knob; off means light, with a sun.
  - It calls `useThemeStore.setTheme`, which sets the `<html>` class, saves `fp-theme` and syncs the map theme.
- **`useHydratedTheme()`** moved from `features/landing/journey/JourneyHero.tsx` to `shared/store/useThemeStore.ts`. `JourneyHero` re-exports it for existing imports.
  - It returns the server's default theme while hydrating, so a saved Light choice never makes `aria-checked` differ from the server HTML.
- **`LandingHeader`:**
  - Signed-out visitors, once auth has loaded, on every page that uses the header.
  - Desktop (`lg` and up): before Sign In.
  - Smaller screens: a "Dark mode" row in the ☰ menu, between the links and Sign up / Sign In. It doesn't close the menu.
  - Signed-in users keep the picker in their user menu.

```mermaid
sequenceDiagram
  participant V as Visitor
  participant T as ThemeToggle (header)
  participant S as useThemeStore
  participant H as <html> + localStorage
  V->>T: click / Space
  T->>S: setTheme("light")
  S->>H: class "light", fp-theme = light, map theme = light
  S-->>T: aria-checked=false, sun in knob
  Note over H: next visit: pre-paint script applies light before first paint
```

## Collisions and edge cases

- **Rendering / caching:** client-only UI. No fetch, cache or route changes.
- **Auth:** none.
- **Hydration:** the server renders dark. `useHydratedTheme` keeps the first client render dark, then switches to the real theme. The page itself is already light before paint, thanks to the init script.
- **Maps:** `setTheme` also moves every map's basemap, the same as `ThemeSwitcher`.
- **Tests:** `landingHeader.test.tsx` asserts the mobile menu's link `href`s exactly. The switch is a button, so that list is unchanged.
