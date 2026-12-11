---
title: Night out redesign M5B — Republic interactions
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M5B — Republic interactions

## Status and resume point

- **State:** done (verified; PR open, not merged).
- **Done so far:**
  - Issue [mobile#640](https://github.com/FORHU/fox-passport-republic-mobile/issues/640) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 8fa3e6a (Justieean, 2026-12-11).
  - Built: hold-to-react overlay (`HoldToReact`: scrimFocus, lit Like, shared ReactionPicker, slide / haptics / cancel / tap mode); Who reacted sheet with All and per-reaction tabs; post menu with Save / Copy link / Share quick buttons; Republic search header, compact result rows, count line and related tags.
  - Checks: gen-l10n, format, feature isolation, `flutter test` pass (2,388); analyze pass after 5455fcb (two redundant-argument lints in new tests). No device or Chrome visual check.
  - Commits c689a12 and 5455fcb pushed; [PR #645](https://github.com/FORHU/fox-passport-republic-mobile/pull/645) to `staging` with `Closes #640`. CI: pass.
- **Next steps:**
  1. Wait for review and merge into `staging` (manual, never by the agent); then close #640 and remove the worktree (keep the branch).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m5b-republic-interactions`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m5b-republic-interactions`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#640` (https://github.com/FORHU/fox-passport-republic-mobile/issues/640), board status `Dev - Done`.
- **Blockers and open questions:** Who reacted has no per-person rows (the API returns counts only); Follow tag hidden (no API); no role chip on search rows (author role not in the post payload).
- **Last verified:** 2026-12-11

## Objective

Republic interactions as HANDOFF Phase 5 (`FlowRepublicReact`, `FlowRepublicWho`, `FlowRepublicMenu`, `FlowRepublicSearch`).

## Affected repositories

- `fox-passport-republic-mobile`: `features/republic` (reaction picker, post card, post menu, post actions, Republic page), l10n (`republic*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Composer (M5c, merged).

## Acceptance criteria

See [mobile#640](https://github.com/FORHU/fox-passport-republic-mobile/issues/640).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
