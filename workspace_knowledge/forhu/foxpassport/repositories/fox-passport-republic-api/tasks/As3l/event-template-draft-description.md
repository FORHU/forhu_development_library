---
title: Event draft without a description isn't saved
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Event draft without a description isn't saved

## Status and resume point

- **State:** done (merged into `staging`: `api#354` (2026-11-16); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Confirmed the e2e WEB-HOST-EVENT-STUDIO-008 failure is a real API bug: Joi allows a missing description, the `description` column requires one, and the raw Prisma error reached the toast. (As3l, 2026-11-14)
  - Opened api#353, board `In progress`, Size XS (the board's Priority field has no options). (As3l, 2026-11-14)
  - Fix in a worktree `active_workspace/fox-passport-republic-api-353` (keeps the uncommitted republic-media seeder work in the main clone untouched): service stores `""`; create/update send Prisma errors through `sendServerError`; new `tests/event-template.create.http.spec.ts`. Review found a spaces-only description still got a 400 (Joi trims to ""), so create/update also `.allow("")`. (As3l, 2026-11-14)
  - Committed only the 3 task files (a99d24f), pushed, opened PR #354 to `staging` (https://github.com/FORHU/fox-passport-republic-api/pull/354), `Closes #353`. (As3l, 2026-11-14)
  - PR #354 merged into `staging` (2026-11-16 05:28 UTC); #353 closed and moved to `Dev - Done`. (As3l, 2026-11-16)
- **Next steps:**
  1. After `staging` deploys to dev: rerun e2e `tests/host/event-studio/save-draft-without-description.spec.ts`, then mark done.
  2. Optional cleanup: remove the worktree `active_workspace/fox-passport-republic-api-353` (`git -C active_workspace/fox-passport-republic-api worktree remove ../fox-passport-republic-api-353`); keep the branch.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-api`: `fix/event-template-draft-description` from `origin/staging` (d67f021), in worktree `active_workspace/fox-passport-republic-api-353`; clean, pushed, PR #354 merged.
- **PR mode:** `auto` (default)
- **Issues:** `fox-passport-republic-api#353` (https://github.com/FORHU/fox-passport-republic-api/issues/353), board status `Dev - Done`, closed (merged to staging)
- **Blockers and open questions:** the e2e rerun waits for `staging` to reach dev.
- **Last verified:** 2026-12-10

## Objective

The Event Studio can save a draft that has a title and category but no description, and API errors never show Prisma's internal message.

## Affected repositories

- `fox-passport-republic-api`: create-template default and error mapping.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-14-event-template-draft-description/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-14-event-template-draft-description/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-14-event-template-draft-description/diagrams.md)

## Acceptance criteria

See api#353.

## Implementation notes

- Run vitest from an uppercase `C:\` working directory. From a lowercase `c:\` cwd, Vite's module IDs don't match and `vi.mock` silently fails to apply, so mocked specs such as `event-template.history.spec.ts` fail for no code reason.

## QA outcomes

- `validate`, `validate:rbac`, `lint`, `build`: passed (2026-11-14).
- `pnpm test`: passed, 165 files / 2089 tests (2026-11-14).
- PR #354 CI: `Lint, Build & Test` pass, Vercel preview pass (2026-11-14).
- e2e WEB-HOST-EVENT-STUDIO-008: pending deploy.

## Known limitations

- Existing drafts are unaffected; none could have been saved without a description.
