---
title: Night out redesign M4 — Join an event
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M4 — Join an event

## Status and resume point

- **State:** done (PR merged into `staging`, issue closed)
- **Done so far:**
  - Issue [mobile#607](https://github.com/FORHU/fox-passport-republic-mobile/issues/607) created under epic #597 (Justieean, 2026-12-10).
  - Worktree created from `origin/staging` 3e080b1, after M0a, M0b and M1 merged (Justieean, 2026-12-10).
  - Built: event detail restyle (fact grid, sticky I'm in bar), review CTA "Get ticket", confirmed view with Back to home (Justieean, 2026-12-10).
  - Checks passed locally: gen-l10n, format, analyze, feature isolation, full `flutter test`. Visual check with a dev account not done.
  - Commit `5eeaee9` pushed; [PR mobile#613](https://github.com/FORHU/fox-passport-republic-mobile/pull/613) to `staging` (`Closes #607`); CI pass.
- **Next steps:** none. PR mobile#613 merged into `staging`; #607 closed; worktree removed, branch kept (Justieean, 2026-12-10).
- **Notes for review:** No API for Wear, friends going, More like this, replay video or receipt QR; listed in the PR.
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m4-join`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m4-join`.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#607` (https://github.com/FORHU/fox-passport-republic-mobile/issues/607), board status `Dev - Done`, closed (merged to staging).
- **Blockers and open questions:** see the PR body.
- **Last verified:** 2026-12-10

## Objective

Restyle event detail, the confirm step and the ticket screen as HANDOFF Phase 4.

## Affected repositories

- `fox-passport-republic-mobile`: `event_detail_page.dart`, the confirm step of `booking_flow_page.dart`, the ticket screen, l10n (`join*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** Detail layout and sticky bar, confirm sheet look, ticket screen.
- **Out of scope:** Stripe payment logic; data the API lacks is hidden, not faked.

## Acceptance criteria

See [mobile#607](https://github.com/FORHU/fox-passport-republic-mobile/issues/607).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.

## Dependencies and open questions

- M0a (#598), M0b (#600) and M1 (#601), all merged into `staging`.
