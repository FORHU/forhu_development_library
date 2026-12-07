---
title: Permission list parity with the API, checked in CI (deliverables)
status: in review
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
---

# Deliverables: permission list parity

Issue: [app#475](https://github.com/FORHU/fox-passport-republic-app/issues/475). Branch: `fix/475-permission-parity`.

1. [x] Add `rewards:manage` to `src/shared/constants/permissions.ts` after `promotions:manage`.
2. [x] Parity test: `API_REPO_DIR` override and `REQUIRE_API_PARITY=1` fail-if-missing; local default unchanged.
3. [x] CI: sparse checkout of the API's `src/types/permissions.ts` after Build; Test runs with both variables.
4. [x] Local CI mirror: install, lint, validate, type-check, build, full test in CI mode.
5. [x] Check the three test modes: CI mode passes, required + missing path fails loudly, no env + no sibling skips.
6. [x] `/code-reviewer`, then commit, push, PR [app#478](https://github.com/FORHU/fox-passport-republic-app/pull/478) to `staging` (`Closes #475`), CI green, board to Dev - Done. Never merged by the developer.
