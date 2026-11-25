---
title: Light/dark theme switch in the landing header — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Light/dark theme switch in the landing header — deliverables

1. [x] Create `feat/380-landing-theme-toggle` from `origin/staging` (`c3a05ba4`). #380 is already In progress. The earlier events-switch PR #430 was closed unmerged, and its branch is kept.
2. [x] `shared/components/ui/Switch.tsx`: `role="switch"`, `aria-checked`, the TeamPanel look, a focus-visible outline, and a `thumb` slot for an icon.
3. [x] Move `useHydratedTheme` to `shared/store/useThemeStore.ts`; `JourneyHero` re-exports it.
4. [x] `shared/components/layout/ThemeToggle.tsx`: "Dark mode" switch, moon/sun in the knob, calling `setTheme`.
5. [x] `LandingHeader`: the toggle before Sign In (`lg` and up), and a "Dark mode" row in the mobile menu. Signed-out visitors only.
6. [x] Tests in `landingHeader.test.tsx`:
   - it is on in dark
   - a click switches to light (store, `<html>` class, `fp-theme`) and Space switches back
   - it is absent while loading or when signed in
   - it is in the mobile menu, the link list is unchanged and the menu stays open
7. [x] Run `pnpm validate`, `pnpm lint`, `pnpm type-check`, the landing and ui tests, and `pnpm test`.
8. [x] Browser check (Edge, local dev):
   - desktop and mobile menu
   - light survives a reload
   - no hydration errors
   - it shows on `/?location=` too
9. [ ] Run `/code-reviewer`, then commit, push and open the PR to `staging` (`Closes #380`). Link it, then run `gh pr checks`.

## Acceptance criteria (#380)

- [x] The toggle is in the header, in the circled spot, and in the mobile menu.
- [x] On and off are clearly different: accent track with a moon on the right, versus a muted track with a sun on the left. Screen readers announce "Dark mode, on/off".
- [x] Clicking it or pressing Space/Enter switches the theme at once.
- [x] The styling matches the app's existing switches.
- [x] The whole page follows the choice, and it is remembered on reload.
