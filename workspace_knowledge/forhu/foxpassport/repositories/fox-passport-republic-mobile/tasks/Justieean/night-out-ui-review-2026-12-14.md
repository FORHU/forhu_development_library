---
title: Night out UI review fixes (AFK audit, Home, floating nav, fonts)
status: in progress
updated: 2026-12-14
created_by: Justieean
updated_by: []
owner: Justieean
---

# Night out UI review fixes

## Status and resume point

- **State:** in progress. Four PRs to `staging` are open with `build_and_test` passing (all checked 2026-12-14) and wait for Paul to review and merge.
- **Done so far:**
  - [#658](https://github.com/FORHU/fox-passport-republic-mobile/pull/658) `fix/afk-design-followups`: AFK design audit fixes and the player top bar (18 commits).
  - [#660](https://github.com/FORHU/fox-passport-republic-mobile/pull/660) `fix/home-interface-review`: `/better-interface` review of Home (toast live region, bell unread label, grid copy and load-more-failed state) and deletion of the old Home code and its 20 unused strings.
  - [#662](https://github.com/FORHU/fox-passport-republic-mobile/pull/662) `feat/floating-nav-spec`: floating bar icons, badge, press state per the UI-UX PDF spec.
  - [#665](https://github.com/FORHU/fox-passport-republic-mobile/pull/665) `feat/bundle-fonts`: bundled fonts (Space Grotesk, Plus Jakarta Sans, Space Mono, Archivo, plus Cormorant Garamond for the invitation script), runtime fetching off, type scale per the table. Weight 800 asks became 700.
  - All four are merged into the local-only `local/night-out-preview` worktree (analyze clean, 2,452 tests pass).
  - Pixel 7a check in airplane mode: welcome screen renders in the bundled fonts. Home map tiles: Mapbox returned 401 on the phone for the dev token, later reported fine by Paul.
- **Next steps:**
  1. Paul reviews and merges #658, #660, #662, #665.
  2. Not done on purpose: tap-active-tab scroll-to-top, role-space and tour icons, dark nav variant; Home focus rings, 320px width and 200% text scale were not checked on a device.
  3. Open question: `AppTypography.body()` has no 1.45 line height (fixed-height uses); `bodyText()` and the TextTheme have it.
- **Working branches:** `fox-passport-republic-mobile` worktrees under `active_workspace/fox-passport-republic-mobile.worktrees/`: `afk-followups`, `home-interface`, `nav-spec`, `bundle-fonts`, `preview`. No linked issue on any of the four PRs.
- **PR mode:** `auto`, but each PR was opened on Paul's explicit request.
- **Issues:** none linked.
- **Blockers and open questions:** the Gradle build on this machine needs `kotlin.incremental=false` (pub cache on `C:`, project on `E:`); set in `C:\Users\Paul\.gradle\gradle.properties`, not in the repo.
- **Last verified:** 2026-12-14

## Objective

Fix what the design audit, the Home interface review and the floating-nav spec found, and ship the fonts with the app.

## Affected repositories

- `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-10-night-out-redesign/diagrams.md)

## Testing requirements

- `dart format --set-exit-if-changed .`, `flutter gen-l10n`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.
