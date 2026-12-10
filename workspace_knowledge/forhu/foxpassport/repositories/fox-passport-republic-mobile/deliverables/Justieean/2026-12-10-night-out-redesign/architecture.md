---
title: Night out redesign (mobile) — architecture
status: active
updated: 2026-12-10
created_by: Justieean
updated_by: []
---

# Night out redesign (mobile) — architecture

Epic: [mobile#597](https://github.com/FORHU/fox-passport-republic-mobile/issues/597).
The spec is `HANDOFF.md`, committed in the mobile repo by M0a; a copy sits in the library at `UI-UX/HANDOFF.md`. The visual source is `UI-UX/FoxPassport Mobile Restructuring and Revisions.html`, a 64-board bundle. To read a board, decode it in memory with base64 and then gzip; [deliverables.md](deliverables.md) maps board indexes to milestones.

## How it works

The redesign touches three layers. Each layer lands as its own milestone PR.

### 1. Tokens (M0a)

- **`FoxColors`:** a `ThemeExtension` in `lib/theme/tokens/fox_colors.dart`, with light and dark instances. It holds the core tokens (HANDOFF §0.2) and the extended tokens (HANDOFF §0.3).
  - Read it through `context.fox`, an extension in `lib/core/utils/context_extensions.dart`.
  - It is the only place where hex values live (see the colour guard below).
- **`AppTheme.light`:** built from `FoxColors.light`. `lib/app.dart` switches to `ThemeMode.light`. `AppTheme.dark` stays.
- **Legacy `AppColors`:** about 2,600 call sites in 244 files keep their names, but the values are re-pointed to Night out light values (HANDOFF §0.4). This makes screens not yet redesigned legible in one step. New code uses `context.fox` only.
- **Typography, radii and shadows:** `AppTypography`, `AppRadius` and `AppEffects` gain the HANDOFF §0.5 and §0.6 scales. `AppEffects` currently has empty shadow lists.

### 2. Shared components (M0b) and the bottom bar (M1)

- **Components:** generic widgets in `lib/shared/widgets/fox/`, each reading `context.fox` and each with a widget test.
- **`FoxBottomNav`:** replaces `AnimatedBottomNavigation` in `MainLayout`. It takes an item list and a current index, so `SpaceLayout` can switch to it later.

### 3. Screens (M2–M9)

Each tab is restyled or restructured inside its own feature folder. Existing repositories, controllers, sockets and route names stay.

## How it collides with the project

| Area | Collision | Handling |
|---|---|---|
| Colour guard | `test/theme/no_hardcoded_colors_test.dart` bans `Color(0x…)` and `Colors.*` outside `lib/theme/` | All hex values go in `lib/theme/tokens/` |
| Contrast test | `test/theme/input_border_contrast_test.dart` asserts the old dark values | Update it to the light values (M0a) |
| Media overlays | Re-pointing `textPrimary` to dark ink makes text on photos and video unreadable | Sweep those widgets to `fox.onMedia` (M0a) |
| Nav label tests | `main_layout_test`, `spaces_navigation_test` and `passport_more_row_test` find tabs by text | Find tabs by semantics instead (M1) |
| l10n | `lib/l10n/app_en.arb` and the generated files are committed, and parallel PRs conflict there | Use a key prefix per milestone; regenerate the generated files after a merge, don't hand-merge them |
| Routes | `lib/routes/app_routes.dart` is shared by every tab | Additive changes only |
| Rewards naming | Rewards revision (library update 2026-11-11): Tokens, no XP or ranks, no citizen leaderboard | M8b drops or replaces the "Leaderboard #18 in Pasig" tile |
| Space switch | Paul decided that choosing a Foxer space switches the whole shell | M9b uses the existing `ActiveSpaceController` and role shells |
| Backend gaps | No API for comment pins, tag follow, search recommendations or directions | Hide the controls behind `Left(notSupported)`; directions use Mapbox Directions (M6b) |

## Data flow (tokens)

```mermaid
flowchart LR
  FC[FoxColors light/dark] --> AT[AppTheme.light / dark]
  AT --> MA[MaterialApp themeMode light]
  FC --> CX[context.fox]
  CX --> NEW[Redesigned widgets]
  AC[AppColors legacy names] -->|re-pointed values| OLD[Screens not yet redesigned]
```
