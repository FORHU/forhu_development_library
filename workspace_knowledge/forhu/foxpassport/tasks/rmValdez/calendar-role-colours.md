---
title: Give each role its own calendar colour (app#526)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Give each role its own calendar colour (app#526)

## Status and resume point

- **State:** done for web (PR [app#534](https://github.com/FORHU/fox-passport-republic-app/pull/534) merged into `staging` at `07cd9014`, `2026-12-10T09:14:18Z`, CI `Lint, Build & Test` passed; issue `app#526` kept open for Paul's mobile calendar redesign per owner direction)
- **Done so far:**
  - Assigned to Antigravity in [ide-work-split.md](ide-work-split.md) (owner approved 2026-12-10); moved [app#526](https://github.com/FORHU/fox-passport-republic-app/issues/526) to `In progress` on FoxPassport Project 29.
  - Owner clarified (2026-12-10): redesigning mobile is Paul's task — scoped this work strictly to **Web (`fox-passport-republic-app`)**, aligning all 5 role colours directly to mobile's canonical `FoxColors` ("Night out") light and dark role tokens so Paul's mobile calendar shares the exact same palette without any collision on `fox-passport-republic-mobile`.
  - Implemented 5 distinct dark & light CSS variables (`--calendar-role-{guest,host,organizer,venue,supplier}`) in `src/app/globals.css`, updated `CALENDAR_ROLE_META` in `CalendarView.tsx`, and added unit/component tests in `src/shared/components/calendar/__tests__/CalendarView.test.tsx`.
  - Verification (all 5 checks passed): `validate` passed, `type-check` passed, `lint` passed (0 errors; 0 warnings on changed files), `test` passed (`254 files / 1,878 tests`, including 3/3 new tests), `build` (`next build --webpack`) passed (55/55 static pages). `/code-reviewer` passed with 0 blockers.
  - Committed `4f5cb562`, pushed `feat/calendar-role-colours`, opened PR [app#534](https://github.com/FORHU/fox-passport-republic-app/pull/534) (`Part of #526`), CI passed (`5m43s`), and owner merged into `staging` (`07cd9014`).
- **Next steps:** none on web (check on `dev.foxpassport.com` after next `staging` → `main` release); mobile calendar checkbox on `app#526` belongs to Paul's mobile redesign.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/calendar-role-colours` in `active_workspace/_wt-agy-app-526` (commit `4f5cb562`, pushed, clean; PR [app#534](https://github.com/FORHU/fox-passport-republic-app/pull/534)); `fox-passport-republic-mobile`: untouched on remote (mobile redesign owned by Paul).
- **PR mode:** `auto` (visibility: `ready`, from project README; code PRs are never auto-merged)
- **Issues:** `fox-passport-republic-app#526` (https://github.com/FORHU/fox-passport-republic-app/issues/526), board `In progress`. PR: `fox-passport-republic-app#534` (https://github.com/FORHU/fox-passport-republic-app/pull/534, `Part of #526`).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

Give each of the five calendar roles (`guest`, `host`, `organizer`, `venue`, `supplier`) its own distinct, accessible colour in both dark and light themes, with matching legends across both web and mobile.

## Affected repositories

- `fox-passport-republic-app`: `src/app/globals.css`, `src/shared/components/calendar/CalendarView.tsx`, `src/shared/components/calendar/__tests__/CalendarView.test.tsx`. (Mobile redesign belongs to Paul — no commits or PR opened in `fox-passport-republic-mobile`.)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-10-calendar-role-colours/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-10-calendar-role-colours/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-10-calendar-role-colours/diagrams.md)
