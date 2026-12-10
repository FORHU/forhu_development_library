---
title: User menu Log out hidden behind the mobile bottom nav
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# User menu Log out hidden behind the mobile bottom nav

## Status and resume point

- **State:** done (merged into `staging`: `app#448` (2026-12-01); archived by rmValdez, 2026-12-10)
- **Done so far:** found the cause; capped the user menu's height below `lg` so it ends above the bottom nav (`UserMenuButton.tsx`); type-check, lint and the 5 user menu test files passed; checked the compiled Tailwind CSS (As3l, 2026-11-27). Committed `9548833a`, pushed, opened app#448 to `staging` (As3l, 2026-11-27).
- **Next steps:** 1. Manual browser check (see Acceptance criteria). 2. Lead review and merge of app#448 (manual). 3. Mark done once merged into `staging`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/user-menu-bottom-nav-overlap` (pushed), clean
- **Pull request:** [app#448](https://github.com/FORHU/fox-passport-republic-app/pull/448), Open (awaiting review), CI "Lint, Build & Test" passed
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Below `lg`, the user menu ran behind the floating bottom nav, so Log out could not be reached (reported at 727×573). The whole menu must be reachable at every width.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/components/layout/UserMenuButton.tsx`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-27-user-menu-bottom-nav-overlap/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-27-user-menu-bottom-nav-overlap/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-27-user-menu-bottom-nav-overlap/diagrams.md)

## Requirements

- **In scope:** the user menu dropdown's height on the landing/app header, the dashboard header and the admin header.
- **Out of scope:** the z-index order of the header and bottom nav, and the menu's content.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-11-27-user-menu-bottom-nav-overlap/deliverables.md#3-acceptance-criteria).

## Testing requirements

Localized styling change: `pnpm type-check`, ESLint on the file, and the tests that render the menu. `pnpm validate` and `pnpm build` are skipped (no imports, routing or config changed).

## QA outcomes

- `pnpm type-check`: **passed**.
- ESLint on `UserMenuButton.tsx`: **passed**, 0 problems.
- Vitest (`userMenuNavLinks`, `userMenuIcons`, `roleVisibility`, `accountSwitch`, `responsive/DashboardHeader`): **passed**, 37/37.
- Tailwind compile of the new class: **passed**, gives `max-height: calc(100dvh - 11rem - env(safe-area-inset-bottom))`.
- `pnpm validate`, `pnpm build`, full `pnpm test`: **skipped** (localized change).
- Manual browser check: **pending**.

## Permanent documentation updated

- Project `architecture.md` deliverables index.
