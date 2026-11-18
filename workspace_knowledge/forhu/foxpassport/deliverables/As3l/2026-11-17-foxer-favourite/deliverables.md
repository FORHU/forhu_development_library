---
title: Foxer ♥ favourite on /search — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Foxer ♥ favourite on /search — deliverables

Task: [foxer-favourite](../../../tasks/As3l/foxer-favourite.md) · Issue: fox-passport-republic-app#313

1. [x] Branches `fix/foxer-favourite` in app and API, created with `gh issue develop` and linked to #313. #313 moved to In progress.
2. [x] API: the favourite types list and input validation on add, remove and check.
3. [x] API: idempotent add, a check that the Foxer exists, and Foxer fields joined into the list.
4. [x] API tests: `tests/favorite.http.spec.ts` and `tests/favorite.repository.spec.ts`.
5. [x] Web: `FavoriteType`, a type-aware `useFavorites`, and the pending save after sign-in (`shared/auth/pendingFavorite.ts`).
6. [x] Web: the Foxer card ♥ (toggle, `aria-pressed`, label, filled heart, hidden on your own card).
7. [x] Web: Foxer cards in both Wishlists views, and remove passes the type.
8. [x] Web tests: `src/__tests__/search/foxerFavourite.test.tsx`, `src/__tests__/search/useFavoritesFoxer.test.tsx`, and new cases in `WishlistsPage.test.tsx`.
9. [ ] All verification checks in both repos, plus `/code-reviewer`.
10. [ ] The user reviews; then commit and open the stacked PRs (API first in merge order).
11. [ ] Browser check, signed in and signed out.
