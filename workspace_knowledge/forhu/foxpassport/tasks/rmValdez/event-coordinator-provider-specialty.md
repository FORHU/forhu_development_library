---
title: Event Coordinator becomes a Provider specialty (api#527), and the partner roles proposal
status: archived
updated: 2026-12-08
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Event Coordinator becomes a Provider specialty (api#527), and the partner roles proposal

## Status and resume point

- **State:** done (shipped by Luwijiiiiiiii in [api#564](https://github.com/FORHU/fox-passport-republic-api/pull/564) `f0ccee9b`, [app#454](https://github.com/FORHU/fox-passport-republic-app/pull/454) `caae7927`, and [mobile#567](https://github.com/FORHU/fox-passport-republic-mobile/pull/567), merged to `staging` 2026-12-02; remaining `api#537` follow-ups taken over by `rmValdez` in [api-flow-suggestions-followups.md](../../repositories/fox-passport-republic-api/tasks/rmValdez/api-flow-suggestions-followups.md)) (rmValdez, 2026-12-08)
- **Owner:** Luwijiiiiiiii (Luigi); rmValdez confirmed it is their task on 2026-12-01, and api#527 is assigned to them. The notes below are rmValdez's research, kept for them. To keep the record in your own folder, create it in `tasks/Luwijiiiiiiii/` and mark this one `deprecated`.
- **Done so far:**
  - Decision exists, build doesn't: Event Coordinator as a Provider specialty was approved on 2026-11-26 (Option C, api `CONTEXT.md` line 58), but on `staging` it is still its own `organizer` RoleType (`prisma/schema/common.prisma`: `venueFoxer`, `eventFoxer`, `investor`, `organizer`, `providerFoxer`). `event_coordinators` exists only as a `ServiceCategory` value (`prisma/schema/catalog.prisma`), grants no permissions and isn't used in `src/` (rmValdez, 2026-11-27).
  - The API issue already exists: [api#527](https://github.com/FORHU/fox-passport-republic-api/issues/527) "BE - Event Coordinator as a Provider Foxer Specialty", opened by rmValdez 2026-11-26, phase 5 of epic api#517, board `To-Do`, no PR (rmValdez, 2026-11-27).
  - `organizer` is checked in about 46 API `src/` files, 53 web (`fox-passport-republic-app`) files and 20 mobile files on `staging` (rmValdez, 2026-11-27).
  - The partner roles proposal was read and recorded in [requirements/partners-role-model.md](../../requirements/partners-role-model.md#proposed-changes-under-review-2026-11-27) (rmValdez, 2026-11-27).
- **Next steps:**
  1. Decide on the partner roles proposal (Investor as a child of Provider would replace ADR 0012); the open questions are listed in the requirements section linked above.
  2. Check the proposal's code findings in the API, the high one first: an investor can take up to 100% of a Venue's or Event's payouts without the owner's consent. Report any that are real as bugs.
  3. Add to api#527's checklist: a new ADR updating ADR 0005 (a specialty now grants permissions), and retiring `organizer` from `RoleType`, the apply flow and the admin screens.
  4. Create the follow-up issues, as sub-issues of api#527, after showing their drafts: `[app]` and `[mobile]` replace `organizer` checks with the specialty (role selection, applications, dashboards, Appointments, admin screens).
  5. Count the accounts holding `organizer` on staging to size the migration, then `/start-task` (which scaffolds the deliverables package).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; no code branch yet.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#527` (https://github.com/FORHU/fox-passport-republic-api/issues/527), board status `To-Do`; web and mobile issues not created yet.
- **Blockers and open questions:** the proposal's decisions (see the requirements section). Paused behind the Android release and Places phase 3 (api#522).
- **Last verified:** 2026-11-27

## Objective

Make Event Coordinator what the team approved on 2026-11-26: a Provider Foxer specialty that
carries the Coordinator permissions, instead of the separate `organizer` role. Existing Event
Coordinators move to Provider Foxer with the specialty, keeping their accounts, Appointments
and history. Decide at the same time on the wider partner roles proposal, since it changes
Investor in the same way.

## Affected repositories

- `fox-passport-republic-api`: specialty, migration, `organizer` retired, ADR.
- `fox-passport-republic-app`: `organizer` checks replaced.
- `fox-passport-republic-mobile`: `organizer` checks replaced.

## Deliverables & Architecture Reference

Scaffolded by `/start-task` when the work starts.

## Acceptance criteria

As on api#527, plus: a new ADR updates ADR 0005; `organizer` is gone from `RoleType` and every
client; no account loses its Appointments or history.
