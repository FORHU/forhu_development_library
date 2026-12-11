---
title: Night out redesign M9A — Role profiles
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M9A — Role profiles

## Status and resume point

- **State:** done (verified; PR open, not merged).
- **Done so far:**
  - Issue [mobile#642](https://github.com/FORHU/fox-passport-republic-mobile/issues/642) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 8fa3e6a (Justieean, 2026-12-11).
  - Built: `shared/foxers/foxer_roles.dart` (one role mapping); visitor Foxer profile (poster profile) with centred header, role chips, Follow / Message, Match me strip, role-first tabs (Packages, Venues, Services, Gear) and Reviews (summary + injected venue reviews); Foxer Score as InkCard; Foxer Passport in fox tokens with its role chip.
  - Checks after merging `origin/staging`: gen-l10n, format, analyze, feature isolation, `flutter test` pass (2,385). No device or Chrome visual check.
  - Commits 9eb0675 and merge 4ff093e pushed; [PR #644](https://github.com/FORHU/fox-passport-republic-mobile/pull/644) to `staging` with `Closes #642`. CI: pass.
- **Next steps:**
  1. Wait for review and merge into `staging` (manual, never by the agent); then close #642 and remove the worktree (keep the branch).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m9a-role-profiles`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m9a-role-profiles`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#642` (https://github.com/FORHU/fox-passport-republic-mobile/issues/642), board status `Dev - Done`.
- **Blockers and open questions:** No mobile API for own listings (+ List, status chips, earnings), tier names, per-Foxer reviews, Coordinator assignments; Posts/Stamps not on Foxer profile. Listed in the PR.
- **Last verified:** 2026-12-11

## Objective

PassportProfile role variants (Venue, Provider, Event, Coordinator) with visitor and owner views as HANDOFF Phase 9.

## Affected repositories

- `fox-passport-republic-mobile`: `features/foxer` (profile page), `features/passport` (Foxer Passport), `shared/foxers`, `shared/widgets/foxer_score_card.dart`, `routes/app_routes.dart`, l10n (`foxer*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Switch space sheet (M9b).

## Acceptance criteria

See [mobile#642](https://github.com/FORHU/fox-passport-republic-mobile/issues/642).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
