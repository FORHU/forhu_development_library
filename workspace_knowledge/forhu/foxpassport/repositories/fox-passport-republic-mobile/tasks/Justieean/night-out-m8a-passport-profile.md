---
title: Night out redesign M8A — Passport profile
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M8A — Passport profile

## Status and resume point

- **State:** done (PR #634 merged into `staging` 2026-12-11).
- **Done so far:**
  - Issue [mobile#630](https://github.com/FORHU/fox-passport-republic-mobile/issues/630) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 4c915a7 (Justieean, 2026-12-11).
  - Built: PassportHeader replaces the hero; UnderlineTabBar tabs (yours Stamps/Posts/Badges, others Posts/Stamps/Badges); Passport top bar with @handle and ☰ menu; Saved locked tab; Matches and Earn out of the route.
  - Checks: gen-l10n, `dart format --set-exit-if-changed`, `flutter analyze`, feature isolation, `flutter test` pass (2,388). No device or Chrome visual check.
  - Commit 9776cea pushed; [PR #634](https://github.com/FORHU/fox-passport-republic-mobile/pull/634) to `staging` with `Closes #630`. CI: pass.
- **Next steps:**
  1. None. PR #634 merged into `staging`; #630 closed; worktree removed (branch kept).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m8a-passport-profile`, merged; worktree removed.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#630` (https://github.com/FORHU/fox-passport-republic-mobile/issues/630), closed (merged to staging).
- **Blockers and open questions:** ☰ menu is interim until M8b; Stamps/Badges not 3-column grids and Posts not a 9:16 grid yet; role variants are M9a.
- **Last verified:** 2026-12-11

## Objective

Introduce the TikTok-style PassportProfile on the Passport route and for someone else's Passport as HANDOFF Phase 8.

## Affected repositories

- `fox-passport-republic-mobile`: `features/profile`, `features/passport`, `routes/app_routes.dart` Passport branch, l10n (`passportProfile*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Menu sheet, Rewards and Saved restyle (M8b); role variants (M9a).

## Acceptance criteria

See [mobile#630](https://github.com/FORHU/fox-passport-republic-mobile/issues/630).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.
