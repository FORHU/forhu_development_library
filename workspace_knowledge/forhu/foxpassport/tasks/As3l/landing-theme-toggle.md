---
title: Light/dark theme switch in the landing header (app#380)
status: done
updated: 2026-11-25
created_by: As3l
updated_by: []
owner: As3l
---

# Light/dark theme switch in the landing header (app#380)

## Status and resume point

- **State:** done. [PR #431](https://github.com/FORHU/fox-passport-republic-app/pull/431) merged into `staging` 2026-11-25; #380 closed.
- **Done so far:** (As3l, 2026-11-25)
  - The first build read #380 as an events show/hide switch (`feat/380-landing-events-toggle`, PR #430). The developer clarified that it is a light/dark theme switch. PR #430 was closed unmerged, and its branch is kept.
  - Created `feat/380-landing-theme-toggle` from `origin/staging` (`c3a05ba4`). Kept the shared `Switch` from the first build and added a `thumb` slot.
  - Added `ThemeToggle` (moon/sun, `setTheme`).
  - Moved `useHydratedTheme` to `useThemeStore`; `JourneyHero` re-exports it.
  - Header: the toggle before Sign In, plus a "Dark mode" row in the mobile menu, for signed-out visitors.
  - Added 3 header tests. Checks:
    - `pnpm validate`, `type-check` and `lint`: pass
    - landing and ui tests: 180 pass
  - PR [#431](https://github.com/FORHU/fox-passport-republic-app/pull/431) to `staging` opened and merged by the owner on 2026-11-25. #380 closed, board status `Merged at staging` (recorded by As3l, 2026-11-25).
  - Browser check (Edge): light survives a reload, no hydration errors, mobile menu stays open, shows on `/?location=`.
- **Next steps:** none.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: [#178](https://github.com/FORHU/forhu_development_library/pull/178), merged into `staging` 2026-11-25)
  - `fox-passport-republic-app`: `feat/380-landing-theme-toggle`, PR #431 merged into `staging` 2026-11-25; branch kept
  - Superseded: `feat/380-landing-events-toggle`, PR #430 (closed, not merged)
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#380` (https://github.com/FORHU/fox-passport-republic-app/issues/380), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-25

## Objective

Signed-out visitors can switch the site between light and dark from the header: before Sign In on desktop, and in the ☰ menu on mobile. The state is clear, the switch is accessible, and the choice is remembered (`fp-theme`).

## Affected repositories

- `fox-passport-republic-app`:
  - `src/shared/components/ui/Switch.tsx` (new)
  - `src/shared/components/layout/ThemeToggle.tsx` (new)
  - `src/shared/components/layout/LandingHeader.tsx`
  - `src/shared/store/useThemeStore.ts`
  - `src/features/landing/journey/JourneyHero.tsx`
  - `src/__tests__/landing/landingHeader.test.tsx`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-25-landing-theme-toggle/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-25-landing-theme-toggle/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-25-landing-theme-toggle/diagrams.md)
