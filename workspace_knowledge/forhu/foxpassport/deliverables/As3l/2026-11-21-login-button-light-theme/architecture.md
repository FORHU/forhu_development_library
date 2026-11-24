---
title: Sign In button in Light Theme (app#367) — architecture
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Sign In button in Light Theme (app#367) — architecture

## Problem

In Light Theme, the signed-out header's **Sign In** pill turns solid white with an invisible label on hover. The issue screenshot shows the public landing header.

## Root cause

- `LandingHeader.tsx` gave the button a hover "wipe": an inner `<div class="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0">` slid up behind the label, and the label turned `hover:text-black`.
- Light mode swaps `--color-white` (to ink `#15171C`) and `--color-black` (to paper `#fff`) in `globals.css`.
- `globals.css` also has `.light [class~="bg-white"]`, which pins an exact `bg-white` element back to real white and black. That rule exists for white cards.
- So on hover in light mode, the wipe was real white and the label (`text-black`) was swapped to white: white on white.

## Fix

- Remove the wipe `<div>` (and `group overflow-hidden relative`, plus the label's `relative z-10`).
- The button's existing `hover:bg-white hover:text-black transition-all duration-300` now does the hover. Neither class is an exact `bg-white` token, so the light-mode swap applies:

| Theme | Rest | Hover |
| --- | --- | --- |
| Dark | white label, faint tint | white pill, black label (as before; fades instead of sliding) |
| Light | ink label, faint tint | ink pill, white label |

- `globals.css` is unchanged.

## Collision analysis

- Open PR app#390 (`feat/standardize-take-the-tour`) edits the signed-in branch of the same file (`TourHeaderButton`). This change touches only the signed-out Sign In button, a few lines above, so any conflict is trivial.
- Open PR app#387 edits `lightThemeContrast.test.ts`. The regression test therefore goes in `landingHeader.test.tsx` instead.
