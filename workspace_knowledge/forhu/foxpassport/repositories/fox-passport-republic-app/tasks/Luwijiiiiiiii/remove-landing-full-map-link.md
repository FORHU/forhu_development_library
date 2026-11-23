---
title: Remove "Open the full map" from the landing page (app#378)
status: done
updated: 2026-11-23
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Remove "Open the full map" from the landing page (app#378)

## Status and resume point

- **State:** done: developer-checked; PR open to `staging` (app#393), CI passing; awaiting review and merge
- **Done so far:** scope agreed: the outro link only, web only (Luwijiiiiiiii, 2026-11-23); branch created from `origin/staging` `b46c6fd3`, issue moved to In progress, deliverables package written (Luwijiiiiiiii, 2026-11-23); link removed, outro moved into an exported `TourOutro`, 2 tests added; validate, type-check, lint and tests pass (Luwijiiiiiiii, 2026-11-23); `/code-reviewer` passed with no blockers, and its 2 suggestions are applied: Prettier wrap on the new test line, store reset moved to `afterEach` (Luwijiiiiiiii, 2026-11-23); scope added at the developer's request (no separate issue): fixed the landing hero's hydration mismatch under a saved Light theme (Luwijiiiiiiii, 2026-11-23); developer confirmed ready; dev log clean after the change; committed `842d02a0`, pushed, opened [app#393](https://github.com/FORHU/fox-passport-republic-app/pull/393) to `staging`; CI "Lint, Build & Test" passed (3m48s) (Luwijiiiiiiii, 2026-11-23)
- **Next steps:** 1. Review and merge app#393 into `staging` (manual, by a person). 2. After the merge, close #378 per the checkpoint (it moves on to QA).
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (no PR needed: synced into `staging` by the sync-workspace-knowledge workflow, 632ea64, 2026-11-23); `fox-passport-republic-app`: `chore/remove-landing-full-map-link` (from `b46c6fd3`; committed and pushed, clean)
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README)
- **Issues:** `fox-passport-republic-app#378` (https://github.com/FORHU/fox-passport-republic-app/issues/378), board status `Dev - Done`; PR [app#393](https://github.com/FORHU/fox-passport-republic-app/pull/393) open to `staging`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-23

## Objective

Remove the "Open the full map" option from the landing page's end-of-tour card, which is no longer meant to appear there, without affecting the Maps page.

Added 2026-11-23 at the developer's request, in this PR rather than a separate issue: stop the landing hero's hydration mismatch when the visitor has a saved Light theme.

## Affected repositories

- `fox-passport-republic-app`: removes the link from the landing hero outro card.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-23-remove-landing-full-map-link/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-23-remove-landing-full-map-link/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-23-remove-landing-full-map-link/diagrams.md)

## Requirements

- **In scope:** the "Open the full map" link in the outro card ("Your night is next.") of `JourneyHero.tsx`, and the CTA row layout afterwards; the hero's hydration mismatch under a saved Light theme (plane icon colour, NASA night-lights credit).
- **Out of scope:** the `/venues/map` route and the Maps page; the "Venue map" tour tile; the landing footer "Map" link (kept, decided 2026-11-23). No backend change: the button only linked to an existing route.

## Acceptance criteria

- The landing outro card shows no "Open the full map" option, signed in or out.
- No leftover gap; the primary CTA stays centered.
- `/venues/map` and its other entry points still work.

## Testing requirements

New component test for the outro; `pnpm type-check`, `pnpm lint`, `pnpm test` (localized change per the repo's rules; `validate` and `build` may be skipped, with the reason recorded).

## Dependencies and open questions

None.

## Implementation notes

- The outro card's contents moved from inline JSX in `TourHero` into an exported `TourOutro({ foxers })` in `JourneyHero.tsx`. It reads `user` and `openSignup` from `useAuthStore` itself, so `TourHero` no longer reads `openSignup`. The `motion.div` wrapper, with its scroll-driven opacity, stays in `TourHero`. The move lets the card be tested without the map and scroll hooks, the same way `StopCard` is.
- The CTA row keeps `flex justify-center gap-3`; with one child, nothing is left to space.
- **Hydration mismatch (dev log, 2026-11-23):** with a saved Light theme, React reported that the server HTML didn't match on `/`. The two elements were the plane icon's `fill` (`#ccff00` vs `#3f6b00`) and the NASA VIIRS credit (dark only). Cause: `useThemeStore` starts from `currentTheme()`, which is `dark` on the server but reads the `light` class the pre-paint script set in the browser, and zustand hydrates from that initial state. Fix: `useHydratedTheme()` in `JourneyHero.tsx` (`useSyncExternalStore` with `DEFAULT_THEME` as the server snapshot) feeds the markup only: `planeInk` for `PlaneGlyph`, and `TourHero`'s `theme`, which only controls the credit. Map layers and basemap still read the store directly, because they're drawn in effects, not in the HTML, so the map doesn't flash.
- Left alone: the `motion` warning "Please ensure that the container has a non-static position…". The only `useScroll` target (the hero `<section>`) is already `relative`, so the warning is about the page root; changing `<html>` positioning is out of proportion for a warning with no visible effect.

## QA outcomes

Run 2026-11-23 on `chore/remove-landing-full-map-link`:

- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- `pnpm lint`: passed (0 errors; 86 warnings elsewhere, none in the changed files).
- `pnpm vitest run` on `journey.test.tsx` + `authModalA11y.test.tsx`: 52/52 passed, including the 2 new `tour outro card` tests.
- `pnpm test` (full suite): 1 pre-existing failure, `permissions.test.ts › same names, same order`. It only runs when the sibling API clone exists (CI skips it), and API `staging` added `rewards:manage` (`f774158`, RR-8), which the app's list doesn't have yet. Not related to this task.
- `pnpm build`: skipped (localized change to one component, per the repo's rules).
- Visual check: pending.

Re-run 2026-11-23 after the hydration fix:

- New test `hero theme during hydration`: server-renders with no saved theme, then reloads the store with `<html class="light">` (as the pre-paint script does) and hydrates. No recoverable error; the text then shows `light` and follows store changes. A throwaway control using the old `useThemeStore((s) => s.theme)` read in the same setup did report a hydration error, so the test catches the bug. The control file was deleted.
- `pnpm validate`, `pnpm type-check`: passed. `pnpm lint`: 0 errors (same 86 warnings elsewhere; changed files clean). Prettier: no new drift beyond what `staging` already has.
- `pnpm test`: 1085 passed, 1 failed (the same pre-existing `permissions.test.ts` failure as above).
- `pnpm build`: skipped (change limited to one client component and its test).
- Browser check of the hydration fix: the dev log showed no hydration error after the change (last page load ~11:21). The log doesn't say which page or theme that load used.
- PR [app#393](https://github.com/FORHU/fox-passport-republic-app/pull/393) CI, "Lint, Build & Test" (lint, production build, tests): passed, 3m48s.

## Known limitations

- Local only: when vitest runs from a lower-case `c:\` working directory on Windows, every React component test fails with `Cannot read properties of null (reading 'useState')` (React is loaded twice). Running from `C:\` fixes it. CI is unaffected.

## Permanent documentation updated

None needed (no lasting rule or decision).
