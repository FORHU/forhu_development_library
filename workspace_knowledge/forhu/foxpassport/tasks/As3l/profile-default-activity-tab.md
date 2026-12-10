---
title: Passport profile opens on Republic Activity (app#306)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Passport profile opens on Republic Activity (app#306)

## Status and resume point

- **State:** done (merged into `staging`: `app#335` (2026-11-17), `app#334` (2026-11-17); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated the issue and planned the change. Created `fix/profile-default-activity-tab` stacked on `fix/user-menu-icons` (the user's choice) and moved #306 to In progress. Decided that with no posts the profile shows the empty state, with no fallback. (As3l, 2026-11-17)
- **Done so far (cont.):** Implemented the change: the default tab is `"activity"`, the Activity button is first, and the `ProfileTab` union and panel comments are reordered. Added `__tests__/PublicCitizenProfileView.test.tsx` (4 tests), and confirmed the two default-tab tests fail with the old `"stamps"` default. type-check, ESLint, Prettier, `pnpm validate` and `pnpm test` (133 files / 922 tests) pass. `/code-reviewer` passed with no blockers. Not committed yet. (As3l, 2026-11-17)
- **Done so far (cont.):** At the user's request, committed `8d42f16d`, pushed, and opened stacked PR app#335 (https://github.com/FORHU/fox-passport-republic-app/pull/335) with base `fix/user-menu-icons`. Because the base isn't the default branch, `Closes #306` didn't link it, so I linked the PR to #306's Development panel with GraphQL `addCloseIssueReferences` and verified the link. (As3l, 2026-11-17)
- **Next steps:** 1. Visual check of `/user/<id>`, on a profile with posts and one without. 2. After #334 merges, retarget #335 to `staging` and run `gh pr checks 335`. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/profile-default-activity-tab` (PR app#335), **stacked on `fix/user-menu-icons`** (app#334, then #333, #332, #331, #330).
- **PR mode:** `auto` (visibility: `ready`, from the project README). The PR base is `fix/user-menu-icons`. Retarget it to `staging` once #334 merges.
- **Issue:** `fox-passport-republic-app#306` (https://github.com/FORHU/fox-passport-republic-app/issues/306), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

A public passport profile (`/user/[id]`) opens on Republic Activity, and that tab is the leftmost.

## Affected repositories

- `fox-passport-republic-app`: `src/features/user/components/PublicCitizenProfileView.tsx`, new `src/features/user/components/__tests__/PublicCitizenProfileView.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-17-profile-default-activity-tab/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-17-profile-default-activity-tab/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-17-profile-default-activity-tab/diagrams.md)

## Requirements

- **Decision:** with no posts, the profile shows the Activity empty state. The default does not fall back to the first tab that has content. Decided by As3l, 2026-11-17.
- **In scope:** the default tab, the tab order, a regression test.
- **Out of scope:** #307 (media in the Activity tab); the empty-state copy on your own profile.

## Acceptance criteria

- [x] Republic Activity is the selected tab when a profile opens. Covered by a test; the visual check is pending.
- [x] Republic Activity is first, followed by Venue Stamps, Milestone Badges, and Offerings.
- [x] With no posts, the Activity tab shows its empty state.

## Testing requirements

`pnpm type-check`, ESLint on the changed files, `pnpm validate`, `pnpm test`, and a visual check in the browser. `pnpm build` is skipped because this is a localized component change.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.

## QA outcomes

- `pnpm type-check`: passed (2026-11-17)
- `eslint` on the 2 changed files: passed (2026-11-17)
- Prettier `--check` on the 2 changed files: passed (2026-11-17)
- `pnpm validate`: passed (2026-11-17)
- `pnpm test`: passed, 133 files / 922 tests (2026-11-17). The new test fails 2 of 4 with the old default.
- `pnpm build`: skipped (localized component change)
- Visual check in the browser: pending
- `/code-reviewer`: passed, no blockers (2026-11-17)
- CI: N/A until the PR is retargeted to `staging`

## Known limitations

- The tab buttons have no `role="tab"` or `aria-selected`. This was already the case; the selected state shows only through colour and the underline. The test checks the `text-lime-400` class for that reason.
- The Activity tab label counts the posts returned (`posts.length`), while the stats bar shows `_count.posts`. This was already the case.

## Permanent documentation updated

None yet.
