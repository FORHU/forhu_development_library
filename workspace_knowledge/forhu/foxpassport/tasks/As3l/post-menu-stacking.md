---
title: Republic post ⋯ menu covered by the next post card (app#302)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Republic post ⋯ menu covered by the next post card (app#302)

## Status and resume point

- **State:** done (merged into `staging`: `app#332` (2026-11-17), `app#331` (2026-11-17), `app#330` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the cause (a backdrop-blur stacking context on each `PostCard`). Created the branch and moved #302 to In progress. (As3l, 2026-11-17)
- **Done so far (cont.):** Added the `PostCard` lift class and the `PostOptionsMenu` ARIA attributes and roles, plus `PostOptionsMenu.test.tsx` (5 tests). Type-check, ESLint and the Republic tests (40/40) pass. `/code-reviewer` passed with no blockers. (As3l, 2026-11-17)
- **Done so far (cont.):** Committed `273dc4fb`, pushed, and opened stacked PR app#332 (https://github.com/FORHU/fox-passport-republic-app/pull/332) with base `fix/kpi-card-icons`. (As3l, 2026-11-17)
- **Next steps:** 1. Check visually in the browser (`/republic`, `/republic/saved`, pinned, partner, detail modal, Share menu). 2. After #330 and #331 merge, change #332's base to `staging` and run `gh pr checks 332`. CI only runs on PRs into `main`/`staging`, so there are no checks until then. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/post-menu-stacking`, **stacked on `fix/kpi-card-icons`** (app#331, which is itself stacked on `fix/tin-country-format`/app#330). This was the user's choice.
- **PR mode:** `auto` (visibility: `ready`, from the project README). The PR base is `fix/kpi-card-icons`. Retarget it to `staging` once #331 merges.
- **Issues:** `fox-passport-republic-app#302` (https://github.com/FORHU/fox-passport-republic-app/issues/302), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On `/republic`, `/republic/saved` and in the post detail modal, an open post ⋯ menu must show completely and be clickable above the next card. The ⋯ button must expose `aria-haspopup="menu"` and `aria-expanded`.

## Affected repositories

- `fox-passport-republic-app`: `PostCard`, `PostOptionsMenu`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-post-menu-stacking/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-post-menu-stacking/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-post-menu-stacking/diagrams.md)

## Requirements

- **In scope:** the stacking of the post card while its menu is open; ARIA attributes on the ⋯ button and menu.
- **Out of scope:** menu contents and actions, card visuals, keyboard arrow-key navigation inside the menu.

## Acceptance criteria

- The open post menu is fully visible and clickable above the next card on `/republic`, `/republic/saved` and in the post detail modal.
- Partner and pinned posts behave the same.
- The ⋯ button exposes `aria-haspopup="menu"` and `aria-expanded`.

## Testing requirements

`pnpm type-check`, ESLint on the changed files, the Republic component tests, and a visual check in the browser. `pnpm build` and `pnpm validate` are skipped: this is a localized styling and ARIA change.

## Implementation notes

- `PostCard.tsx`: the `<article>` gets `has-[[aria-expanded=true]]:z-20`, plus a comment explaining why. It applies to partner and regular cards, in the feed and in the modal. `PostShareMenu` already sets `aria-expanded`, so an open Share menu lifts the card too.
- `PostOptionsMenu.tsx`: the ⋯ button has `aria-haspopup="menu"` and `aria-expanded={open}`; the dropdown has `role="menu"` and its buttons `role="menuitem"`.
- Same pattern as `src/features/dashboard/components/InventoryServicesSection.tsx:92`.
- `__tests__/PostOptionsMenu.test.tsx`: `aria-expanded` toggles on click and on an outside mousedown; the lift class is present on regular, pinned, partner and modal cards. jsdom can't check how layers actually paint, so the visual check covers that.

## QA outcomes

- `pnpm type-check`: passed (2026-11-17)
- `eslint` on the three changed files: passed (2026-11-17)
- `vitest run src/features/republic`: passed, 40/40 (2026-11-17). The act() warnings come from CommentSection's async load and also appear in the existing tests.
- `/code-reviewer`: passed, no blockers (2026-11-17)
- `pnpm build`, `pnpm validate`: skipped (localized styling and ARIA change)
- Visual check in the browser: pending

## Known limitations

None known.

## Permanent documentation updated

None needed.
