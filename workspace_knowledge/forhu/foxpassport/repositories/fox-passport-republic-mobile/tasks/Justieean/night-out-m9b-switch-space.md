---
title: Night out redesign M9B — Switch space
status: in progress
updated: 2026-12-14
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M9B — Switch space

## Status and resume point

- **State:** in progress (PR open, CI passed, waiting for Paul to review and merge).
- **Done so far:**
  - Issue [mobile#652](https://github.com/FORHU/fox-passport-republic-mobile/issues/652) on board 29, `In progress`; worktree and branch from `origin/staging` 859adf7, upstream unset (Justieean, 2026-12-14).
  - Decision (Paul, 2026-12-14): choosing a space switches the whole shell. The switch itself already existed (`activeSpaceProvider` + `router.go(space.root)` + fade), so M9b is the redesign on top of it.
  - Built: Switch space sheet in `FoxSheet` (36 icon circles in role colours, current tick, "Pending" rows from `myRoleRequestsProvider`, Coordinator under "Not a space", "Apply for another role" → `/roles`); the space pill with a role-coloured dot; `SpaceLayout` now uses `FoxBottomNav` in `bottomNavigationBar` (no `extendBody`, so role pages need no overlap padding). New strings in `app_en.arb`.
  - Tests: new `test/features/spaces/space_switch_sheet_test.dart` (6); `test/routes/spaces_navigation_test.dart` now finds bar tabs by tooltip. format, gen-l10n, analyze, feature isolation, `flutter test` (2,426) pass. No device or Chrome visual check.
  - PR [#653](https://github.com/FORHU/fox-passport-republic-mobile/pull/653) to `staging`; `build_and_test` SUCCESS and mergeable (checked 2026-12-14). Merged into the local-only `local/night-out-preview` worktree.
- **Next steps:**
  1. Paul reviews and merges #653 (agents never merge).
  2. After the merge: confirm #652 closed, move board 29 to `Dev - Done`, set this task to `done`, remove the `m9b-switch-space` worktree (keep the branch).
  3. Optional visual check of the sheet and a role shell on a device.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m9b-switch-space`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m9b-switch-space`.
- **PR mode:** `auto`, inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#652`, board status `In progress`.
- **Blockers and open questions:** Coordinator keeps its own shell (HANDOFF lists it as "not a space"); no per-role counts in row subtitles (no API for them).
- **Last verified:** 2026-12-14

## Objective

The Switch space sheet (`FlowPassportSpaces`) from HANDOFF Phase 9, opened from the space pill on your own Passport. Choosing a space switches the whole app shell and bottom bar.

## Affected repositories

- `fox-passport-republic-mobile`: Passport space pill and sheet, space/shell routing, role-space shells and bars.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective and the issue's acceptance criteria.
- **Out of scope:** new backend endpoints; redesigning role-space screens beyond their bottom bar.

## Acceptance criteria

See [mobile#652](https://github.com/FORHU/fox-passport-republic-mobile/issues/652).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
