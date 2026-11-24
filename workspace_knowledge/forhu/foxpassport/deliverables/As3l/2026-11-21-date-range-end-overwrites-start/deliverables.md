---
title: End date no longer overwrites the start date (app#365) — deliverables
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# End date no longer overwrites the start date (app#365) — deliverables

Branch: `fix/date-range-end-overwrites-start` (app), from `origin/staging`.

## Steps

1. [x] `DateRangePicker.tsx`: add `activeField`; give each calendar icon its own field.
2. [x] Rewrite `handleClick` for Start and End modes; disable days before the start in End mode.
3. [x] Open the calendar on the active field's month.
4. [x] `parseDisplay`: local date parts; reject a typed end before the start; clear the end when a typed start passes it.
5. [x] `todayStr` from local date parts.
6. [x] Tests in `__tests__/DateRangePicker.test.tsx`: End keeps start; earlier days disabled in End mode; Start clears or keeps end; blur has no day shift; typed end before start reverts.
7. [x] Checks: targeted test, `pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`. `pnpm build` is skipped (no routing or caching change).
8. [ ] `/code-reviewer`, then the PR to `staging` (`Closes #365`), auto mode.
9. [ ] Browser check on `/booking` plus the booking configuration and match pickers.
