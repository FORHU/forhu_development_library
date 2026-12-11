---
title: Night out redesign M2B — Home search, area, notifications and wallet
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M2B — Home search, area, notifications and wallet

## Status and resume point

- **State:** done (PR #631 merged into `staging` 2026-12-11).
- **Done so far:**
  - Issue [mobile#627](https://github.com/FORHU/fox-passport-republic-mobile/issues/627) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 4c915a7 (Justieean, 2026-12-11).
  - Built: Search restyle with Recent and Recommended (static, `TODO(api)`), area sheet and set-on-map pin screen, Notifications filter chips, Wallet restyle.
  - Checks: gen-l10n, `dart format --set-exit-if-changed`, `flutter analyze`, feature isolation, `flutter test` pass. No device or Chrome visual check.
  - Commit 3a84d78 pushed; [PR #631](https://github.com/FORHU/fox-passport-republic-mobile/pull/631) to `staging` with `Closes #627`. CI: pass.
- **Next steps:**
  1. None. PR #631 merged into `staging`; #627 closed; worktree removed (branch kept).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m2b-home-sheets`, merged; worktree removed.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#627` (https://github.com/FORHU/fox-passport-republic-mobile/issues/627), closed (merged to staging).
- **Blockers and open questions:** no search-suggestions endpoint (static Recommended list); Save-as chips not built.
- **Last verified:** 2026-12-11

## Objective

Restyle Search (with a static Recommended list), the area sheet and set-on-map screen, Notifications and Wallet as HANDOFF Phase 2.

## Affected repositories

- `fox-passport-republic-mobile`: `features/search`, `shared/location/area_sheet.dart`, `features/notifications`, `features/rewards` wallet page, l10n (`homeSheet*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Live search recommendations (no endpoint).

## Acceptance criteria

See [mobile#627](https://github.com/FORHU/fox-passport-republic-mobile/issues/627).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.
