---
title: Passport profile opens on Republic Activity — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Passport profile opens on Republic Activity — deliverables

1. [x] Create `fix/profile-default-activity-tab` stacked on `fix/user-menu-icons` (the user's choice), and move #306 to In progress.
2. [x] Decide what happens with no posts: show the empty state (no fallback).
3. [x] `PublicCitizenProfileView.tsx`: default tab `"activity"`; move the Activity button first; reorder the `ProfileTab` union and the panel comments.
4. [x] New test `__tests__/PublicCitizenProfileView.test.tsx`. It checks that Activity is the first tab and is selected, that the empty state shows when there are no posts, and that clicking Venue Stamps switches the panel.
5. [x] `pnpm type-check`, ESLint on the changed files, `pnpm validate`, `pnpm test` (922/922).
6. [ ] Visual check of `/user/<id>`, on a profile with posts and one without.
7. [x] `/code-reviewer`, then open the stacked PR (base `fix/user-menu-icons`, `Closes #306`): app#335, linked to #306 under Development.
8. [ ] After #334 merges, retarget the PR to `staging` and run `gh pr checks`.
