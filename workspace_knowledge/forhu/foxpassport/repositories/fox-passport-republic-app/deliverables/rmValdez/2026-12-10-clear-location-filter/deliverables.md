---
title: Clear location filter on search and packages (api#182) Deliverables
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Clear location filter on search and packages (api#182) Deliverables

## Steps

1. Add a scoped `"Clear"` button to the `Location` fieldset in `src/features/search/components/SearchFilters.tsx` (visible only when `country` or `city` is active; clears only location params).
2. Add an accessible clear button (`aria-label="Clear city"`) to `HeroSearch`'s `Where` input in `src/features/landing/journey/booking.tsx` and a `"Clear location"` button in `src/features/landing/journey/PackageResults.tsx` that clears only `city`/`label` while preserving `category` and `startDate`.
3. Add Vitest component tests verifying clear visibility, immediate filter reset, and preservation of other filters across `SearchFilters` and `PackageResults`/`HeroSearch`.
4. Run `validate`, `eslint`, `tsc --noEmit`, and Vitest specs; commit, push, and open PR to `staging` (`Closes FORHU/fox-passport-republic-api#182`).
