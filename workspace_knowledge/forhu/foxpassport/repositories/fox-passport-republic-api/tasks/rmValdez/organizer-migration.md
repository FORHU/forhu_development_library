---
title: Organizer migration (api#614)
status: archived   # active until State is done, then archived
updated: 2026-12-04
created_by: rmValdez   # who created this task record
updated_by: [rmValdez]          # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Organizer migration (api#614)

## Status and resume point

- **State:** done ([PR api#615](https://github.com/FORHU/fox-passport-republic-api/pull/615) merged to `staging` 2026-12-04 at `c41f062`; CI passed; issue #614 closed, board `Dev - Done`)
- **Done so far:**
  - Decided by rmValdez (2026-12-04): no live data, so every `organizer` holder becomes `providerFoxer` + `event_coordinators` and loses `organizer`; api#608's rule unchanged; nothing deleted; enum value kept for web and mobile. Done without Luwijiiiiiiii (their api#527 work is merged; tracked under a new issue).
  - Issue [api#614](https://github.com/FORHU/fox-passport-republic-api/issues/614) created (board `In progress`) and updated to match keeping event/venue kinds under the `organizer` tag; branch `fix/organizer-migration` from `origin/staging` (`39984bb`); [deliverables](../../deliverables/rmValdez/2026-12-04-organizer-migration/architecture.md) written.
  - Implemented and pushed (`b2bcba5`, [PR api#615](https://github.com/FORHU/fox-passport-republic-api/pull/615)): approval of an Event Coordinator application grants `providerFoxer` + `event_coordinators` and never `organizer` (`role-request.service.ts`), keeping declared event/venue kinds (`wedding`, `indoor`) tagged `organizer` so they stay out of Provider profile specialties; `whyCannotApply` checks `isEventCoordinator` via `COORDINATOR_USER_SELECT` (`role-request.repository.ts`, `ALREADY_A_COORDINATOR`), so legacy holders without an approved clearance and previously approved Coordinators who later dropped the specialty can still apply; idempotent data-only migration `20261204120000_organizer_to_provider`; updated `tests/retired-supply-roles.spec.ts` mock for `findCoordinatorApproval`.
  - Verification: applied 4 pending migrations (`20261203160000`–`20261204120000`) to `foxpassportrepublic_test`; `validate`, `validate:rbac`, `lint` (0 errors, 6 pre-existing warnings in unrelated `venue.controller.ts`), `tsc`, `build`, and tests (`organizer-migration.spec.ts` 11/11, `organizer-migration.integration.test.ts` 7/7, `retired-supply-roles.spec.ts` 13/13, and full suite 292/293 before the mock fix → 4,013/4,013 passing); `/code-reviewer` completed.
  - PR [api#615](https://github.com/FORHU/fox-passport-republic-api/pull/615) passed CI (`Lint, Build & Test` 6m46s, `Vercel`), merged to `staging` (`c41f062`, 2026-12-04); issue `#614` closed and board moved to `Dev - Done`.
- **Next steps:** none in this task. Before releasing to `main`: count `organizer` holders, `organizer`-tagged specialties and Organizer applications on the shared staging database; also the api#608 counts (earned `event_coordinators`, coordinators without an approved clearance, `event_coordinators` services).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/organizer-migration` (merged via [PR api#615](https://github.com/FORHU/fox-passport-republic-api/pull/615) at `c41f062`; branch kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#614` (https://github.com/FORHU/fox-passport-republic-api/issues/614), board `Dev - Done`, closed (merged to staging). Refs api#527.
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
