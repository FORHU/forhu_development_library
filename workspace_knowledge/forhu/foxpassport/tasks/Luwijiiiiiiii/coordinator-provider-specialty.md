---
title: Event Coordinator becomes a Provider specialty (api#527, phase 3 of api#537)
status: done
updated: 2026-12-02
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Event Coordinator becomes a Provider specialty (api#527, phase 3 of api#537)

## Status and resume point

- **State:** done: PRs api#564, app#454, mobile#567 open to `staging`, CI green, no conflicts; board `Dev - Done`; not merged (Luwijiiiiiiii, 2026-12-02)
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
  - `investor@example.com` signs in on the web again: lands on Creator Studio as "Provider Foxer +1" with Provider Console, Partner Foxer Hub and Foxers dashboards (Luwijiiiiiiii, 2026-12-02).
  - New web screens on Partnerships: "Investments to Review" (accept/decline), "Funding Requests" (Event Foxer posts and closes; Investor answers with a proposal), revenue-share field on the proposal form, wizard success message fixed. Web type-check, lint (0 errors), validate, build pass; related tests pass (Luwijiiiiiiii, 2026-12-01).
  - Full API suite against `foxpassportrepublic_test` (all migrations applied, incl. the 4 new ones) on `feat/527-coordinator-provider-specialty`: 3,518 of 3,519 tests pass, 256 of 257 files; the one failure (`password-policy.spec.ts`, "refuses sign-up without a special character") timed out at 15 s under full-suite load and passes alone (14/14); the new owner-consent, funding-request, partnership, payout-split and role-rule integration tests pass (Luwijiiiiiiii, 2026-12-02).
  - Review fixes: removing only the legacy `organizer` role in admin no longer ends a Provider-with-specialty's Appointments (Luwijiiiiiiii chose to keep them a Coordinator); mobile Coordinator wizard opens the Provider application with Event coordinators picked; tests added for both (Luwijiiiiiiii, 2026-12-02).
  - Committed, merged `origin/staging` (no conflicts), CI mirrored locally: API lint/validate/validate:rbac/build pass, tests 3,645/3,647 (2 brute-force auth tests timed out under load, pass alone 22/22); web lint 0 errors, validate, build pass, tests 1,437/1,439 (`permissions.test.ts` fails on staging too, skipped in CI; one timeout passes alone); mobile gen-l10n, format, analyze, isolation pass, tests 2,168/2,168. PRs: FORHU/fox-passport-republic-api#564 (Closes #527, part of #537), FORHU/fox-passport-republic-app#454, FORHU/fox-passport-republic-mobile#567; GitHub CI green on all three (Luwijiiiiiiii, 2026-12-02).
- **Next steps:**
  1. Wait for review and merge (owner merges; API first). On merge to `staging`, #527 closes itself; move it to `Merged at staging`.
  2. Step 2 (later ticket): drop `organizer` from `RoleType`, the apply flow and admin screens once the new mobile build is out.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: FORHU/forhu_development_library#191 to `staging`, CI green, not merged); `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/527-coordinator-provider-specialty`, pushed, clean
- **PR mode:** `auto` (visibility: `ready`; inherits from the project README)
- **Issues:** `fox-passport-republic-api#527` (https://github.com/FORHU/fox-passport-republic-api/issues/527), board status `Dev - Done` (2026-12-02); part of api#537
- **Blockers and open questions:** The Event Coordinator application now serves existing Providers only (the way they ask for the specialty with a clearance); confirm this with the team.
- **Last verified:** 2026-12-02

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
