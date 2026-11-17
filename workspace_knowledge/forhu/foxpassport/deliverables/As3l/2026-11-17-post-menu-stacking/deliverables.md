---
title: Republic post menu stacking — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic post menu stacking — deliverables

1. [x] Create `fix/post-menu-stacking` from `fix/kpi-card-icons` (stacked, user's choice) and move #302 to In progress.
2. [x] `PostCard.tsx`: add `has-[[aria-expanded=true]]:z-20` to the `<article>`.
3. [x] `PostOptionsMenu.tsx`: add `aria-haspopup="menu"` and `aria-expanded` to the ⋯ button, `role="menu"` to the dropdown and `role="menuitem"` to its buttons.
4. [x] Test `__tests__/PostOptionsMenu.test.tsx`: `aria-expanded` toggles on click and outside click, and the card carries the lift class.
5. [x] `pnpm type-check`, ESLint on the changed files, and the Republic tests pass.
6. [ ] Visual check: `/republic`, `/republic/saved`, a pinned post, a partner post, the detail modal, and the Share menu.
7. [x] `/code-reviewer`, then open the stacked PR (base `fix/kpi-card-icons`, `Closes #302`): app#332.
