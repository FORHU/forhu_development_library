---
title: Night out redesign M1 — bottom navigation
status: done
updated: 2026-12-10
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M1 — bottom navigation

## Status and resume point

- **State:** done (PR #605 merged into `staging` 2026-12-10; worktree removed, branch kept)
- **Done so far:**
  - Issue [mobile#601](https://github.com/FORHU/fox-passport-republic-mobile/issues/601) created under epic #597; board status `In progress` (Justieean, 2026-12-10).
  - Worktree created, **stacked on M0a** (`feat/night-out-m0a-tokens`, PR #599 not yet merged), as Paul chose (Justieean, 2026-12-10).
  - Built `FoxBottomNav` and wired it into `MainLayout`; tab roots pad by `FoxBottomNav.overlap`; label-based tests moved to tooltips and semantics (Justieean, 2026-12-10).
  - Merged `origin/staging` (with #599 and #595) after #599 merged; checks rerun: format, gen-l10n, analyze, feature isolation pass; 2,373 tests pass (Justieean, 2026-12-10).
  - Code review found that a shell torn down under an open sheet left `ShellPopups` counting it, hiding the bar after re-login. Fixed: `MainLayout` resets the count on mount; new test; `main_layout_test` 14/14 and analyze clean (Justieean, 2026-12-10).
  - Committed and opened [mobile#605](https://github.com/FORHU/fox-passport-republic-mobile/pull/605) to `staging` with `Closes #601` (Justieean, 2026-12-10).
- **Next steps:**
  1. Address review on #605. It is merged by a reviewer, never by the agent.
  2. Spot-check the bar on a device or web with a dev account: last items clear the bar, sheets open above it.
  3. After it merges, remove the worktree (keep the branch).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m1-bottom-nav`, in worktree `active_workspace/fox-passport-republic-mobile.worktrees/m1-bottom-nav`; pushed, staging merged in, clean.
- **PR mode:** `auto` (visibility: ready), inherited from the project README. PR: https://github.com/FORHU/fox-passport-republic-mobile/pull/605
- **Issues:** `fox-passport-republic-mobile#601` (https://github.com/FORHU/fox-passport-republic-mobile/issues/601), board status `Dev - Done`; closed (merged to staging via PR #605).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Replace the citizen bottom bar with the HANDOFF Phase 1 floating, icon-only pill, with content scrolling under it.

## Affected repositories

- `fox-passport-republic-mobile`: `FoxBottomNav`, `MainLayout`, the five tab root pages (bottom padding) and the label-based navigation tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** `FoxBottomNav`, `extendBody`, `FoxBottomNav.overlap` padding on tab roots, the Passport person icon, badges, semantics.
- **Out of scope:** route changes, `SpaceLayout` and the role shells (they keep `AnimatedBottomNavigation`).

## Acceptance criteria

See [mobile#601](https://github.com/FORHU/fox-passport-republic-mobile/issues/601).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- A `MainLayout` widget test: five destinations by semantics, no visible labels, active colour, badges.

## Dependencies and open questions

- M0a (#598, PR #599) for `FoxColors`, `context.fox` and the shadow and radius tokens.

## Implementation notes

- `lib/shared/widgets/fox_bottom_nav.dart`: `FoxBottomNav` (takes `NavBarItem`s and an index, so `SpaceLayout` can switch later; avatar fields ignored), `FoxBottomNav.overlap = 120`.
- `MainLayout`: `extendBody: true`, `fox.ground` background, Passport icon `person_rounded`, Bookings icon `calendar_month_rounded`.
- With `extendBody`, sheets opened inside a tab (55 `showModalBottomSheet` call sites use the tab navigator) were drawn under the bar. `ShellPopups` plus one `ShellPopupObserver` per citizen branch (in `app_routes.dart`) fade the bar out and let taps through while a popup is open. The bar keeps its layout, so content does not jump.
- Bottom padding `FoxBottomNav.overlap` on Home, Notifications, Republic feed, Tickets, Messages and the Passport (`CitizenProfileView.bottomPadding`, default 32 elsewhere).
- Tests: `main_layout_test.dart` finds tabs by tooltip and semantics, checks no visible labels, the active colour and the popup fade; `spaces_navigation_test.dart` uses a tooltip finder.

## QA outcomes

Run on 2026-12-10 in the worktree (uncommitted):

- `dart format --set-exit-if-changed .`: pass.
- `flutter analyze`: pass (no issues).
- `bash tools/check_feature_isolation.sh`: pass.
- `flutter test`: pass (2,370 tests).
- Web spot check: not done (signed-in screens need a dev account).


## Known limitations

- The Republic reels view and other full-height views rely on `SafeArea`, which `extendBody` feeds the bar height; not checked by eye.
- Role-space bars (`SpaceLayout`) are unchanged, as planned.

## Permanent documentation updated
