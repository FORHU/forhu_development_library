---
title: Listing card contrast
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Listing card contrast

## Status and resume point

- **State:** done (merged into `staging`: `app#387` (2026-11-23), `app#374` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:** Branch created from `origin/staging` (`b46c6fd3`). Deliverables package written. Listing tokens, `categoryBadgeStyle()`, map page and the `/packages`, `/wishlists` and `/search` cards implemented, with tests. Checks run. Visual check passed in both themes on `/venues/map`, `/packages` and `/search` (Foxers, Gear). `/code-reviewer` passed. Committed `a7561222`, PR [app#387](https://github.com/FORHU/fox-passport-republic-app/pull/387) opened to `staging`, linked to #376, CI `Lint, Build & Test` passed (2m46s). Before/after screenshots: private artifact https://claude.ai/artifact/TymEdbFMTaXp7MW5f1jVu6 (As3l, 2026-11-21)
- **Next steps:** signed-in visual check of `/wishlists` → mark done → library integration
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/listing-card-contrast` (pushed; PR #387)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#376` (https://github.com/FORHU/fox-passport-republic-app/issues/376), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Listing cards blend into the page. They should be easy to tell apart, readable, and styled the same across listing pages in both Light and Dark themes.

## Affected repositories

- `fox-passport-republic-app`: `globals.css` tokens, `VenuesMap.tsx` badge helper, and the listing cards on `/venues/map`, `/packages`, `/wishlists` and `/search`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-21-listing-card-contrast/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-21-listing-card-contrast/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-21-listing-card-contrast/diagrams.md)

## Requirements

- **In scope:**
  - shared listing-card tokens with dark and light values;
  - readable category badges;
  - stronger secondary text and the Live Viewport pill on the Venues Map;
  - the same card surface on `/packages`, `/wishlists` and `/search`.
- **Out of scope:**
  - `/categories` `VenueCard`/`EventCard`;
  - the landing `ListingCard`;
  - the admin map;
  - the mobile wishlist photo cards.

## Acceptance criteria

- Cards are clearly separated from the page background in both themes.
- Borders and separators are visible.
- Badge text is ≥ 4.5:1; secondary text is readable.
- The listing pages share one card style.

## Testing requirements

- Additions to `src/__tests__/ui/lightThemeContrast.test.ts`.
- `pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`. `pnpm build` is skipped (styling only).
- Visual check in both themes.

## Dependencies and open questions

None. Open PR #374 touches the same map file (scroll logic only).

## Implementation notes

See [architecture.md](../../../../deliverables/As3l/2026-11-21-listing-card-contrast/architecture.md).

## QA outcomes

2026-11-21, local:

- `lightThemeContrast.test.ts` + `VenuesMap.test.ts`: **passed** (19 tests). The new tests check every category badge at ≥ 4.5:1 in light and dark (lowest 5.23:1), the badge ink variable, and listing tokens in the five listing files.
- `pnpm type-check`: **passed**. `pnpm validate`: **passed**. `eslint` on the changed files: **passed**.
- `pnpm test`: 1092/1093 passed. The 1 failure is **pre-existing / environment**: `src/__tests__/data/permissions.test.ts` compares against the local API clone, which is on an unrelated branch.
- Prettier: changed lines are clean. Three pre-existing differences in `ProviderList.tsx` and `VenuesMapPageClient.tsx` were left alone, to keep the diff surgical.
- `pnpm build`: **skipped** (styling only; no routing, caching or config change).
- Visual (Playwright + Edge, dev server on 6001): `/venues/map` at 449px and desktop, selected card and detail card, `/packages`, `/search` Foxers and Gear tabs, light and dark: **passed**. `/wishlists`: **pending** (needs sign-in).
- `/code-reviewer`: **pass**, no blockers.

## Known limitations

- A venue category outside `CATEGORY_COLORS` now shows a grey badge (`getCategoryColor()` default, same as its map pin) instead of the old hard-coded lime.
- The selected map card is marked by its ring only; it no longer also gets a lighter background.
- The `/packages` and `/search` Foxer card hover is a neutral edge, not a lime border (lime at 40–50% is about 1.2:1 on white).

## Permanent documentation updated

None yet.
