---
title: Playwright end-to-end test suite (app#472)
status: active     # active until State is done, then archived
updated: 2026-12-07
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Playwright end-to-end test suite (app#472)

## Status and resume point

- **State:** in progress (PR [app#487](https://github.com/FORHU/fox-passport-republic-app/pull/487) open to `staging`, CI passed; signed-in projects not yet run)
- **Done so far:**
  - Suite written: config, setup, helpers, specs 01–06, scripts, ignores (rmValdez, 2026-12-03).
  - Review and fixes: session-loss check, `E2E_PASSWORD` required (no default), real checks instead of `if visible` passes, venue link selector, api#463 test reads the Platform roles buttons, `/categories` test matches the page, Vitest keeps default excludes (rmValdez, 2026-12-07).
  - Verified: type check and ESLint clean on `e2e/`; 38 tests listed; `public` project 10 passed on dev (rmValdez, 2026-12-07).
  - Committed (`6a44df23`), merged `origin/staging` (`96cf382b`), pushed; [PR app#487](https://github.com/FORHU/fox-passport-republic-app/pull/487) to `staging`, `Closes #472`; CI `Lint, Build & Test` passed (rmValdez, 2026-12-07).
- **Next steps:**
  1. Run the signed-in projects with `E2E_PASSWORD` set (`pnpm test:e2e`), fix what fails, push to the PR branch.
  2. Owner review of app#487; not merged by the agent.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (mid-task checkpoint 2026-12-07, pushed; no library PR until the task is done); `fox-passport-republic-app`: `test/e2e-feature-suite` (pushed, clean; PR app#487 open, awaiting review).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#472` (https://github.com/FORHU/fox-passport-republic-app/issues/472), board status `In progress`
- **Blockers and open questions:** `E2E_PASSWORD` needed to run the signed-in projects. Should `/categories` show the category grid? It can't today (always `type="all"`).
- **Last verified:** 2026-12-07

## Objective

Catch broken pages, errors and open route guards on the website before users do, with a Playwright suite run against the dev site. Test code only.

## Affected repositories

- `fox-passport-republic-app`: the suite, its config and scripts.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-07-e2e-feature-suite/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-07-e2e-feature-suite/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-07-e2e-feature-suite/diagrams.md)

## Requirements

- **In scope:** public discovery, auth UI and guards, citizen, multi-role Foxer, admin console, phone viewport; read-only against dev.
- **Out of scope:** app code changes, CI job, mobile app tests (`fox-passport-republic-mobile` `test/e2e-integration-suite` is separate work).

## Acceptance criteria

See app#472 and [deliverables.md §3](../../deliverables/rmValdez/2026-12-07-e2e-feature-suite/deliverables.md).

## Testing requirements

`pnpm test:e2e` (all projects), type check, ESLint on `e2e/`, `pnpm test` unaffected.

## Dependencies and open questions

- Dev test accounts and their password (`E2E_PASSWORD`).
- `/categories` grid unreachable (see Known limitations).

## Implementation notes

- Run Vitest from the uppercase `C:\` path; from `c:\` about 720 tests fail on broken mocks.
- `permissions.test.ts` compares with the sibling API clone; it fails while that clone is on an old branch.

## QA outcomes

- 2026-12-07: `tsc --noEmit` clean for `e2e/`; ESLint passed; `playwright test --list` 38 tests; `--project=public` 10 passed on dev; Vitest 1461 passed, 1 failed (`permissions.test.ts`, API clone on `fix/organizer-migration`, unrelated).
- Signed-in projects: blocked (`E2E_PASSWORD` not set).

## Known limitations

- `/categories` always falls back to `type="all"` (`CategoriesClient.tsx`), so the category card grid never renders; the test checks the "All" listing instead.
- Data-dependent steps skip when dev lacks the data.

## Permanent documentation updated

- Project [architecture.md](../../../../architecture.md) deliverables index.
