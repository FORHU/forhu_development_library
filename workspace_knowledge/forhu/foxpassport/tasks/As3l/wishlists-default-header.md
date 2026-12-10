---
title: Wishlists page uses the default header (app#310)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Wishlists page uses the default header (app#310)

## Status and resume point

- **State:** done (merged into `staging`: `app#338` (2026-11-17), `app#337` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the bug. Neither wishlist view rendered `LandingHeader`. Desktop had its own fixed header (BackButton + "Saved"), and mobile had a fixed bar at `top: 62` (logo, BackButton, "Saved"). Created `fix/wishlists-default-header` from `fix/default-header-notifications-booking` with `gh issue develop`, so the branch is linked under #310's Development panel. Moved #310 to In progress. (As3l, 2026-11-17)
- **Done so far (cont.):** Implemented, uncommitted:
  - `page.tsx` renders `<LandingHeader />` once, above both views.
  - Both views drop their own header and get an `h1` "Wishlists" in the `/booking` style.
  - Padding: `pt-24 sm:pt-36` on desktop and 96px on mobile.
  - Copy: "Your wishlist is empty", "Remove from wishlist", and "Untitled" for a card with no name.
  - New test `src/app/wishlists/__tests__/WishlistsPage.test.tsx`.
  - All 5 checks pass, and `/code-reviewer` passed. (As3l, 2026-11-17)
- **Done so far (cont.):** The user reviewed the code and asked for the PR.
  - Committed `7033e5e4` and pushed `fix/wishlists-default-header`.
  - Opened stacked PR app#338 (https://github.com/FORHU/fox-passport-republic-app/pull/338) with base `fix/default-header-notifications-booking`.
  - Linked it under #310's Development panel with GraphQL `addCloseIssueReferences`. Verified: `closingIssuesReferences` = [310].
  - `gh pr checks 338`: no checks yet. CI runs only on PRs into `main` or `staging`. (As3l, 2026-11-17)
- **Next steps:**
  1. Signed-in browser check of `/wishlists` at 390px and 1280px.
  2. After #337 merges, retarget #338 to `staging` and run `gh pr checks 338`.
  3. Mark done once it merges.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-app`: `fix/wishlists-default-header` (PR app#338), **stacked on `fix/default-header-notifications-booking`** (app#337 → #336). This was the user's choice.
- **PR mode:** `manual` for this task (the user reviews first).
- **Issues:** `fox-passport-republic-app#310` (https://github.com/FORHU/fox-passport-republic-app/issues/310), board status `In progress`. Related: #309.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

`/wishlists` shows the app's default header at every width, has a normal page heading, and uses the name **Wishlists** in the menu, the title and the empty state.

## Affected repositories

- `fox-passport-republic-app`: `src/app/wishlists/page.tsx`, `src/app/wishlists/WishlistsClient.tsx`, `src/features/wishlist/components/MobileWishlistView.tsx`, and the new `src/app/wishlists/__tests__/WishlistsPage.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-wishlists-default-header/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-wishlists-default-header/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-wishlists-default-header/diagrams.md)

## Requirements

- **Decision:** the name is **Wishlists**. The route, the menu label, the metadata and the settings copy already use it. (As3l, 2026-11-17)
- **In scope:** the header, the heading and padding, and this page's copy.
- **Out of scope:** "Save"/heart wording on venue and event pages; the mobile heart icon, which is a `span` inside a `button` with no `aria-label` (pre-existing).

## Acceptance criteria

- [x] `/wishlists` shows the default `LandingHeader` on desktop, and mobile gets the same header and the bottom nav as other pages. Covered by a test; the browser check is pending.
- [x] The title sits under the header as a normal page heading (like `/booking`), and the content clears the fixed header.
- [x] One name, Wishlists, in the menu, the title and the empty state.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`, and a signed-in browser check.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.
- The first `pnpm build` stopped with a Next.js `SecurityFatalError` upgrade notice (Next.js 16.4.2). The retry passed. The upgrade is not part of this task.

## QA outcomes

- `pnpm validate`: passed (2026-11-17)
- `pnpm lint`: passed, 0 errors. None of the 86 warnings are in the changed files. (2026-11-17)
- `pnpm type-check`: passed (2026-11-17)
- `pnpm test`: passed, 136 files / 944 tests (2026-11-17)
- `pnpm build`: passed on the retry, after the Next.js upgrade notice (2026-11-17)
- `/code-reviewer`: passed, no blockers (2026-11-17)
- Signed-in browser check: pending
- CI: N/A until the PR is retargeted to `staging`

## Known limitations

- The page no longer has a back arrow. The header's tabs and menu are the way out, as on `/booking`.

## Permanent documentation updated

None yet.
