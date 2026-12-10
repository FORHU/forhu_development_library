---
title: Venues Map detail card hidden behind bottom nav
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [As3l, rmValdez]
owner: As3l
---

# Venues Map detail card hidden behind bottom nav

## Status and resume point

- **State:** done (merged into `staging`: `app#202` (2026-10-30); archived by rmValdez, 2026-12-10)
- **Done so far:** Created issue #201 and set it to In progress on board 29; branched `fix/visual-bugs` from `origin/staging`; added bottom-nav clearance and card positioning/max-height in `VenuesMapPageClient.tsx`; lint passed (As3l, 2026-10-30)
- **Done so far (2):** `/creator-dashboard/assets`: the status pills on asset cards were painting over the "All Status" filter menu and the header's More menu (pill wrapper `z-50`). It is now `z-10`, rising to `z-40` only while that pill's menu is open (`has-[[aria-expanded=true]]`), and `StatusBadge` sets `aria-expanded`. Lint passed; no type errors in `src/` (As3l, 2026-10-30)
- **Done so far (3):** `/creator-dashboard` below `lg` (`MobileCreatorHome`) now matches desktop. It uses the same gradient background (shared `CREATOR_DASHBOARD_BG` in `features/dashboard/components/dashboardBackground.ts`, also used by `HostDashboardClient`) and `font-body antialiased`. Top padding is `pt-20 sm:pt-32` so the header (`sm:top-6 sm:h-18`) no longer covers the greeting. "Take the tour" moved from above the guide card (negative margin) to the greeting row via a new `tourButton` slot. Validate and lint passed; no type errors in `src/` (As3l, 2026-10-30)
- **Done so far (4):** Added a shared `BackButton` (`src/shared/components/ui/BackButton.tsx`, with tests) and swapped it into 47 files. That replaces the 9 audited back-button styles (A–H) with `variant="icon" | "label"` and `tone="overlay"`. Every site keeps its original click behaviour (`router.back()`, `smartBack`, link, or `onBack`). Unused imports are removed, and `ApplicationFlowHeader`'s × button is now labelled "Close". Left as is: `AdminSidebar` "Back to site" (its link also closes the sidebar), error-state text buttons, lightboxes and the product tour. Audit and proposal artifact: https://claude.ai/artifact/VMNr35gtwr6J9aNgdQfUsF. validate, lint, type-check, test (514/514) and build all passed (As3l, 2026-10-30)
- **Done so far (5):** `/code-reviewer` found no blockers. Made 4 commits on `fix/visual-bugs` (map card, asset pills, creator dashboard, BackButton), pushed, and opened PR #202 to `staging` (https://github.com/FORHU/fox-passport-republic-app/pull/202, Closes #201). CI "Lint, Build & Test" passed (As3l, 2026-10-30)
- **Next steps:** 0. PR #202 is merged into `staging` and issue #201 is closed (As3l, 2026-10-30). 1. User checks `/venues/map` visually at <640, 640–1023, ≥1024px and on a short window; `/creator-dashboard/assets` (filter menu, More menu, opening a pill's status menu); and `/creator-dashboard` across 1024px and 640px (background, font, greeting under header, tour button). 2. Run `/code-reviewer`. 3. Decide whether #201 covers all three fixes or new issues are needed. 3. Commit/PR to `staging` only when the user says so.
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none for this task); `fox-passport-republic-app`: `fix/visual-bugs`, pushed, clean, PR #202 merged into `staging`
- **Issues:** `fox-passport-republic-app#201` (https://github.com/FORHU/fox-passport-republic-app/issues/201), closed (merged to staging), board status `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Below `lg` (1024px), the fixed `MobileBottomNav` covers the bottom of `/venues/map`. The floating venue detail card shown when a pin is selected is mostly hidden, and the end of the venue list is cut off. Make both fully visible.

## Affected repositories

- `fox-passport-republic-app`: layout fix in `src/features/venue/components/VenuesMapPageClient.tsx`

## Requirements

- **In scope:** Venues Map page layout (list column, map pane, floating detail card).
- **Out of scope:** `MobileBottomNav` itself, admin venues map, other pages.

## Acceptance criteria

See issue #201: the card is fully visible above the nav at 640–1023px; on phones it sits above the List/Map toggle; the list end can be scrolled into view; the card scrolls rather than clips on short windows; the desktop layout is unchanged.

## Testing requirements

Localized styling change: `pnpm type-check`, `pnpm lint`, and a manual visual check in the browser.

## Dependencies and open questions

None.

## Implementation notes

- Content row gets `pb-24 lg:pb-0` (nav is 68px tall at `bottom: 1rem`, `lg:hidden`), the same idea as `UserFooter.tsx` (`pb-28 lg:pb-10`).
- Detail card: `bottom-16 sm:bottom-6` clears the phone-only List/Map toggle (`fixed bottom-24`). `max-h-[calc(100%-5.5rem)] sm:max-h-[calc(100%-3rem)]` with `overflow-y-auto` (replacing `overflow-hidden`) keeps it inside the map pane.

## QA outcomes

- `eslint` on the changed file: passed.
- `pnpm type-check`: pre-existing failure. The only errors are in the generated `.next/types/validator.ts`, which is stale from another branch (refers to `src/app/progress/layout.js` and `src/app/messages/layout.js`). There are no errors in `src/`.
- Manual visual check: pending (user).
- `validate`, `test`, `build`: skipped because the change is a localized className edit.

## Known limitations

None known.

## Permanent documentation updated

None.
