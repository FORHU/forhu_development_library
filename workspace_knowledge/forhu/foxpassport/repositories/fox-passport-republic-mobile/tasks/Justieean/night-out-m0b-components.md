---
title: Night out redesign M0b — shared components
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M0b — shared components

## Status and resume point

- **State:** done (PR #604 merged into `staging` 2026-12-10; worktree removed, branch kept)
- **Done so far:**
  - Issue [mobile#600](https://github.com/FORHU/fox-passport-republic-mobile/issues/600) created under epic #597; board status `In progress` (Justieean, 2026-12-10).
  - Worktree created, **stacked on M0a** (`feat/night-out-m0a-tokens`, PR #599 not yet merged), as Paul chose (Justieean, 2026-12-10).
  - Built the 16 §0.7 widgets in `lib/shared/widgets/fox/` with 20 widget tests and `test/support/pump_fox.dart` (Justieean, 2026-12-10).
  - Merged `origin/staging` (with #599 and #595) after #599 merged; checks rerun: format, gen-l10n, analyze, feature isolation pass; 2,390 tests pass (Justieean, 2026-12-10).
  - Committed and opened [mobile#604](https://github.com/FORHU/fox-passport-republic-mobile/pull/604) to `staging` with `Closes #600` (Justieean, 2026-12-10).
- **Next steps:**
  1. Address review on #604. It is merged by a reviewer, never by the agent.
  2. After it merges, remove the worktree (keep the branch); screen milestones adopt the components.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m0b-components`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m0b-components`; pushed, staging merged in, clean.
- **PR mode:** `auto` (visibility: ready), inherited from the project README. PR: https://github.com/FORHU/fox-passport-republic-mobile/pull/604
- **Issues:** `fox-passport-republic-mobile#600` (https://github.com/FORHU/fox-passport-republic-mobile/issues/600), board status `Dev - Done`; closed (merged to staging via PR #604).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Build the HANDOFF §0.7 shared widgets that every later Night out screen reuses.

## Affected repositories

- `fox-passport-republic-mobile`: new widgets in `lib/shared/widgets/fox/`, tests in `test/shared/widgets/fox/` and `test/support/pump_fox.dart`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** the 16 §0.7 widgets, each with a widget test.
- **Out of scope:** moving feature screens onto them; the Republic reaction picker migration (M5b).

## Acceptance criteria

See [mobile#600](https://github.com/FORHU/fox-passport-republic-mobile/issues/600).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- One widget test per component.

## Dependencies and open questions

- M0a (#598, PR #599) for `FoxColors`, `context.fox` and the shadow and radius tokens.

## Implementation notes

- Files: `fox_buttons.dart` (`FoxIconButton`, `FoxButton`), `fox_chips.dart` (`FoxChip`, `RoleChip`, `StatusChip`), `fox_avatar.dart` (`FoxAvatar`, `VerifiedTick`), `fox_sheet.dart` (`FoxSheet`, `showFoxSheet`, `FoxPopoverMenu`, `FoxMenuItem`), `fox_tabs.dart` (`EyebrowLabel`, `UnderlineTabBar`, `SegmentedControl`), `reaction_picker.dart` (`ReactionPicker`, `FoxReaction`), `fox_tiles.dart` (`VideoTile`, `StampTile`, `InkCard`); barrel `fox.dart`.
- `showFoxSheet` opens on the root navigator, so it sits above the floating bar.
- The `StampTile` dashed outline is a small painter; no new dependency.
- `ReactionPicker` takes the emoji set and labels from the caller, so the labels can be localised.

## QA outcomes

Run on 2026-12-10 in the worktree (uncommitted):

- `dart format --set-exit-if-changed .`: pass.
- `flutter analyze`: pass (no issues).
- `bash tools/check_feature_isolation.sh`: pass.
- `flutter test`: pass (2,388 tests).
- Web spot check: not done (signed-in screens need a dev account).


## Known limitations

- No feature screen uses the widgets yet; each screen milestone adopts them.
- The `StampTile` is a rounded stamp, not the fox-shaped outline from the board; the fox shape needs the exported SVG.

## Permanent documentation updated
