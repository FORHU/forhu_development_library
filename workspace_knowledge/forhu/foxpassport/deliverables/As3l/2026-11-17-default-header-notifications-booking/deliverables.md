---
title: Default header on Notifications and booking/checkout — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Default header on Notifications and booking/checkout — deliverables

1. [x] Create `fix/default-header-notifications-booking` from `fix/profile-activity-media-grid` (a stacked PR, the user's choice). Link it under #309's Development panel (`gh issue develop`). Move #309 and #315 to In progress.
2. [x] Move `LandingHeader` to `src/shared/components/layout/`, and re-export it from the old path.
3. [x] Replace the copied header with `<LandingHeader />` in the 11 files, remove the unused imports, and set `main` to `pt-20 sm:pt-32`.
4. [x] Test: the notifications page renders the shared header, with no Explore link.
5. [x] `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
6. [ ] (blocked: needs a signed-in session) Browser check, signed in, at 390px and 1280px: `/notifications` and every booking/checkout step.
7. [x] `/code-reviewer`. Then stop: the user reviews before any commit or PR.
8. [x] (app#337, linked to #309 and #315 under Development, 2026-11-17) When the user says so: commit, push, and open the stacked PR (base `fix/profile-activity-media-grid`, with `Closes #309` and `Closes #315`).
