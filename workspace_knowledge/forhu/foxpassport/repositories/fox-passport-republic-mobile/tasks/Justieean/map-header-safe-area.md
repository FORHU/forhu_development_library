---
title: Map header fills the status-bar safe area
status: in progress
created: 2026-12-15
updated: 2026-12-15
created_by: Justieean
updated_by: []
owner: Justieean
---

# Map header fills the status-bar safe area

## Status and resume point

- **State:** in progress. Fix and test are done in the worktree and uncommitted; waiting for Paul to check it on the phone and to ask for a commit and PR.
- **Done so far:**
  - Root cause: in `HomeMapPage` the header colour was inside the `SafeArea`, so it started below the status-bar inset, and it was 94% opaque, so the map showed above and through the header.
  - Fix: the `ColoredBox` now wraps the `SafeArea` and is opaque (`fox.ground`). Count chip position is unchanged.
  - New widget test in `home_map_page_test.dart` (47px inset): the header band starts at y=0 and is opaque. It fails without the fix (expected 0, got 47).
  - Checks: `dart format` clean, `flutter analyze` no issues, `check_feature_isolation.sh` clean, full `flutter test` 2,474 passed.
- **Next steps:**
  1. Paul checks the map on the Pixel 7a (run `adb reverse tcp:6002 tcp:6002` first).
  2. On request, commit, push and open the PR to `staging` with `Closes #668`.
- **Working branches:** `fix/map-header-safe-area`, worktree `active_workspace/fox-passport-republic-mobile.worktrees/map-header`, from `origin/staging` (`a2806d9`), uncommitted: `lib/features/home/presentation/pages/home_map_page.dart` and the test file. Not pushed. Not merged into `local/night-out-preview` yet.
- **PR mode:** `auto`, but PRs are opened only on Paul's explicit request.
- **Issues:** [fox-passport-republic-mobile#668](https://github.com/FORHU/fox-passport-republic-mobile/issues/668), board 29 (FoxPassport), status `In progress`, size XS.
- **Blockers and open questions:** none. Not checked on a device yet; no deliverables package (a one-file fix, same as the earlier UI review tasks).
- **Last verified:** 2026-12-15

## Objective

On the Map screen the header must fill the status-bar safe area so the map no longer leaks through above it and the header stops looking like it floats.

## Affected repositories

- `fox-passport-republic-mobile`.
