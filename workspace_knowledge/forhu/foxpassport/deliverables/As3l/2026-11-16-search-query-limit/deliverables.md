---
title: Foxer search query limit Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: As3l
updated_by: []
---

# Foxer search query limit Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/As3l/2026-11-16-search-query-limit/deliverables.md`.
Fix for [app#300](https://github.com/FORHU/fox-passport-republic-app/issues/300).

---

## 1. Deliverables Breakdown

1. **API:** `SEARCH_QUERY_MAX` and a `searchQuery()` helper, used by `/users/foxers`, `/asset/browse` and `/service/browse`, with tests.
2. **App:** the search box caps input at 200 characters, a `q` from the URL is cut to 200, and the chips truncate with the full text available. Covered by a test.

---

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Contracts**
  - [ ] `SEARCH_QUERY_MAX = 200` in API `src/utils/limits.ts` and app `src/shared/lib/limits.ts`.
- [ ] **Phase 2: API**
  - [ ] `searchQuery()` in `src/utils/search-terms.ts`.
  - [ ] Use it in `users.controller.ts` `getFoxers`, `asset.controller.ts` `browseAssets` and `service.controller.ts` `browseServices`.
  - [ ] `tests/search-query-limit.spec.ts`.
- [ ] **Phase 3: App**
  - [ ] `SearchClient.tsx`: cut `q`, add `maxLength` to the input, truncate the chips.
  - [ ] `src/__tests__/search/searchQueryLimit.test.tsx`.
- [ ] **Phase 4: Verification**
  - [ ] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [ ] App: `pnpm type-check`, `pnpm lint`, `pnpm test` (plus `pnpm validate`).
  - [ ] Manual check at 320px and at desktop width.
- [ ] **Phase 5: Delivery**
  - [ ] PRs to `staging`. App: `Closes #300`. API: references `FORHU/fox-passport-republic-app#300`. PR mode is auto.

---

## 3. Acceptance Criteria (from #300)

- [ ] The search box has a 200-character max length, and typing or pasting beyond it is cut off.
- [ ] A `q` longer than the limit that arrives through the URL is trimmed, in both the box and the chip.
- [ ] The query chip truncates with an ellipsis, with the full text in `title` and the screen-reader label, and it never makes the page scroll sideways.
- [ ] The API trims `q` above the same limit on the Foxer search endpoints.
