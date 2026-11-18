---
title: User menu — one icon per row; remove My Bookings — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# User menu — one icon per row; remove My Bookings — deliverables

1. [x] Create `fix/user-menu-icons` stacked on `fix/republic-sidebar-scroll` (the user's choice), and move #305 and #311 to In progress.
2. [x] Decide how to handle the Bookings duplicate: follow #311.
3. [x] `UserMenuNavLinks.tsx`: Trips → `Luggage`, My Public Passport → `IdCard`, Verification → `BadgeCheck`; remove My Bookings; drop the unused imports.
4. [x] `user-menu/types.ts`: Partner Foxer Hub → `Handshake`.
5. [x] Tests in the new `__tests__/ui/userMenuIcons.test.tsx`: every row has its own icon (admin + investor, with the app nav shown); My Bookings is gone and Bookings is still in "Go to".
6. [x] `pnpm type-check`, ESLint on the changed files, `pnpm validate`, `pnpm test` (918/918).
7. [ ] Visual check: the menu on a normal page and on `/creator-dashboard`, at desktop and phone widths.
8. [x] `/code-reviewer`, then open the stacked PR (base `fix/republic-sidebar-scroll`, `Closes #305`, `Closes #311`): app#334.
9. [ ] After #333 merges, retarget the PR to `staging` and run `gh pr checks`.
