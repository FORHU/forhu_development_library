---
title: Default header on Notifications and booking/checkout (app#309, #315)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Default header on Notifications and booking/checkout (app#309, #315)

## Status and resume point

- **State:** done (merged into `staging`: `app#337` (2026-11-17), `app#336` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the bug: each page has a copied old `<header>`, because the architecture validator blocks imports from `features/landing`. Planned the fix. Created `fix/default-header-notifications-booking` from `fix/profile-activity-media-grid` and linked it under #309's Development panel. Moved #309 and #315 to In progress. (As3l, 2026-11-17)
- **Done so far (cont.):** Implemented the fix, uncommitted:
  - `LandingHeader` moved to `src/shared/components/layout/`, with a one-line re-export at the old path.
  - The 11 files render `<LandingHeader />` instead of the copied header, with unused imports removed and `main` set to `pt-20 sm:pt-32`.
  - New `NotificationListClient.test.tsx`.
  - validate, lint, type-check, test and build pass, and `/code-reviewer` passed. The signed-in browser check is blocked: signed out, every route redirects to `/`. (As3l, 2026-11-17)
- **Done so far (cont.):** The user asked for the PR.
  - Committed `cdb97aa5` and pushed `fix/default-header-notifications-booking`.
  - Opened stacked PR app#337 (https://github.com/FORHU/fox-passport-republic-app/pull/337) with base `fix/profile-activity-media-grid`.
  - Linked it under the Development panel of #309 and #315 with GraphQL `addCloseIssueReferences`. Verified: `closingIssuesReferences` = [309, 315].
  - `gh pr checks 337`: no checks yet. CI runs only on PRs into `main` or `staging`.
  - Before/after mockup page: https://claude.ai/artifact/8FNuh4Kk2dsJNLKzmvon9N (private). (As3l, 2026-11-17)
- **Next steps:** 1. Signed-in browser check of `/notifications` and the booking/checkout steps at 390px and 1280px. 2. After #336 merges, retarget #337 to `staging` and run `gh pr checks 337`. 3. Mark done once it merges.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-app`: `fix/default-header-notifications-booking` (PR app#337), **stacked on `fix/profile-activity-media-grid`** (app#336).
- **PR mode:** `manual` for this task (the user reviews first). When asked, open the PR with base `fix/profile-activity-media-grid`, `Closes #309` and `Closes #315`.
- **Issues:** `fox-passport-republic-app#309` (https://github.com/FORHU/fox-passport-republic-app/issues/309) and `#315` (https://github.com/FORHU/fox-passport-republic-app/issues/315), both `In progress`.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

`/notifications` and the booking/checkout pages show the default `LandingHeader`, with the same tabs, bell and user menu as the rest of the app. The copied header markup is removed.

## Affected repositories

- `fox-passport-republic-app`:
  - `LandingHeader` moves to `src/shared/components/layout/`, with a re-export at the old path.
  - `NotificationListClient`
  - `app/booking/_components/{Asset,Service,Venue}BookingClient`
  - 7 `features/booking/components/*Client` files

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-default-header-notifications-booking/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-default-header-notifications-booking/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-default-header-notifications-booking/diagrams.md)

## Requirements

- **In scope:** the 11 files listed in #309, which include #315's four venue files.
- **Out of scope:** the same old header in `FulfillmentPassClient`, `WriteReviewClient`, `MatchConfig` and `PassportStampsClient` (follow-up). A minimal checkout header (the user chose the full default header).

## Acceptance criteria

- [x] `/notifications` uses the default `LandingHeader`, with the same tabs, bell and user menu. Covered by a test; signed-in visual check pending.
- [x] The booking/checkout pages listed in the issue use it too.
- [x] The copied header markup is removed from the 11 files.
- [ ] Page content still clears the fixed header on mobile and desktop. Correct by the numbers; signed-in visual check pending.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` (a shared layout component moved), plus a browser check signed in.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.

## QA outcomes

- `pnpm validate`: passed. No feature-isolation violations (2026-11-17).
- `pnpm lint`: passed, 0 errors. The changed files have no warnings; the 86 repo-wide warnings were already there.
- Prettier: the 5 changed files that were Prettier-clean before are still clean. In the others, Prettier was not run, so their existing formatting stays as it was. Only the blank lines this change left behind were removed.
- `pnpm type-check`: passed (2026-11-17)
- `pnpm test`: passed, 135 files / 942 tests, including the new `NotificationListClient.test.tsx` (2026-11-17)
- `pnpm build`: passed on the second run. The first stopped after compiling with Next's `SecurityFatalError` upgrade notice, as before; this change didn't cause it.
- Browser check: **Blocked** (no signed-in session). Signed out, all 11 routes redirect to `/`. The script (Playwright with Edge, :6001) confirmed one header and no Explore tab only on that redirect target.
  - Clearance by the numbers: the header bar ends at 56px (mobile) / 104px (`sm`+). Content starts at 80px / 128px, and `sticky top-32` sidebars sit at 128px.
- `/code-reviewer`: passed, no blockers (2026-11-17)
- CI: N/A until #337 is retargeted to `staging`

## Known limitations

- On mobile, signed-in users now see `MobileBottomNav` on booking and checkout pages, as on `/booking`. `pb-28` keeps content clear of it.
- `CheckoutSuccessClient` is still desktop-only. Phones get `MobileBookingSuccess`, with its own nav bar, which is unchanged.
- Follow-up: the same old header remains in `FulfillmentPassClient`, `WriteReviewClient`, `MatchConfig` and `PassportStampsClient`.

## Permanent documentation updated

None yet.
