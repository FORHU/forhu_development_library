---
title: Calendar Role Colours Across Web & Mobile (app#526) — Deliverables
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
---

# Calendar Role Colours Across Web & Mobile (app#526) — Deliverables

## Steps

1. **Web (`fox-passport-republic-app`):**
   - Add `--calendar-role-{guest,host,organizer,venue,supplier}` dark and `.light` CSS variables in `src/app/globals.css` matching `FoxColors.dark` and `FoxColors.light`.
   - Update `ROLE_META` in `src/shared/components/calendar/CalendarView.tsx` to use the 5 distinct CSS variables across the legend, month chips, week/day grid, agenda, and detail modal.
   - Add `src/shared/components/calendar/__tests__/CalendarView.test.tsx` testing distinct role colours, dark/light token definitions, and legend-to-entry colour parity.
   - Run `validate`, `type-check`, `lint`, `test`, and `build` + `/code-reviewer`.
2. **Mobile (`fox-passport-republic-mobile`) — Deferred to Paul:**
   - Per owner direction (2026-12-10: *"redesigning the mobile is a tasks of paul"*), do **not** push or open a PR in `fox-passport-republic-mobile`. Web uses the exact `FoxColors.dark` and `FoxColors.light` role foreground hex values (`lib/theme/tokens/fox_colors.dart`) so Paul's mobile calendar redesign shares the identical 5-colour palette.
3. **Web PR to `staging` (manual merge):**
   - Open Web PR (`Part of #526` so the mobile checkbox remains tracked for Paul) targeting `staging`, verify CI green, leave unmerged for owner review.

## Acceptance Criteria

As in [app#526](https://github.com/FORHU/fox-passport-republic-app/issues/526):
- Each role has a distinct colour that reads in dark and light.
- The legend matches.
- Mobile uses the same colours.
