---
title: Permission list parity with the API, checked in CI
status: done
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Permission list parity with the API, checked in CI

## Status and resume point

- **State:** done (PR app#478 merged into `staging` by the owner, 2026-12-04 07:25 UTC; app#475 closed, board Merged at staging)
- **Done so far:** CI sweep of api, app and mobile on `origin/staging`: api and mobile green; app's only real failure was `permissions.test.ts` (missing `rewards:manage`, from API #370); other failures were load timeouts that pass alone. Issue app#475 created, board 29 In progress, Size S. Branch cut; permission added, test override and fail-if-missing added, CI step added. Local CI mirror all pass; `/code-reviewer` pass, no blockers. PR [app#478](https://github.com/FORHU/fox-passport-republic-app/pull/478) opened (commit `596ed501`); GitHub CI pass with the parity test running (1499 passed, 0 skipped). app#475 moved to Dev - Done (Luwijiiiiiiii, 2026-12-04).
- **Next steps:** 1. When `staging` is merged into `main`, move app#475 to **To QA**.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` ([library PR #191](https://github.com/FORHU/forhu_development_library/pull/191) to `staging`, left for the owner); `fox-passport-republic-app`: `fix/475-permission-parity` (commit `596ed501`, from `origin/staging` `40f09cb7`), PR [app#478](https://github.com/FORHU/fox-passport-republic-app/pull/478). Built in a temporary worktree (since removed) because the main clone is on `fix/600-notification-tap-redirect` with the developer's uncommitted work
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** [app#475](https://github.com/FORHU/fox-passport-republic-app/issues/475), closed (merged to staging), board status Merged at staging
- **Blockers and open questions:** none
- **Last verified:** 2026-12-04

## Objective

Bring the app's permission list back in line with the API (`rewards:manage`) and make app CI actually run the parity test, so the next drift is caught on GitHub instead of on developers' machines.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/constants/permissions.ts`, `src/__tests__/data/permissions.test.ts`, `.github/workflows/ci.yml`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-12-04-permission-parity/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-12-04-permission-parity/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-12-04-permission-parity/diagrams.md)

## Requirements

- **In scope:** the missing permission, the test override and required mode, the CI checkout step.
- **Out of scope:** an admin UI for reward settings (later RR-8 slices); API PR-template changes.

## Acceptance criteria

See app#475: permission in the same position as the API; CI runs the parity test on every push and PR with the branch-matched API; a missing API file fails in CI; local behaviour unchanged; lint, validate, build and test pass locally and in CI.

## QA outcomes

Local (worktree at `origin/staging` `40f09cb7` + change, 2026-12-04):

- Lint: pass (0 errors, existing warnings). Validate: pass. Type-check: pass.
- Build: pass with CI's env values (first attempt failed only because the fresh worktree had no `.env`).
- Test, CI mode (API `staging` sparse-checked out like the workflow): 205/205 files, 1499/1499 tests.
- Parity test modes: CI mode pass; required + missing path fails with `API permissions not found at …`; no env and no sibling skips.

GitHub: PR app#478 `Lint, Build & Test` pass (5m27s), 1499 passed, 0 skipped.

Earlier sweep on `origin/staging` (before the fix): api all steps pass (5 test files timed out under parallel load, 70/70 pass alone); mobile pass (`dart format .` crashed on a local Android `build/` folder; `lib` and `test` are 0 changed); app failed only the parity test (3 timeouts pass alone).

## Known limitations

- An API change that adds a permission without the app turns app CI red on unrelated app PRs until the app list is updated (accepted trade-off).
