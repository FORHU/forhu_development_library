---
title: Account settings button on your own passport profile — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Account settings button on your own passport profile — deliverables

1. [x] Create `fix/profile-account-settings-button` stacked on `fix/wishlists-default-header` (the user's choice), linked under #312's Development panel. Move #312 to In progress.
2. [x] `PublicCitizenProfileView.tsx`: in the `isMe` branch, add "My Passport" (`/user`, `person`) and "Account settings" (`/user/settings`, `settings`).
3. [x] Tests in `PublicCitizenProfileView.test.tsx`: both links show on your own profile, neither shows on someone else's, and "My Dashboard" is gone.
4. [x] `pnpm validate`, `lint`, `type-check`, `test` (946/946), `build`; `/code-reviewer`.
5. [x] The user reviews the code.
6. [ ] Signed-in browser check of your own `/user/[id]` at 390px and 1280px, plus another user's profile.
7. [x] Open the stacked PR app#339 (base `fix/wishlists-default-header`, `Closes #312`), linked under #312's Development panel.
8. [ ] After #338 merges, retarget the PR to `staging` and run `gh pr checks`.
