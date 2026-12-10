---
title: Night out redesign M3a — Video player
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M3a — Video player

## Status and resume point

- **State:** done (PR mobile#622 merged into `staging`; issue #618 closed; worktree removed, branch kept)
- **Done so far:**
  - Issue [mobile#618](https://github.com/FORHU/fox-passport-republic-mobile/issues/618) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: Home player in videos_page.dart (For You tab, glass rail with like/comment/save/share, social block with I'm in, wide video whole with Full screen) and the landscape full-screen player (auto-hiding controls, scrubber, speed, like/comment/save) (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `28e3ba1` pushed; [PR mobile#622](https://github.com/FORHU/fox-passport-republic-mobile/pull/622) to `staging` (`Closes #618`); CI passed (build_and_test).
- **Next steps:**
  1. Review and merge PR mobile#622 (human). Then close #618 by hand (a merge into `staging` does not auto-close it) and remove the worktree (keep the branch).
- **Notes for review:** Friends and Following tabs hidden (no feeds), captions toggle hidden, no save count.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m3a-player`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m3a-player`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#618` (https://github.com/FORHU/fox-passport-republic-mobile/issues/618), board status `Dev - Done`; closed (merged to staging).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Turn the Republic video viewer into the Home player as HANDOFF Phase 3: feed tabs, right rail, social block with I'm in, wide video and full-screen landscape.

## Affected repositories

- `fox-passport-republic-mobile`: `videos_page.dart`, `feed_video.dart`, `reel_player.dart`, l10n (`player*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Feed tabs, rail, social block, I'm in, wide video, landscape full screen with auto-hiding controls.
- **Out of scope:** Comments and share sheets (M3b); poster profile content (M9a).

## Acceptance criteria

See [mobile#618](https://github.com/FORHU/fox-passport-republic-mobile/issues/618).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M2a (#606), merged into `staging`.
