---
title: Night out redesign M5A — Republic feed
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M5A — Republic feed

## Status and resume point

- **State:** done (PR #633 merged into `staging` 2026-12-11).
- **Done so far:**
  - Issue [mobile#629](https://github.com/FORHU/fox-passport-republic-mobile/issues/629) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 4c915a7 (Justieean, 2026-12-11).
  - Built: Reels removed from Republic, header with search and +, always-visible chip row, post card and embeds on Night out tokens.
  - Checks: gen-l10n, `dart format --set-exit-if-changed`, `flutter analyze`, feature isolation, `flutter test` pass (2,371). No device or Chrome visual check.
  - Commit 1ed85bd pushed; [PR #633](https://github.com/FORHU/fox-passport-republic-mobile/pull/633) to `staging` with `Closes #629`. CI: pass.
- **Next steps:**
  1. None. PR #633 merged into `staging`; #629 closed; worktree removed (branch kept).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m5a-republic-feed`, merged; worktree removed.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#629` (https://github.com/FORHU/fox-passport-republic-mobile/issues/629), closed (merged to staging).
- **Blockers and open questions:** no role chip or Verified booking chip (no author role or booking data on posts); hold-to-react, Who reacted, post menu and search are M5b; composer is M5c.
- **Last verified:** 2026-12-11

## Objective

Remove reels from the Republic tab and restyle the header, chip row, post card and embeds as HANDOFF Phase 5.

## Affected repositories

- `fox-passport-republic-mobile`: `features/republic` (page, post card, embeds), l10n (`republicFeed*`).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Requirements

- **In scope:** see the objective.
- **Out of scope:** Hold-to-react, who reacted, post menu and search (M5b); composer (M5c).

## Acceptance criteria

See [mobile#629](https://github.com/FORHU/fox-passport-republic-mobile/issues/629).

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
- Widget tests for the new layout and its loading, empty and error states.
