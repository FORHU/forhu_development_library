---
title: Bookings calendar month grid (app#373)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Bookings calendar month grid (app#373)

## Status and resume point

- **State:** done (merged into `staging`: `app#379` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:** Linked app#373 (assigned to As3l) and moved it from `To-Do` to `In progress` on the board. Created `fix/bookings-calendar-month-grid` from `origin/staging` at `b46c6fd3`. The clone was on `fix/maps-venue-list-scroll-reset` (clean tree), which was left as it was. Decision (As3l): month grid on every screen size, not a week-grouped strip. (As3l, 2026-11-20) Implemented per deliverables.md in `MonthStrip.tsx`: removed the `lg` strip, the grid shows at all widths, two columns from `lg` (heading, controls and key on the left, grid at most 26rem on the right), fixed `h-14` cells, focus-visible outline. Added `__tests__/MonthStrip.test.tsx` (4 tests). Checks: booking vitest passed (4 files, 16 tests), type-check passed, eslint and prettier on the changed files passed; `validate` and `build` skipped (localized; CI builds). Browser check on a temporary preview route (removed) against the local dev server on :6001, using Edge through Playwright: 375/768/1024/1440px, light and dark, no horizontal overflow, day pick, prev/next and This month all work. `/code-reviewer`: pass. Committed `a35437b0`, pushed, and opened PR #379 to `staging`, linked to #373 via `addCloseIssueReferences`. CI passed. (As3l, 2026-11-20)
- **Next steps:** 1. The lead reviews and merges PR #379 (manual). 2. After the merge, move #373 to `Dev - Done` and mark this task `done`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/bookings-calendar-month-grid` (from `origin/staging` at `b46c6fd3`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/379, Open (Awaiting review), CI pass (Lint, Build & Test, 3m42s).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#373` (https://github.com/FORHU/fox-passport-republic-app/issues/373), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Fix the bookings calendar layout (alignment, spacing and responsiveness). Replace the wide-screen one-row day strip with the 7-column month grid on every screen size, and keep booked-day picking and month navigation working.

## Affected repositories

- `fox-passport-republic-app`: `src/features/booking/components/bookings/MonthStrip.tsx`, plus a new test `src/features/booking/components/bookings/__tests__/MonthStrip.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-20-bookings-calendar-month-grid/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-20-bookings-calendar-month-grid/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-20-bookings-calendar-month-grid/diagrams.md)

## Requirements

- **In scope:** `MonthStrip` on the bookings list.
- **Out of scope:** the agenda rows, booking data and other date pickers.

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-20-bookings-calendar-month-grid/deliverables.md#acceptance-criteria).
