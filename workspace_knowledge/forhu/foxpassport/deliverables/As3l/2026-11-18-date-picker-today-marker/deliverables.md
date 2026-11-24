---
title: Date picker — static today marker, opaque popover — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Date picker — static today marker, opaque popover — deliverables

1. [x] Create `fix/date-picker-today-marker` from `origin/staging`, and move #314 to In progress.
2. [x] `DateRangePicker.tsx`: static today ring (`ring-1 ring-inset ring-white/30`) with `aria-current="date"`; panel `bg-black/95` → `bg-surface shadow-xl`; `motion-reduce:animate-none` on the popover open animation.
3. [x] Tests in the new `shared/components/ui/__tests__/DateRangePicker.test.tsx`: static today ring, selected wins over today, opaque panel, no pulse unless loading, reduced-motion opt-outs.
4. [x] `pnpm type-check`, `pnpm lint`, targeted test.
5. [ ] Visual check on `/match/[id]` → Logistics and one booking page, in light and dark, with OS "reduce motion" on and off.
6. [ ] `/code-reviewer`, then commit, push and open the PR to `staging` (`Closes #314`); run `gh pr checks`.
