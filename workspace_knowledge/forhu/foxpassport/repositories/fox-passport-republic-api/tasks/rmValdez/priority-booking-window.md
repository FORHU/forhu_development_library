---
title: Verified Citizen priority booking window on packages (api#675)
status: active     # active until State is done, then archived
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Verified Citizen priority booking window on packages (api#675)

## Status and resume point

- **State:** in progress (design approved by the owner 2026-12-11; implementation starting)
- **IDE:** Claude Code (own task, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Issue api#675 moved to board `In progress`. Worktree `_wt-api-priority`, branch `feat/priority-booking-window` from `staging` `af80ed8` (rmValdez, 2026-12-11).
  - Found: `publicOpenAt` exists but no endpoint writes it; `bookFromTemplate` creates the Event and reservations before `createBooking`'s early-bird check; the rewards revision ([xp-and-coins.md](../../../../requirements/xp-and-coins.md), 2026-11-11) retired Citizen XP and levels, and on `staging` only the Organizer path calls `awardXP`, so no Citizen newly earns `early_bird` / `priority_access` (rmValdez, 2026-12-11).
  - **Owner decision (2026-12-11):** Priority Access + Public Access, Early Bird removed; priority window for Citizens with a verified identity (existing `User.identityVerifiedAt`, no new verification system); no XP, level or perk dependency; Priority never bypasses payment; paid membership out of scope; no window configured keeps current behaviour; `priorityOpenAt` requires `publicOpenAt`, public strictly later, invalid combinations refused on save; checks run before any Event, reservation or payment; owner-only configuration; legacy perk records kept but grant nothing. Field name `priorityOpenAt` (owner, 2026-12-11).
  - Design: [architecture.md](../../../../deliverables/rmValdez/2026-12-11-priority-booking-window/architecture.md).
  - Implementation started, saved as WIP commit `4d088a8` on `feat/priority-booking-window` and pushed (2026-12-11): `priorityOpenAt` in `event.prisma` / `identity.prisma` and migration `20261211090000_template_priority_booking_window`; new `src/modules/booking/booking-window.ts`; changes in `booking.service.ts` and `event-template.{controller,repository,service}.ts`; specs `tests/booking-window.spec.ts`, `tests/booking.priority-window.spec.ts`, `tests/event-template.booking-window.spec.ts`. Tests and checks not run at this checkpoint (rmValdez, 2026-12-11).
- **Next steps:**
  1. On another PC: create the worktree from `origin/feat/priority-booking-window` (`git -C active_workspace/fox-passport-republic-api worktree add ../_wt-api-priority feat/priority-booking-window`) and install dependencies.
  2. Run the new specs, then finish the code against the design; then the five checks (`validate`, `validate:rbac`, `lint`, `build`, `test`), `/code-reviewer`, PR to `staging` (`Closes #675`).
  3. Follow-up issues for web and mobile.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/priority-booking-window` (worktree `_wt-api-priority`, WIP `4d088a8` pushed, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#675` (https://github.com/FORHU/fox-passport-republic-api/issues/675), board `In progress`. Follows api#672 (audit SEC-01).
- **Blockers and open questions:** none. Note: verified identity now unlocks a booking privilege while ID document storage is still open (SEC-03, api#679).
- **Last verified:** 2026-12-11

## Objective

Citizens with a verified identity can book a package from its priority opening date; everyone from its public opening date. Dates set per package by its Event Foxer. No windows set: booking unchanged. Payment, capacity and authorization rules unchanged.

## Affected repositories

- `fox-passport-republic-api` (this task). Web and mobile display and the package builder fields: follow-up issues.

## Deliverables & Architecture Reference

[deliverables/rmValdez/2026-12-11-priority-booking-window/](../../../../deliverables/rmValdez/2026-12-11-priority-booking-window/)
