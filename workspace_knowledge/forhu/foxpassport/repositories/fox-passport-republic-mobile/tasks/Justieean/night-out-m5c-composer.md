---
title: Night out redesign M5C — Republic composer
status: done
updated: 2026-12-11
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out redesign M5C — Republic composer

## Status and resume point

- **State:** done (PR #637 merged into `staging` 2026-12-11).
- **Done so far:**
  - Issue [mobile#635](https://github.com/FORHU/fox-passport-republic-mobile/issues/635) created under epic #597 (Justieean, 2026-12-11).
  - Worktree created from `origin/staging` 4c915a7 (Justieean, 2026-12-11).
  - Built: composer restyle: Post button with Posting N% / Posted, Draft restored banner, SegmentedControl Story/Poll/Spotlight, visibility chip, outline-free words field, numbered poll options with the 2-option hint, pinned tray (video row, Photos N of 10, Video, note).
  - Checks: gen-l10n, `dart format --set-exit-if-changed`, `flutter analyze`, feature isolation, `flutter test` pass (2,388). No device or Chrome visual check.
  - Commit a826581 pushed; [PR #637](https://github.com/FORHU/fox-passport-republic-mobile/pull/637) to `staging` with `Closes #635`. CI: pass.
  - Merged into the local preview worktree `fox-passport-republic-mobile.worktrees/preview` (branch `local/night-out-preview`, not pushed).
- **Next steps:**
  1. None. PR #637 merged into `staging`; #635 closed; worktree removed (branch kept).
- **Working branches:**
  - library: `docs/Justieean-foxpassport-workspace`;
  - `fox-passport-republic-mobile`: `feat/night-out-m5c-composer`, merged; worktree removed.
- **PR mode:** `auto` (visibility: ready), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#635` (https://github.com/FORHU/fox-passport-republic-mobile/issues/635), closed (merged to staging).
- **Blockers and open questions:** venue-colour star on Spotlight not drawn (SegmentedControl is text-only); photo thumbnails still in the form.
- **Last verified:** 2026-12-11

## Objective

Restyle the Republic composer (Story · Poll · Spotlight, visibility chip, poll builder, upload tray, draft banner) as HANDOFF Phase 5 `FlowRepublicCompose`.

## Affected repositories

- `fox-passport-republic-mobile`: `features/republic` compose page and its widgets, l10n (`republicCompose*`).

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
