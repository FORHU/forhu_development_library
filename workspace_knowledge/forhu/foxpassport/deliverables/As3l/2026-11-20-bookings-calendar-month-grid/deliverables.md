---
title: Bookings calendar month grid (app#373) - deliverables
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Bookings calendar month grid (app#373) - deliverables

1. **Layout:** in `MonthStrip.tsx`, remove the `lg` strip and the `variant` param, and render the month grid at all sizes. At `lg`, use a two-column card (header and legend on the left, grid on the right, max 26rem).
2. **Cells:** use one fixed-height base for booked and empty cells, and add a focus-visible outline to day buttons.
3. **Test:** add `src/features/booking/components/bookings/__tests__/MonthStrip.test.tsx`. Check that the weekday header renders once, the leading blanks are correct, a booked-day click calls `onPick` and sets `aria-pressed`, and prev/next change the month.
4. **Verification:** `pnpm type-check`, `pnpm lint`, and vitest for the booking components (uppercase `C:\` cwd). Skip `pnpm validate` and `pnpm build` because the change is localized to one component. Then a browser check at 375, 768, 1024 and 1440px, in light and dark themes.
5. **Delivery:** PR to app `staging`, linked to #373 (PR mode `auto`).

## Acceptance criteria

- [ ] The weekday labels appear once, above 7 aligned columns, at every screen width.
- [ ] Day numbers, the today chip, booked-day pills and status dots never overlap, and every row is the same height.
- [ ] The title, count, prev / This month / next controls and legend are aligned, with consistent spacing.
- [ ] No horizontal scrolling at 375px, and the layout is sensible at tablet and desktop widths.
- [ ] Clicking a booked day still jumps the agenda to it. Prev, next and This month still work.
