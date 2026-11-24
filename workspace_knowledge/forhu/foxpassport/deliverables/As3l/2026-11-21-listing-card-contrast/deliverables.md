---
title: Listing card contrast (app#376) — deliverables
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# Listing card contrast (app#376) — deliverables

Branch: `fix/listing-card-contrast` (app), from `origin/staging` (`b46c6fd3`).

## Steps

1. [x] `globals.css`: listing tokens (dark + light) and `--category-ink-mix`.
2. [x] `VenuesMap.tsx`: `categoryBadgeStyle()`.
3. [x] `VenuesMapPageClient.tsx`: card recipe, badges, text and header pill contrast, skeleton and empty state.
4. [x] `PackageResults.tsx`, `WishlistsClient.tsx`, `ProviderList.tsx`, `EventFoxersSection.tsx`: card recipe.
5. [x] Tests in `__tests__/ui/lightThemeContrast.test.ts`: badge ink ≥ 4.5:1 in both themes; each touched listing file uses the listing tokens and no `bg-white/3`.
6. [x] Checks: `pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`. `pnpm build` is skipped (styling only).
7. [ ] Visual check in light and dark: `/venues/map`, `/packages`, `/search` (Foxers, Gear) done; `/wishlists` left (needs sign-in).
8. [x] `/code-reviewer` (pass), then PR [#387](https://github.com/FORHU/fox-passport-republic-app/pull/387) to `staging`, linked to #376, CI passed.
