---
title: User menu — one icon per row; remove My Bookings (app#305, app#311)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# User menu — one icon per row; remove My Bookings (app#305, app#311)

## Status and resume point

- **State:** done (merged into `staging`: `app#334` (2026-11-17), `app#333` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the overlaps. Created `fix/user-menu-icons` stacked on `fix/republic-sidebar-scroll` (the user's choice) and moved #305 and #311 to In progress. Decided to follow #311: remove My Bookings, keep Bookings in "Go to". (As3l, 2026-11-17)
- **Done so far (cont.):** Implemented: Trips → `Luggage`, My Public Passport → `IdCard`, Verification → `BadgeCheck`, Partner Foxer Hub → `Handshake`, My Bookings removed. Added `__tests__/ui/userMenuIcons.test.tsx` (3 tests; it renders the real currency and theme switchers so their icons count). Confirmed the uniqueness test fails when a duplicate icon is put back. type-check, ESLint, `pnpm validate` and `pnpm test` (132 files / 918 tests) pass. (As3l, 2026-11-17)
- **Done so far (cont.):** `/code-reviewer` passed with no blockers. At the user's request, committed `b5a9ed7d`, pushed, and opened stacked PR app#334 (https://github.com/FORHU/fox-passport-republic-app/pull/334) with base `fix/republic-sidebar-scroll`. (As3l, 2026-11-17)
- **Next steps:** 1. Visual check of the menu on a normal page and on `/creator-dashboard`, at desktop and phone widths. 2. After #333 merges, change #334's base to `staging` and run `gh pr checks 334`. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/user-menu-icons` (PR app#334), **stacked on `fix/republic-sidebar-scroll`** (app#333 → #332 → #331 → #330). This was the user's choice.
- **PR mode:** `auto` (visibility: `ready`, from the project README). The PR base is `fix/republic-sidebar-scroll`. Retarget it to `staging` once #333 merges.
- **Issues:** `fox-passport-republic-app#305` (https://github.com/FORHU/fox-passport-republic-app/issues/305) and `#311` (https://github.com/FORHU/fox-passport-republic-app/issues/311), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

No two rows in the avatar / ☰ user menu share an icon, and each page appears in the menu once.

## Affected repositories

- `fox-passport-republic-app`: `user-menu/UserMenuNavLinks.tsx`, `user-menu/types.ts`, new `__tests__/ui/userMenuIcons.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-user-menu-icons/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-user-menu-icons/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-user-menu-icons/diagrams.md)

## Requirements

- **Decision:** for the Bookings duplicate, follow #311 (remove My Bookings from the menu links, keep Bookings in the app nav). Decided by As3l, 2026-11-17.
- **In scope:** the icons on the user-menu rows, removing My Bookings, a regression test.
- **Out of scope:** the "Go to" rows use Material Symbols (from the shared `APP_NAV`), not lucide; the profile header's role badges (not menu rows).

## Acceptance criteria

- [x] #305: no two rows in the user menu share an icon (desktop, and with the app nav shown). Covered by a test; the visual check is pending.
- [x] #305: rows that open the same page use the same icon, or the duplicate row is removed.
- [x] #305: icons stay lucide `w-4 h-4`, and "Soon" rows keep the disabled look.
- [x] #311: My Bookings is removed from the user menu.
- [x] #311: Bookings can still be reached in one tap/click from the top bar, the bottom nav, and "Go to" in the dashboard/admin menu.
- [x] #311: tests and E2E specs updated (none open My Bookings from the menu; checked with grep).

## Testing requirements

`pnpm type-check`, ESLint on the changed files, `pnpm validate`, `pnpm test`, and a visual check in the browser. `pnpm build` is skipped: this is a localized component change.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.

## QA outcomes

- `pnpm type-check`: passed (2026-11-17)
- `eslint` on the 3 changed files: passed (2026-11-17)
- Prettier: the new test file is formatted. `UserMenuNavLinks.tsx` already failed `prettier --check` on HEAD (the badge line and the row `<button>` indentation); those lines are untouched, so the file was not reformatted.
- `pnpm validate`: passed (2026-11-17)
- `pnpm test`: passed, 132 files / 918 tests (2026-11-17)
- `pnpm build`: skipped (localized component change)
- Visual check in the browser: pending
- `/code-reviewer`: passed, no blockers (2026-11-17)
- CI (`gh pr checks 334`): N/A until retargeted to `staging` (CI runs only on PRs into `main`/`staging`)

## Known limitations

- The "Go to" rows still use Material Symbols at 18px (from the shared `APP_NAV`), not lucide `w-4 h-4`.
- On pages that have neither the top tabs nor the bottom nav, the menu no longer offers Bookings (as #311 intends).

## Permanent documentation updated

None yet.
