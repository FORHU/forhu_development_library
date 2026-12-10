---
title: Night out redesign M2a — Home video grid
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M2a — Home video grid

## Status and resume point

- **State:** done (PR merged into `staging`, issue closed)
- **Done so far:**
  - Issue [mobile#606](https://github.com/FORHU/fox-passport-republic-mobile/issues/606) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: Home header, occasion chips, 2-column 9:16 video grid (`HomeVideoGrid` in republic, injected from routes), Map pill (stub to search until M2c); old Home rows removed per Paul ("Match the board exactly") (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `3c9d4e2` pushed; [PR mobile#612](https://github.com/FORHU/fox-passport-republic-mobile/pull/612) to `staging` (`Closes #606`); CI pass.
- **Next steps:** none. PR mobile#612 merged into `staging`; #606 closed; worktree removed, branch kept (Justieean, 2026-12-10).
- **Notes for review:** The daily login card is no longer on Home, so the daily claim has no entry point (card kept in `lib/shared`). Open question in the PR.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m2a-home-grid`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m2a-home-grid`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#606` (https://github.com/FORHU/fox-passport-republic-mobile/issues/606), board status `Dev - Done`, closed (merged to staging).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Rebuild the Home tab as HANDOFF Phase 2: a header, category chips and a 2-column 9:16 video grid fed by Republic video posts and reels, with a floating Map pill.

## Affected repositories

- `fox-passport-republic-mobile`: `home_page.dart` and its widgets, a new `homeVideosProvider` in `features/home/data`, l10n (`homeGrid*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Header, category chips, video grid with the fit rule, Map pill (placeholder route), loading, empty and error states.
- **Out of scope:** Search, area and pin sheets (M2b), the map (M2c), the new player (M3a), the ratio chip (not shipped).

## Acceptance criteria

See [mobile#606](https://github.com/FORHU/fox-passport-republic-mobile/issues/606).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M0a (#598), M0b (#600) and M1 (#601), all merged into `staging`.
