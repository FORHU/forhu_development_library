---
title: Search Max Price limit Deliverables & Execution Plan
status: active
updated: 2026-11-17
created_by: As3l
updated_by: []
---

# Search Max Price limit Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/As3l/2026-11-17-search-max-price-limit/deliverables.md`.
Fix for [app#286](https://github.com/FORHU/fox-passport-republic-app/issues/286).

---

## 1. Deliverables Breakdown

1. **API:** `maxPriceFilter()`, used by the four browse endpoints, with tests.
2. **App:** a Max Price field with live validation, a `PRICE_MAX` cap, helper text, blocked keys and a sanitized URL param. Covered by a test.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: API**
  - [x] `src/utils/price-filter.ts` `maxPriceFilter()`.
  - [x] Use it in `users.controller.ts` `getFoxers`, `asset.controller.ts` `browseAssets`, `service.controller.ts` (browse) and `event-template.controller.ts` `browsePublic`.
  - [x] `tests/price-filter.spec.ts`.
- [x] **Phase 2: App**
  - [x] `maxPriceError()` and `maxPriceParam()` in `src/shared/lib/limits.ts`.
  - [x] `SearchFilters.tsx`: validation, feedback, blocked keys, helper text, `PRICE_MAX`.
  - [x] `SearchClient.tsx`: sanitize `maxPrice`.
  - [x] `src/__tests__/search/maxPriceLimit.test.tsx`.
- [x] **Phase 3: Verification**
  - [x] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint` (touched files), `pnpm build`, and related specs. The full `pnpm test` is blocked locally (the DB is behind the migrations); CI covers it.
  - [x] App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
  - [x] Browser check.
- [x] **Phase 4: Delivery**
  - [x] PRs to `staging`. App: `Closes #286`. API: references `FORHU/fox-passport-republic-app#286`. PR mode is auto.

---

## 3. Acceptance Criteria (from #286)

- [x] Users can't apply a Max Price above the limit (9,999,999.99).
- [x] Negative and invalid numeric values are rejected.
- [-] Min Price can't exceed Max Price: **N/A**, since there's no Min Price filter (scope decision).
- [x] Validation feedback is shown for invalid entries, and helper text shows the maximum.
- [x] Price filtering still returns accurate results within the allowed range.
