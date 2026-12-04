---
title: Organizer migration (api#614)
status: active     # active until State is done, then archived
updated: 2026-12-04
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Organizer migration (api#614)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Decided by rmValdez (2026-12-04): no live data, so every `organizer` holder becomes `providerFoxer` + `event_coordinators` and loses `organizer`; api#608's rule unchanged; nothing deleted; enum value kept for web and mobile. Done without Luwijiiiiiiii (their api#527 work is merged; tracked under a new issue).
  - Issue [api#614](https://github.com/FORHU/fox-passport-republic-api/issues/614) created, board `In progress`; branch `fix/organizer-migration` from `origin/staging` (`39984bb`); [deliverables](../../deliverables/rmValdez/2026-12-04-organizer-migration/architecture.md) written.
  - Written (uncommitted on `fix/organizer-migration`): approval of an Event Coordinator application grants `providerFoxer` + `event_coordinators` and never `organizer` (`role-request.service.ts`); a second Event Coordinator application is refused only for an approved Coordinator (`whyCannotApply`, `RoleRequestRepo.findCoordinatorApproval`, `ALREADY_A_COORDINATOR`), so a legacy holder without an approved clearance can still apply; migration `20261204120000_organizer_to_provider` (holders get `providerFoxer` + specialty, then lose `organizer`; nothing deleted; idempotent). Admin side already refused assigning `organizer` and ends no appointment while Provider + specialty remain.
  - Found while building (recommended to rmValdez, awaiting the answer): the application's event kinds (`wedding`, `indoor`) keep the `organizer` tag instead of moving to `providerFoxer`, because the Provider profile editor treats every `providerFoxer` row as a Provider catalog specialty; see [architecture](../../deliverables/rmValdez/2026-12-04-organizer-migration/architecture.md) section 3. The issue text still says they move.
  - Tests: `organizer-migration.spec.ts` (10) and `organizer-migration.integration.test.ts` (7, runs the migration twice on the test database); related role tests pass (49). Checks: `validate`, `validate:rbac`, `lint` (0 errors, 6 warnings as on `staging`), `tsc`, `build` passed; full suite was running at the checkpoint.
- **Next steps:**
  1. rmValdez confirms the event kinds keep the `organizer` tag (or asks to move them, which needs a Provider-profile filter); correct the issue text to match.
  2. Read the full-suite result; `/code-reviewer`; commit, push, PR to `staging` (`Closes #614`).
  3. Before release: count `organizer` holders, `organizer`-tagged specialties and Organizer applications on the shared staging database; also the api#608 counts (earned `event_coordinators`, coordinators without an approved clearance, `event_coordinators` services).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/organizer-migration` (from `staging` `39984bb`; 3 changed, 3 new files, uncommitted, not pushed).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#614` (https://github.com/FORHU/fox-passport-republic-api/issues/614), board `In progress`. Refs api#527.
- **Blockers and open questions:** Before release, count `organizer` holders, `organizer`-tagged specialties and Organizer applications on the shared staging database.
- **Last verified:** 2026-12-04

## Objective

Stop granting the legacy `organizer` role and move every holder to Provider + Event coordinators, without weakening authorization or losing history.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-04-organizer-migration/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-04-organizer-migration/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-04-organizer-migration/diagrams.md)
