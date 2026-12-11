---
title: Verified Citizen priority booking window on packages (api#675)
status: archived
updated: 2026-12-11
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Verified Citizen priority booking window on packages (api#675)

## Status and resume point

- **State:** done (PR [api#690](https://github.com/FORHU/fox-passport-republic-api/pull/690) merged into `staging` 2026-12-11 as `83f861f`; api#675 closed, board `Dev - Done`)
- **IDE:** Claude Code (own task, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Issue api#675 moved to board `In progress`. Worktree `_wt-api-priority`, branch `feat/priority-booking-window` from `staging` `af80ed8` (rmValdez, 2026-12-11).
  - Found: `publicOpenAt` exists but no endpoint writes it; `bookFromTemplate` creates the Event and reservations before `createBooking`'s early-bird check; the rewards revision ([xp-and-coins.md](../../../../requirements/xp-and-coins.md), 2026-11-11) retired Citizen XP and levels, and on `staging` only the Organizer path calls `awardXP`, so no Citizen newly earns `early_bird` / `priority_access` (rmValdez, 2026-12-11).
  - **Owner decision (2026-12-11):** Priority Access + Public Access, Early Bird removed; priority window for Citizens with a verified identity (existing `User.identityVerifiedAt`, no new verification system); no XP, level or perk dependency; Priority never bypasses payment; paid membership out of scope; no window configured keeps current behaviour; `priorityOpenAt` requires `publicOpenAt`, public strictly later, invalid combinations refused on save; checks run before any Event, reservation or payment; owner-only configuration; legacy perk records kept but grant nothing. Field name `priorityOpenAt` (owner, 2026-12-11).
  - Design: [architecture.md](../../../../deliverables/rmValdez/2026-12-11-priority-booking-window/architecture.md).
  - Implementation started, saved as WIP commit `4d088a8` on `feat/priority-booking-window` and pushed (2026-12-11): `priorityOpenAt` in `event.prisma` / `identity.prisma` and migration `20261211090000_template_priority_booking_window`; new `src/modules/booking/booking-window.ts`; changes in `booking.service.ts` and `event-template.{controller,repository,service}.ts`; specs `tests/booking-window.spec.ts`, `tests/booking.priority-window.spec.ts`, `tests/event-template.booking-window.spec.ts`. (rmValdez, 2026-12-11).
  - Finished and verified (rmValdez, 2026-12-11): two spec assertions narrowed to identity reads (the confirmation email's user read was counted); `/code-reviewer` found that `updateTemplate` never retired the template cache (120 s TTL) that `bookFromTemplate` reads, so a changed window could be ignored for up to 2 minutes: now `eventTemplateCache.invalidateAll()` when a window field changes, with a test that failed first. Merged `origin/staging` (clean). Local test DB: removed one leftover orphan refund row (test residue) that blocked migration `20261210150000_refund_itemized_relations`, then applied all migrations.
  - Checks on `5e19514`: `validate`, `validate:rbac`, `lint` (0 errors, 6 warnings as `staging`), `build` passed; `test` 323 files / 4326 tests passed (local `_test` DB). CI on api#690: `Lint, Build & Test` (7m51s) and Vercel passed.
- **Next steps:**
  1. Done: api#690 merged into `staging` (`83f861f`, 2026-12-11), api#675 closed.
  2. Done 2026-12-11: follow-up issues created after the owner's review (consistent Book-button behaviour on web and mobile, API-defined identity verification only, boundary and stale-state tests, packages only): web [app#538](https://github.com/FORHU/fox-passport-republic-app/issues/538) (Size M) and mobile [mobile#646](https://github.com/FORHU/fox-passport-republic-mobile/issues/646) (Size S, adds the two fields to the package model; mobile has no retired perks to remove), cross-linked, assigned to rmValdez. Implemented the same day: PRs [app#541](https://github.com/FORHU/fox-passport-republic-app/pull/541) (stacked on app#540) and [mobile#647](https://github.com/FORHU/fox-passport-republic-mobile/pull/647), open, board `In progress`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/priority-booking-window` (worktree `_wt-api-priority`, `5e19514` pushed, clean), PR api#690 merged.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#675` (https://github.com/FORHU/fox-passport-republic-api/issues/675), closed (merged to staging), board `Dev - Done`. Follows api#672 (audit SEC-01). Follow-ups: `fox-passport-republic-app#538` (https://github.com/FORHU/fox-passport-republic-app/issues/538), `fox-passport-republic-mobile#646` (https://github.com/FORHU/fox-passport-republic-mobile/issues/646), both board `To-Do`.
- **Blockers and open questions:** none. Note: verified identity now unlocks a booking privilege while ID document storage is still open (SEC-03, api#679).
- **Last verified:** 2026-12-11

## Objective

Citizens with a verified identity can book a package from its priority opening date; everyone from its public opening date. Dates set per package by its Event Foxer. No windows set: booking unchanged. Payment, capacity and authorization rules unchanged.

## Affected repositories

- `fox-passport-republic-api` (this task). Web and mobile display and the package builder fields: follow-up issues.

## Deliverables & Architecture Reference

[deliverables/rmValdez/2026-12-11-priority-booking-window/](../../../../deliverables/rmValdez/2026-12-11-priority-booking-window/)
