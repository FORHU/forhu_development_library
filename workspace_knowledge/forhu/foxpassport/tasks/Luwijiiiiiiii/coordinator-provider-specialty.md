---
title: Event Coordinator becomes a Provider specialty (api#527, phase 3 of api#537)
status: active     # active until State is done, then archived
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Event Coordinator becomes a Provider specialty (api#527, phase 3 of api#537)

## Status and resume point

- **State:** in progress (step 1 implemented in api, web and mobile; uncommitted)
- **Done so far:**
  - Took over api#527 from rmValdez (assignee added; board moved to In progress). rmValdez's planning record stays in `tasks/rmValdez/event-coordinator-provider-specialty.md` (Luwijiiiiiiii, 2026-12-01).
  - Decisions: two steps (now: migrate and switch checks, keep `organizer` for old app builds; later: drop it from the enum); background clearance required for `event_coordinators`; "supplier lines record the specialty" stays a #527 follow-up (Luwijiiiiiiii, 2026-12-01).
  - API: `isEventCoordinator()` (Provider + `event_coordinators`) in Appointments and the Coordinator search; Event Coordinator application only for existing Providers, approval adds the specialty (and `providerFoxer` for applications sent before); Provider applications picking the specialty need `backgroundClearanceFileId`; profile can't add it and removing it ends Appointments; losing Provider ends them too; `/profile` sends `isEventCoordinator`; migration `20261201130000_coordinator_provider_specialty`; ADR 0005 update; `CONTEXT.md` (Luwijiiiiiiii, 2026-12-01).
  - Web: `shared/lib/event-coordinator.ts` used by 8 dashboard, booking and venue screens and onboarding; the application form asks non-Providers to apply as a Provider with Event coordinators preselected, and adds the clearance upload when it is picked (Luwijiiiiiiii, 2026-12-01).
  - Mobile: `UserEntity.isEventCoordinator`/`eventCoordinator`; `heldRolesProvider` lists `organizer` exactly when the person is a Coordinator, so the space and route checks keep working; Provider draft asks for the clearance with Event coordinators; the Coordinator wizard sends non-Providers to the Provider path (new ARB string) (Luwijiiiiiiii, 2026-12-01).
  - Checks: API lint, validate, validate:rbac, build pass, no-DB unit tests pass; web type-check, lint (0 errors), validate pass, 13 related test files pass; mobile analyze no issues, format clean, isolation pass, full suite 2,107 passed. Web full suite: 189 of 192 files pass; `permissions.test.ts` fails on `staging` already (API has `rewards:manage` from RR-8 `7d320b2`, web doesn't), the other two pass alone (timeouts under load); web build not run locally (Luwijiiiiiiii, 2026-12-01).
  - Local dev DB unblocked: backup `C:\Users\USER\foxpassport-backup-2026-12-01.sql`; 19 seeded stamps given `seed-venue-aura-rooftop-lounge`; failed `20261126120000_venue_rule_constraints` marked rolled back; all migrations applied, including the 4 new ones (Luwijiiiiiiii, 2026-12-01).
  - Manual run against the local API: 33 of 34 checklist steps passed (payout split 650 / 200 + 150 confirmed); helper `~/fp-test.sh` signs in the seeded accounts (Luwijiiiiiiii, 2026-12-01).
  - Fixes from testing: API checks `whyCannotApply` before fields and uploads (a non-Provider Coordinator application is refused at once); investment and funding-request target ids accept seeded (non-UUID) ids; notifications carry `metadata.link` (owner: `/creator-dashboard/partnerships?tab=investments`, investor: `/republic/investments`) (Luwijiiiiiiii, 2026-12-01).
  - New web screens on Partnerships: "Investments to Review" (accept/decline), "Funding Requests" (Event Foxer posts and closes; Investor answers with a proposal), revenue-share field on the proposal form, wizard success message fixed. Web type-check, lint (0 errors), validate, build pass; related tests pass (Luwijiiiiiiii, 2026-12-01).
- **Next steps:**
  1. Find why `investor@example.com` can't sign in on the web: API sign-in works (200) and the failed-sign-in counters are 0; ask Luwijiiiiiiii for the exact error / console output, then fix.
  2. Luwijiiiiiiii runs the frontend checklist (owner consent, revenue share on proposals, funding requests, Coordinator checks).
  3. `/code-reviewer` in all three repos, then commit, push and open PRs to `staging` ("Closes #527" on the API PR; web and mobile reference it); PR descriptions list the extra scope (owner-consent and funding-request screens, revenue-share field, wizard message, application check order).
  4. Step 2 (later ticket): drop `organizer` from `RoleType`, the apply flow and admin screens once the new mobile build is out.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/527-coordinator-provider-specialty` (API stacked on `feat/537-api-flow-suggestions`; web and mobile from `origin/staging`), uncommitted changes in all three
- **PR mode:** `auto` (visibility: `ready`; inherits from the project README)
- **Issues:** `fox-passport-republic-api#527` (https://github.com/FORHU/fox-passport-republic-api/issues/527), board status `In progress`; part of api#537
- **Blockers and open questions:** `investor@example.com` can't sign in on the web (cause unknown yet). The Event Coordinator application now serves existing Providers only (the way they ask for the specialty with a clearance); confirm this with the team.
- **Last verified:** 2026-12-01

## Objective

Event Coordinator becomes a Provider Foxer with the `event_coordinators` specialty instead of
the `organizer` role, keeping every account, Appointment and history, without breaking app
versions already on phones.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

[architecture.md](../../deliverables/Luwijiiiiiiii/2026-12-01-coordinator-provider-specialty/architecture.md) ·
[deliverables.md](../../deliverables/Luwijiiiiiiii/2026-12-01-coordinator-provider-specialty/deliverables.md) ·
[diagrams.md](../../deliverables/Luwijiiiiiiii/2026-12-01-coordinator-provider-specialty/diagrams.md)

## Requirements

api#527 acceptance criteria; Partners Role Model proposal change 2 (option C).

## Acceptance criteria

- Appointments check the specialty, not the role; existing Coordinators keep their Appointments.
- Each existing Coordinator is a Provider with the specialty; no duplicate accounts; not every Provider gets it.
- The specialty needs a background clearance and admin review.
- Web and mobile show Coordinator screens from `isEventCoordinator`.

## Testing requirements

API five checks; web lint, validate, build, test; mobile format, analyze, isolation, test.

## Dependencies and open questions

Stacked on api#537's branch. Supplier lines recording the specialty: #527 follow-up.

## Implementation notes

`organizer` still grants nothing and stays in `RoleType` until step 2.

## QA outcomes

## Known limitations

A Provider who became a Coordinator after the change doesn't hold `organizer`, so app builds
older than this change don't show them the Coordinator space.

## Permanent documentation updated

API ADR 0005 (update note), `CONTEXT.md`.
