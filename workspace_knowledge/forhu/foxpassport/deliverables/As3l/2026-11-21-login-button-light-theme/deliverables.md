---
title: Sign In button in Light Theme (app#367) — deliverables
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Sign In button in Light Theme (app#367) — deliverables

Branch: `fix/login-button-light-theme` (app), from `origin/staging` (`b46c6fd3`).

## Steps

1. [x] `LandingHeader.tsx`: remove the white hover wipe from the Sign In button.
2. [x] Regression test in `__tests__/landing/landingHeader.test.tsx`.
3. [x] Checks: `pnpm type-check`, `pnpm lint`, the header test.
4. [x] Visual check: Sign In at rest and on hover, light and dark, at 1440, 768 and 390px.
5. [x] `/code-reviewer` (pass), then PR [#391](https://github.com/FORHU/fox-passport-republic-app/pull/391) to `staging`, linked to #367. CI passed (4m22s).
