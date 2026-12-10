---
title: Date picker — static today marker, opaque popover (app#314)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Date picker — static today marker, opaque popover (app#314)

## Status and resume point

- **State:** done (merged into `staging`: `app#342` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** Investigated: the today cell used `animate-pulse`, and the panel's `bg-black/95` becomes 95% white in light theme (the `--color-black` swap). Created `fix/date-picker-today-marker` from `origin/staging` and moved #314 to In progress. Implemented a static `ring-1 ring-inset ring-white/30` today marker with `aria-current="date"`, an opaque `bg-surface shadow-xl` panel, and `motion-reduce:animate-none` on the popover open animation. Added `DateRangePicker.test.tsx` (5 tests). (As3l, 2026-11-18) Type-check, eslint on changed files, and the picker tests (5/5) pass. Committed, pushed, and opened app PR #342 to `staging` (`Closes #314`), Open (Awaiting review); CI `Lint, Build & Test` in progress at open. (As3l, 2026-11-18)
- **Next steps:** 1. Confirm `gh pr checks 342` passes. 2. Visual check on `/match/[id]` → Logistics and one booking page, light and dark, with "reduce motion" on and off. 3. Mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/date-picker-today-marker` (from `origin/staging` at `29c0b153`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/342 (Open, awaiting review).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#314` (https://github.com/FORHU/fox-passport-republic-app/issues/314), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Today's date in the shared date picker is a calm, static marker that stays secondary to the selected date. The picker has no looping animation and respects reduced motion. The popover is opaque in both themes.

## Affected repositories

- `fox-passport-republic-app`: `src/shared/components/ui/DateRangePicker.tsx`, new `src/shared/components/ui/__tests__/DateRangePicker.test.tsx`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-18-date-picker-today-marker/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-18-date-picker-today-marker/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-18-date-picker-today-marker/diagrams.md)

## Requirements

- **In scope:** today marker styling, popover opacity, reduced-motion opt-outs in the date picker, a regression test.
- **Out of scope:** `todayStr` is computed with `toISOString()` (UTC). In UTC+8, before 08:00 local time, "today" and the past-date cutoff are one day early. Fix this separately, because it changes which dates can be picked.

## Acceptance criteria

- [x] Today's marker is a static ring (no animation), clearly secondary to the selected date. Covered by a test; the visual check is pending.
- [x] No looping animation remains in the date picker. The loading-grid pulse respects `prefers-reduced-motion`, and the popover's open animation now does too.
- [x] The calendar popover is fully opaque in light and dark themes (`bg-surface`). The visual check is pending.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`, and a visual check in the browser. `pnpm build` is skipped: this is a localized component change.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.

## QA outcomes

- `pnpm vitest run …/DateRangePicker.test.tsx`: passed, 5/5 (2026-11-18)
- `pnpm type-check`: passed (2026-11-18)
- `pnpm lint`: passed, 0 errors (86 warnings, all in untouched files); ESLint on the 2 changed files: clean (2026-11-18)
- `pnpm validate`: passed (2026-11-18)
- `pnpm test`: 975/976 passed, 141 files (2026-11-18). The one failure, `src/__tests__/data/permissions.test.ts` ("the vocabulary matches the API's"), is environmental. It reads the sibling `fox-passport-republic-api` clone, which is on `fix/foxer-favourite`, not `staging`. Unrelated to this change.
- Prettier: the new test file is formatted. `DateRangePicker.tsx` already failed `prettier --check` on `staging` HEAD, so the file was not reformatted (surgical edit).
- `pnpm build`: skipped (localized component change)
- Visual check in the browser: pending
- `/code-reviewer`: pending

## Known limitations

- The UTC `todayStr` issue (see Out of scope).

## Permanent documentation updated

None yet.
