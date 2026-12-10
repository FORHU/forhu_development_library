---
title: Filter dropdowns work with the keyboard and on mobile
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Filter dropdowns work with the keyboard and on mobile

## Status and resume point

- **State:** done (merged into `staging`: `app#265` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:** issue created and put on board #29 as In progress; branch created from `origin/staging` (As3l, 2026-11-09).
  Implemented in `SearchableDropdown.tsx`: first match highlighted while typing, Enter picks it (never the placeholder), Arrow Up/Down, Escape, combobox ARIA, focus back to the trigger; panel renders in place inside a `[role="dialog"]` (opaque `bg-surface`) and portals elsewhere; resize re-measures instead of closing; focus uses `preventScroll`. Added `__tests__/SearchableDropdown.test.tsx` (9 tests). validate, lint, type-check, full test suite (775) pass; build skipped (localized component). Playwright on the running dev server (`/search`): desktop 1440, narrow 900 (Filters sheet), iPhone 12 and Pixel 7 emulation: type "Philippines" + Enter selects it, City unlocks, ArrowDown + Enter picks a city, sheet stays open (As3l, 2026-11-09)
  Committed `3101ab0b`, pushed, and opened PR #265 to `staging` at the developer's request (As3l, 2026-11-09)
- **Next steps:**
  1. Real-phone check (emulation can't show the on-screen keyboard): open Country in the Filters sheet; the keyboard opening must not close it
  2. PR review and merge by the lead (manual)
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/dropdown-keyboard-select`, clean
- **Pull request:** https://github.com/FORHU/fox-passport-republic-app/pull/265, Open (Awaiting review); CI `Lint, Build & Test`: pass (3m53s)
- **Issues:** `fox-passport-republic-app#264` (https://github.com/FORHU/fox-passport-republic-app/issues/264), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

QA FAIL (Low): on `/search`, typing "Philippines" in the Country dropdown and pressing Enter
selects the "Select country…" placeholder. Typing must highlight the first match and Enter must
select it. Also reported by the developer: below 1024px (phone, narrow window) Country can't be
typed in at all inside the Filters sheet.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/components/ui/SearchableDropdown.tsx` (shared by
  `CascadingLocationFields`, profile settings, entity search picker)

## Findings

- The dropdown had no keyboard handling; the first focusable row was the placeholder.
- Below `lg` the filters render inside a modal Radix `Sheet`; the dropdown panel was portaled to
  `document.body`, outside the dialog, so the focus trap and disabled outside pointer events
  blocked typing and tapping. The `resize` close listener also closed it when a phone keyboard opened.

## Requirements

- **In scope:** first match highlighted while typing; Enter selects it (never the placeholder);
  Arrow Up/Down, Escape; combobox ARIA; panel usable inside dialogs; keyboard opening doesn't close it.
- **Out of scope:** changing the location data, the filters' layout, or the Sheet component.
