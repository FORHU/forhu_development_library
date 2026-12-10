---
title: Night out redesign M0a — tokens and light theme
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Night out redesign M0a — tokens and light theme

## Status and resume point

- **State:** done (PR #599 merged into `staging` 2026-12-10; worktree removed, branch kept)
- **Done so far:**
  - Epic [mobile#597](https://github.com/FORHU/fox-passport-republic-mobile/issues/597) and issue [mobile#598](https://github.com/FORHU/fox-passport-republic-mobile/issues/598) created on board 29 (Justieean, 2026-12-10).
  - M0a built in the worktree: `FoxColors` and `context.fox`, `AppTheme.light` with `ThemeMode.light`, `AppColors` re-pointed, typography, radii and shadows, media sweep, docs and tests. `FoxLogo` now paints in `fox.ink` by default (Justieean, 2026-12-10).
  - All CI checks pass locally (Justieean, 2026-12-10).
  - Code review passed with no blockers. Committed `04b4525`; [mobile#599](https://github.com/FORHU/fox-passport-republic-mobile/pull/599) opened to `staging` with `Closes #598`; CI `build_and_test` pass (Justieean, 2026-12-10).
- **Next steps:**
  1. Wait for review and merge of mobile#599 (manual; the agent never merges it).
  2. After merge: `git -C active_workspace/fox-passport-republic-mobile worktree remove ../fox-passport-republic-mobile.worktrees/m0a-tokens` (keep the branch).
  3. Start M0b (components) and M1 (bottom nav) in their own worktrees.
  4. Visual pass of the signed-in screens in light mode with a dev account.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace` (pull request: [library#200](https://github.com/FORHU/forhu_development_library/pull/200), merged into `staging` 2026-12-10);
  - `fox-passport-republic-mobile`: `feat/night-out-m0a-tokens`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m0a-tokens`, from `origin/staging` 444e9a4. Committed and pushed; worktree clean except the gitignored `.env.*`. PR: https://github.com/FORHU/fox-passport-republic-mobile/pull/599 (CI pass).
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#598` (https://github.com/FORHU/fox-passport-republic-mobile/issues/598), board status `Dev - Done`; closed (merged to staging via PR #599). Parent epic #597 is `To-Do`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Lay down the Night out design tokens (colour, type, shape, shadow) and switch the app to a light theme. Every later redesign milestone builds on them. Screens not yet redesigned must stay legible.

## Affected repositories

- `fox-passport-republic-mobile`: theme tokens, `AppTheme`, `lib/app.dart`, context extension, docs and theme tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** HANDOFF Phase 0, sections 0.1 to 0.6:
  - `FoxColors`;
  - `AppTheme.light`;
  - the re-pointed `AppColors`;
  - typography, `AppRadius` (`xs`, `tile`, `section`) and `AppEffects` shadows;
  - the sweep of text on media;
  - doc updates in `CLAUDE.md`, `docs/mobile-design.md` and `docs/CITIZEN_CORE_PORT_PLAN.md`;
  - committing `HANDOFF.md`.
- **Out of scope:** the §0.7 components (M0b), the bottom bar (M1), a dark-mode toggle, and removing `AppColors`.

## Acceptance criteria

See [mobile#598](https://github.com/FORHU/fox-passport-republic-mobile/issues/598).

## Testing requirements

- `dart format --set-exit-if-changed .`
- `flutter analyze`
- `bash tools/check_feature_isolation.sh`
- `flutter test`, including new `FoxColors` lerp and contrast tests and the updated `input_border_contrast_test`.
- A light-mode spot check on web (`--web-port=8000`) of Home, Republic, Tickets, Messages, Passport, a role space and the auth screens.

## Dependencies and open questions

- `test/theme/no_hardcoded_colors_test.dart` allows hex values only under `lib/theme/`.

## Implementation notes

## QA outcomes

Run on 2026-12-10 in the worktree:

- `flutter gen-l10n`: pass.
- `dart format --set-exit-if-changed .`: pass (0 changed).
- `flutter analyze`: pass (no issues).
- `bash tools/check_feature_isolation.sh`: pass.
- `flutter test`: pass (2,368 tests).
- Web spot check (Chrome, local dev server):
  - Welcome and login screens are legible in light mode. Found and fixed one issue: the white `FoxLogo` was invisible on the light auth shell.
  - Screens behind sign-in were **not** spot-checked. `.env.dev` has no `USE_MOCK`, so the app talks to the real dev API and needs a real account. Their colour tokens are covered by the re-pointed `AppColors` and the theme tests only.

## Known limitations

- The welcome reel illustrations keep their dark `ReelPalette` backdrops, which fade into the light canvas. This is accepted until the welcome screens are redesigned.
- The occasion showcase and globe gradients also fade into the light canvas.
- Screens behind sign-in still need a visual pass with a dev account (or `USE_MOCK=true`) before or during M0b.

## Permanent documentation updated
