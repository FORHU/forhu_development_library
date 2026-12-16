---
title: Nightfall on the Welcome reel and sign-in screens: architecture
created_by: eyyannnn
updated_by: []
updated: 2026-12-16
---

# Architecture

- **Shared painter** (from mobile#684): `lib/shared/widgets/nightfall_background.dart`.
  - `Nightfall.paint(canvas, size, seconds, colors)` paints the gradient sheet and two glows from `FoxColors`: `primaryStrong`, `primaryText`, `ink`, `primary`.
  - `NightfallBackground` is the widget, with its own ticker.
  - `nightfallMotionProvider` is false by default so widget tests settle; `bootstrap` sets it true. Reduce motion keeps it still.
- **Welcome reel:** `welcome_page._stage` stacks `NightfallBackground`, a base fade into the canvas, then the scene switcher. Scenes no longer draw a backdrop, and the `ReelPalette` backdrop colours are removed.
- **Sign-in shell:** `AuthPageShell(title, subtitle, onBack, child)`.
  - A Nightfall full-bleed behind; a header in the `SafeArea` (back button, fox 72, title, subtitle); an `Expanded` light sheet with 28 px top corners that scrolls the form.
  - With the keyboard open (`viewInsets.bottom > 0`) the header becomes one row, animated with `AnimatedSize`.
- **Collisions:** the auth pages and their tests only. The shell's API change touches all six pages. No API or web change.
