---
title: Calendar Role Colours Across Web & Mobile (app#526) — Architecture
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Calendar Role Colours Across Web & Mobile (app#526) — Architecture

## 1. Problem

- **Web (`fox-passport-republic-app`):** `CalendarView.tsx` mapped `organizer`, `venue`, and `supplier` to the same CSS variable (`var(--periwinkle)`), making multi-role schedules impossible to distinguish visually.
- **Mobile (`fox-passport-republic-mobile`):** `calendar_page.dart` mapped both `guest` (`AppColors.warning`, `#B54708`) and `supplier` (`AppColors.roleGear`, `#B54708`) to the same hex value via legacy `AppColors` (which do not adapt to dark mode), and used mismatched role hues compared to the Night Out `FoxColors` tokens (`lib/theme/tokens/fox_colors.dart`).

## 2. Canonical Cross-Platform Role Palette

Align both Web and Mobile on the canonical `FoxColors` ("Night out") role foreground tokens, giving each of the 5 calendar roles a distinct hue with WCAG AA+ contrast in both light and dark themes:

| `CalendarRole` | Label | Mobile `FoxColors` token | Web CSS variable | Light hex | Dark hex |
|---|---|---|---|---|---|
| `guest` | My bookings | `fox.socialText` | `--calendar-role-guest` | `#7A5600` (amber/gold) | `#FFD76B` (warm gold) |
| `host` | Events I host | `fox.roleEvent.foreground` | `--calendar-role-host` | `#A8222D` (crimson/coral) | `#FFB3B5` (soft coral) |
| `organizer` | Organizing | `fox.roleCoordinator.foreground` | `--calendar-role-organizer` | `#5B47C9` (violet/indigo) | `#C9BEFF` (lavender) |
| `venue` | At my venues | `fox.roleVenue.foreground` | `--calendar-role-venue` | `#1F4FBF` (royal blue) | `#A9C2FF` (periwinkle blue) |
| `supplier` | Supplying | `fox.roleProvider.foreground` | `--calendar-role-supplier` | `#137A4A` (emerald green) | `#7FE8B4` (mint green) |

## 3. Implementation Plan

- **Web (`fox-passport-republic-app`):**
  1. Define `--calendar-role-{guest,host,organizer,venue,supplier}` in `src/app/globals.css` under dark mode (`:root` / default theme block) and `.light` mode using the exact `FoxColors.dark` and `FoxColors.light` values.
  2. Export `CALENDAR_ROLE_META` (or update `ROLE_META` and export it for unit testing) in `src/shared/components/calendar/CalendarView.tsx` so the legend, month chips, week/day timed blocks, agenda rows, and entry details modal all pull from the same 5 distinct variables.
  3. Add unit/component tests verifying all 5 roles map to distinct tokens, light and dark CSS definitions are distinct & match mobile `FoxColors`, and the legend pills match rendered entry chips.
- **Mobile (`fox-passport-republic-mobile`):**
  1. Update `roleColor(CalendarRole role, [FoxColors fox = FoxColors.light])` in `lib/features/calendar/presentation/pages/calendar_page.dart` to read from `FoxColors` (`fox.socialText`, `fox.roleEvent.foreground`, `fox.roleCoordinator.foreground`, `fox.roleVenue.foreground`, `fox.roleProvider.foreground`).
  2. Pass `context.fox` at every `roleColor(...)` call site (month day dots, entry row bars, entry detail sheet header, and `_RoleChip` legend) so light and dark themes adapt automatically without hard-coded hex values.
  3. Update and expand `test/features/calendar/calendar_test.dart` to assert all 5 roles produce 5 distinct colours in both `FoxColors.light` and `FoxColors.dark`, and that legend chips match day dots and entry cards.

## 4. Collision & Isolation Analysis

- **IDE split:** Uses isolated worktrees `active_workspace/_wt-agy-app-526` and `active_workspace/_wt-agy-mobile-526` on branch `feat/calendar-role-colours`. Zero overlap with Claude Code's API audit fixes, `app#528`, or `mobile#596`.
- **Caching / Auth / API:** Pure presentation/theme change; zero API contract, auth, or caching changes.
