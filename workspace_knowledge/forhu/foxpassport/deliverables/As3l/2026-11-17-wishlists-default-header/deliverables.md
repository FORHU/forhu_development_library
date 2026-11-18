---
title: Wishlists page uses the default header — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Wishlists page uses the default header — deliverables

1. [x] Create `fix/wishlists-default-header` stacked on `fix/default-header-notifications-booking` (the user's choice), linked under #310's Development panel. Move #310 to In progress.
2. [x] `page.tsx`: render `<LandingHeader />` above both views.
3. [x] `WishlistsClient.tsx`: remove the custom header, add the `h1` "Wishlists", and use `pt-24 sm:pt-36`.
4. [x] `MobileWishlistView.tsx`: remove the fixed nav bar, add the `h1` "Wishlists", and change the padding to clear the shared header.
5. [x] Copy: use Wishlists everywhere (empty state, aria-label, fallback name).
6. [x] Test: `src/app/wishlists/__tests__/WishlistsPage.test.tsx`.
7. [x] `pnpm validate`, `lint`, `type-check`, `test` (944/944), `build`; `/code-reviewer`.
8. [x] The user reviews the code.
9. [ ] Signed-in browser check at 390px and 1280px.
10. [x] Open the stacked PR app#338 (base `fix/default-header-notifications-booking`, `Closes #310`), linked under #310's Development panel.
11. [ ] After #337 merges, retarget the PR to `staging` and run `gh pr checks`.
