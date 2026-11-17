---
title: Country-aware TIN format (app#299) Deliverables & Execution Plan
status: active
updated: 2026-11-17
created_by: As3l
updated_by: []
---

# Country-aware TIN format (app#299) Deliverables & Implementation Plan

## 1. Deliverables

1. **API:**
   - The TIN format table and `validateTin` / `compactTin` (`src/utils/tax-id-formats.ts`).
   - The `tin-formats` endpoint.
   - The controller check.
   - The `tinCountry` migration.
2. **App:** `TinField` (Tax country picker plus masked TIN), used on the Venue Foxer and Provider Foxer forms.
3. **Tests:** API unit and controller tests, and an app component test.

## 2. Steps

- [ ] **Phase 1: Contracts and schema**
  - [ ] Add `tinCountry String?` to both application models, with a migration (review the SQL) and `prisma generate`.
  - [ ] Build the format table from the CRS reference plus PH (9 or 12 digits), the UAE with no TIN, and the fallback.
- [ ] **Phase 2: API**
  - [ ] Add `validateTin` and `compactTin`, with tests in `tests/tax-id-formats.spec.ts`.
  - [ ] Add `GET /locations/countries/:countryCode/tin-formats`.
  - [ ] Controller: replace `^\d{1,9}$`, default `tinCountry` to `PH`, store the compact TIN, and make sure the service saves `tinCountry`.
- [ ] **Phase 3: App**
  - [ ] Run `pnpm add react-imask imask`.
  - [ ] Add `fetchTinFormats` in `src/shared/api/geo.ts`.
  - [ ] Add `src/shared/components/ui/TinField.tsx`.
  - [ ] Venue Foxer "Your business": use `TinField`; the step's `validate` blocks Continue.
  - [ ] Provider Foxer: use `TinField` (optional); remove the 9-digit cap and the old placeholder.
  - [ ] Add a component test.
- [ ] **Phase 4: Checks**
  - [ ] API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
  - [ ] App: `pnpm validate`, `lint`, `type-check`, `test`, `build`.
  - [ ] Browser check: PH 12-digit, PH 9-digit, UK UTR, India PAN, UAE (no field); then `/code-reviewer`.
- [ ] **Phase 5: Delivery**
  - [ ] PR mode is `auto`: open PRs to `staging` (app `Closes #299`) and check CI.
  - [ ] The owner reviews and merges.

## 3. Acceptance criteria

- [ ] AC-1: The TIN placeholder matches a format the API accepts, on both forms.
- [ ] AC-2: Venue Foxer "Your business" blocks Continue with the API's message when the TIN is invalid.
- [ ] AC-3: A valid TIN submits; PH 9 and 12 digits are both accepted.
- [ ] AC-4: Other countries mask and validate to their own format, and unknown countries use the fallback.
- [ ] AC-5: All checks pass, and WEB-MAYOR-APPLICATION-007 passes.
