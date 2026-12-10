---
title: Republic left sidebar can't scroll; Partner Resource Pool for investors only (app#304)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Republic left sidebar can't scroll; Partner Resource Pool for investors only (app#304)

## Status and resume point

- **State:** done (merged into `staging`: `app#333` (2026-11-17), `app#332` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the cause: the sticky aside had no max height, and the inline map captured the wheel. Created the branch from `origin/staging` and moved #304 to In progress. Implemented the aside scroll cap, cooperative gestures on the inline map, the investor-only card, and the corrected comments, plus 3 new tests. type-check, ESLint, `pnpm validate` and `pnpm test` (897/897) pass. (As3l, 2026-11-17)
- **Done so far (cont.):** `/code-reviewer` passed with no blockers (one Prettier line-wrap fixed). At the user's request, rebased onto `fix/post-menu-stacking`, committed `af8206fa`, pushed, and opened stacked PR app#333 (https://github.com/FORHU/fox-passport-republic-app/pull/333) with base `fix/post-menu-stacking`. On the stacked branch, type-check, ESLint and `pnpm test` (131 files / 915 tests) pass. (As3l, 2026-11-17)
- **Next steps:** 1. Check visually at 1366×768 and 1440×800, as an investor (map open) and as a Citizen. 2. After #330, #331 and #332 merge, change #333's base to `staging` and run `gh pr checks 333`. CI only runs on PRs into `main`/`staging`, so there are no checks until then. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/republic-sidebar-scroll`, **stacked on `fix/post-menu-stacking`** (app#332 → #331 → #330). This was the user's choice.
- **PR mode:** `auto` (visibility: `ready`, from the project README). The PR base is `fix/post-menu-stacking`. Retarget it to `staging` once #332 merges.
- **Issues:** `fox-passport-republic-app#304` (https://github.com/FORHU/fox-passport-republic-app/issues/304), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On `/republic` (desktop, ≥1024px), every part of the left sidebar can be reached at common laptop heights, and scrolling over the inline map doesn't trap the page. The Partner Resource Pool card (depot/capital map) shows only to investors.

## Affected repositories

- `fox-passport-republic-app`: `app/republic/page.tsx`, `RepublicLeftSidebar`, `PartnerEquipmentDepotCard` (comment only), `__tests__/ui/roleVisibility.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-republic-sidebar-scroll/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-republic-sidebar-scroll/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-republic-sidebar-scroll/diagrams.md)

## Requirements

- **Decision:** show the card only to investors (`isPartnerUser`: `roleType` includes `investor`). Decided by As3l, 2026-11-17.
- **In scope:** left aside scroll cap, inline map gestures, gating the card, correcting the outdated comment.
- **Out of scope:** `/republic/investments`, the user menu entry, the mobile control bar banner (still shown to everyone), the right sidebar.

## Acceptance criteria

- [x] Decision recorded: investors only.
- [x] Every part of the left sidebar can be reached at laptop heights (`max-h-[calc(100vh-7rem)] overflow-y-auto`). The code is done; the visual check is pending.
- [x] Scrolling over the map doesn't trap the page scroll (`dragPan={false}` → cooperative gestures). The code is done; the visual check is pending.
- [x] The outdated comment in `RepublicLeftSidebar.tsx` is corrected.

## Testing requirements

`pnpm type-check`, ESLint on the changed files, `pnpm validate`, `pnpm test`, and a visual check in the browser. `pnpm build` is skipped: this is a localized styling and visibility change.

## Implementation notes

- On Windows, run Vitest from a shell whose cwd uses an uppercase drive (`C:\...`). With `c:\...`, Vite loads React twice and component tests fail with `Cannot read properties of null (reading 'useState')`. This also happens on untouched `staging`.

## QA outcomes

- `pnpm type-check`: passed (2026-11-17)
- `eslint` on the 4 changed files: passed (2026-11-17)
- `pnpm validate`: passed (2026-11-17)
- `pnpm test`: passed, 128 files / 897 tests on the staging base; 131 files / 915 tests after stacking (2026-11-17)
- `pnpm build`: skipped (localized change)
- Visual check in the browser: pending
- `/code-reviewer`: passed, no blockers (2026-11-17)
- CI (`gh pr checks 333`): N/A until retargeted to `staging` (CI runs only on PRs into `main`/`staging`)

## Known limitations

- The mobile control bar's Equipment Depots banner is still shown to every role.

## Permanent documentation updated

None needed.
