---
title: Night out redesign M8B — Passport tools
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M8B — Passport tools

## Status and resume point

- **State:** done (verified; PR open, not merged).
- **Done so far:**
  - Issue [mobile#641](https://github.com/FORHU/fox-passport-republic-mobile/issues/641) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 8fa3e6a (Justieean, 2026-12-11).
  - Built: ☰ menu sheet (identity row, YOURS ONLY / GROW / ACCOUNT); Rewards screen (wallet InkCard, injected RewardsProgress from Gamification: next reward, 2 × 2 tiles, active challenges; then the Token catalog); Saved tab collection rows.
  - Checks after merging `origin/staging` (with M5c and M6c): gen-l10n, format, analyze, feature isolation, `flutter test` pass (2,385). No device or Chrome visual check.
  - Commits 676c758 and merge faf3eb6 pushed; [PR #643](https://github.com/FORHU/fox-passport-republic-mobile/pull/643) to `staging` with `Closes #641`. CI: pass.
- **Next steps:**
  1. Wait for review and merge into `staging` (manual, never by the agent); then close #641 and remove the worktree (keep the branch).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m8b-passport-tools`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m8b-passport-tools`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#641` (https://github.com/FORHU/fox-passport-republic-mobile/issues/641), board status `Dev - Done`.
- **Blockers and open questions:** No collections API, so New collection is not built; menu subtitles are fixed lines (no counts); Leaderboard tile has no personal rank.
- **Last verified:** 2026-12-11

## Objective

Restyle the Passport ☰ menu, add the Rewards screen and restyle Saved as HANDOFF Phase 8 (`FlowPassportMenu`, `FlowRewards`, `FlowSaved`).

## Affected repositories

- `fox-passport-republic-mobile`: `features/passport` (menu), `features/rewards` (Rewards page), `features/gamification` (new `rewards_progress.dart`), `shared/widgets/passport_link_rows.dart`, `routes/app_routes.dart`, l10n (`passportMenu*`, `rewards*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Switch space (M9b).

## Acceptance criteria

See [mobile#641](https://github.com/FORHU/fox-passport-republic-mobile/issues/641).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
