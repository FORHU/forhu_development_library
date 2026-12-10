---
title: End date no longer overwrites the start date
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# End date no longer overwrites the start date

## Status and resume point

- **State:** done (merged into `staging`: `app#386` (2026-11-23), `app#342` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** Root cause found in the shared `DateRangePicker`. Branch created from `origin/staging` (`b46c6fd3`). Deliverables package written. Fix and 8 new tests implemented. Checks run and `/code-reviewer` passed. Calendar now stays open after a date click (Done / Escape / outside click close it; 3 more tests). Committed `49f131b8`, PR [app#386](https://github.com/FORHU/fox-passport-republic-app/pull/386) opened to `staging`, linked to #365, CI `Lint, Build & Test` passed (2m37s) (As3l, 2026-11-21)
- **Next steps:** browser check on `/booking`, booking configuration and match pickers → mark done → library integration
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/date-range-end-overwrites-start` (pushed; PR #386)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#365` (https://github.com/FORHU/fox-passport-republic-app/issues/365), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Picking a date from the End Date calendar on Book This Venue could set the Start Date instead. The goals: start and end update independently, end ≥ start is enforced, and the range carries through the booking flow.

## Affected repositories

- `fox-passport-republic-app`: the shared `DateRangePicker` component and its tests

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-21-date-range-end-overwrites-start/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-21-date-range-end-overwrites-start/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-21-date-range-end-overwrites-start/diagrams.md)

## Requirements

- **In scope:**
  - the calendar knows which field opened it;
  - End mode never changes the start;
  - days before the start are disabled in End mode;
  - typed dates don't shift a day and are validated;
  - "today" uses the local date;
  - clicking a date keeps the calendar open (closes with Done, Escape or outside click).
- **Out of scope:**
  - the sidebar showing "1 day" before an end is picked (`diffDays` default);
  - API-side validation.

## Acceptance criteria

- Picking an end date never modifies the start date.
- A previously selected start is kept when the end changes.
- An end date earlier than the start can't be picked or typed.
- Duration and Total on the booking page follow the selected range.

## Testing requirements

- New component tests in `src/shared/components/ui/__tests__/DateRangePicker.test.tsx`.
- `pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`. `pnpm build` is skipped (no routing or caching change).
- Browser check on `/booking` and the other two pickers.

## Dependencies and open questions

None. PR #342 (same file) is already on `staging`.

## Implementation notes

See [architecture.md](../../../../deliverables/As3l/2026-11-21-date-range-end-overwrites-start/architecture.md).

## QA outcomes

2026-11-21, local:

- `DateRangePicker.test.tsx`: **passed** (13 tests: 5 existing, 8 new).
- `pnpm type-check`: **passed**.
- `pnpm lint`: **passed** (0 errors; 86 warnings, all in files this task doesn't touch).
- `pnpm validate`: **passed**.
- `pnpm test`: 1089/1090 passed. The 1 failure is **pre-existing / environment**: `src/__tests__/data/permissions.test.ts › same names, same order` compares against the local API clone, which is on an unrelated branch (`fix/draft-empty-description`). This change doesn't touch permissions.
- Prettier: changed lines are clean. One pre-existing difference remains in the file (the `sel ?` class line), left alone to keep the diff surgical.
- `pnpm build`: **skipped** (no routing, caching or config change).
- Browser check: **pending**.

2026-11-21, after the stay-open change:

- `DateRangePicker.test.tsx`: **passed** (16 tests).
- `pnpm type-check`: **passed**. `eslint` on the changed files: **passed**. `pnpm validate`: **passed**.
- Full `pnpm test`: **skipped** (localized change; the earlier run's only failure was the pre-existing `permissions.test.ts` env issue).
- CI on PR #386 (`Lint, Build & Test`): **passed** (2m37s).

## Known limitations

- Before an end date is picked, the booking sidebar still shows "Duration 1 day", because `diffDays` defaults to 1. This was out of scope.
- Typed dates are still not checked against past or unavailable days. That behaviour predates this change; the calendar does block them.

## Permanent documentation updated

None yet.
