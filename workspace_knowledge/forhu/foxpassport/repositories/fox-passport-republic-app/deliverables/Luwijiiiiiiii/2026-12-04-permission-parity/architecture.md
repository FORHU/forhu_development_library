---
title: Permission list parity with the API, checked in CI (architecture)
status: in review
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
---

# Architecture: permission list parity

## Scope

`fox-passport-republic-app` only: one constant, one test, one CI step. No routing, caching, data or auth behaviour changes.

| File | Before | After |
|---|---|---|
| `src/shared/constants/permissions.ts` | no `rewards:manage` | `rewards:manage` after `promotions:manage`, same position as the API |
| `src/__tests__/data/permissions.test.ts` | reads only `../fox-passport-republic-api`; skips when absent | `API_REPO_DIR` overrides the location; `REQUIRE_API_PARITY=1` makes a missing file fail instead of skip |
| `.github/workflows/ci.yml` | test never sees the API | after Build, sparse-checks out only `src/types/permissions.ts` from the API (`main` for `main`, `staging` otherwise) into `.ci/`, and runs Test with both variables |

## Why

API #370 (RR-8 slice A, 2026-11-16) added `rewards:manage`; the app list was not updated. The same gap happened with `payments:manage` (API `95fe508`, fixed in app `0dce7496`). The parity test existed since 2026-09-02 but only ran on machines with both clones side by side, never in CI.

## Design choices

- **Checkout inside the workspace:** `actions/checkout` cannot write outside `$GITHUB_WORKSPACE`, so the test takes `API_REPO_DIR` instead of assuming a sibling folder.
- **After Build:** keeps the extra `.ts` file out of Next's type check.
- **Fail loudly in CI:** without `REQUIRE_API_PARITY`, a broken checkout would silently skip the test again.
- **Both repos are public:** the default `GITHUB_TOKEN` can read the API; no secret needed.
- **Trade-off (accepted):** an API PR that adds a permission without the app turns app CI red on every app PR until the app list is updated.

## Collision analysis

- Branch cut from `origin/staging` `40f09cb7` (2026-12-04); no open app PR touches these three files.
- Built in a temporary worktree so the developer's clone (on `fix/600-notification-tap-redirect`, with uncommitted work) is untouched.
