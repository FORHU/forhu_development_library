---
title: Playwright End-to-End Suite (app#472) Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-07
created_by: rmValdez
updated_by: []
---

# Playwright End-to-End Suite (app#472) Deliverables & Implementation Plan

---

## 1. Deliverables Breakdown

- `playwright.config.ts` with six projects; `test:e2e` and `test:e2e:headed` scripts.
- `e2e/auth.setup.ts`, `e2e/helpers/assertions.ts`, specs `01`–`06`.
- `.gitignore` entry for `e2e/.auth/`; Vitest exclude for `e2e/`.

---

## 2. Step-by-Step Implementation Process

- **Phase 1: Contracts.** No API or schema change. Environment variables only (see architecture §5).
- **Phase 2: Server.** None.
- **Phase 3: Test code.**
  - [x] Suite, config, scripts and ignores written (2026-12-03).
  - [x] Review fixes (2026-12-07): session-loss check, no committed password, real checks instead of `if visible` passes, venue link selector, api#463 test reads the real Platform roles buttons, `/categories` test matches the page, Vitest keeps default excludes.
- **Phase 4: Verification.**
  - [x] Type check, ESLint on `e2e/`, `playwright test --list` (38 tests).
  - [x] `public` project against dev: 10 passed.
  - [ ] `setup`, `citizen`, `multirole`, `admin`, `mobile-viewport` with `E2E_PASSWORD`.
  - [ ] `/code-reviewer` on the branch diff.
- **Phase 5: Delivery.**
  - [ ] Bring the branch up to date with `staging`, commit, push, PR to `staging` (`Closes #472`, PR mode `auto`).
  - [ ] Owner review; not merged by the agent.

---

## 3. Acceptance Criteria

From app#472:

- [ ] `pnpm test:e2e` and `pnpm test:e2e:headed` run the six projects.
- [x] `pnpm test` does not pick up `e2e/`.
- [x] `e2e/.auth/` is gitignored.
- [x] The password comes from `E2E_PASSWORD` (no default).
