---
title: Role authorization gaps (become-host, approved Event Coordinators, match-request roles, admin reason)
status: active     # active until State is done, then archived
updated: 2026-12-04
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Role authorization gaps

## Status and resume point

- **State:** in progress (verified; [PR api#613](https://github.com/FORHU/fox-passport-republic-api/pull/613) open to `staging`, CI running, waiting for review. Not merged.)
- **Done so far:**
  - Read-only audit and decisions recorded in [provider role hierarchy audit](../../../../deliverables/rmValdez/2026-12-04-provider-role-hierarchy/architecture.md) (rmValdez, 2026-12-04).
  - Issues created: api#608 (this task), app#476 (admin reason required in UI), api#609 (admin payout hold) (rmValdez, 2026-12-04).
  - Task started: `fix/role-authorization-gaps` from `origin/staging` (`5c59769`); api#608 moved to `In progress`; deliverables package written (rmValdez, 2026-12-04).
  - Implemented (rmValdez's decisions S1, S2, S3, S5): `become-host` route, `UsersSvc.becomeHost` and `UsersRepo.addRoleType` removed; match requests: only Citizens send (`systemRole` user, no supply role), only Event Foxers receive, read from the stored accounts (`utils/match-request-roles.ts`); `isEventCoordinator` now needs the specialty and an approved organizer application, or an approved Provider application naming `event_coordinators`, whose clearance file was uploaded by the applicant and isn't deleted (`hasApprovedCoordinatorClearance`); applied to organizer search, invite/accept, and Event coordinators service create/edit (off-market moves always allowed); the specialty can't be earned. Existing appointments untouched: role removal keeps the specialty-only test (`holdsCoordinatorSpecialty`), profile flag unchanged. Admin role changes take an optional `reason` (trimmed, max 500, `adminReason` in the audit, omitted when blank). Seed: `coordinator@example.com`, an approved coordinator built as a real approval leaves it (`prisma/seeder/coordinator.seeder.ts`) (rmValdez, 2026-12-04).
  - Tests: 7 new files, 6 updated (S3: revenue share still paid after Investor removal). Merged `origin/staging` (Luwijiiiiiiii's PRs, no conflict with this work).
  - Checks on the final code (2026-12-04): `validate` passed, `validate:rbac` passed, `lint` passed (0 errors, 6 warnings same as `staging`), `tsc` passed, `build` passed, `test` passed (289 files, 3,960 tests).
  - Real-session checks, local API and database (2026-12-04): 24/24 API checks (every sender and recipient role, become-host 404 with a control route, admin reason in `audit_logs`, unapproved coordinator refused in search and listing); positive path through the real flow (sign-up, clearance upload, Provider application with the specialty, admin approval, then search and listing allowed), 3/3; seeded coordinator passes the same checks. Web (localhost:6001): Team page offers only approved coordinators, shows the new refusal on an email invite, invitation to the approved one created; admin console role changes work without a reason, and the coordinator's invitation survived them, 5/5. The web has no Event coordinators service category, so that rule only shows through the API and mobile.
  - Commit `b447dc8` (32 files), pushed; [PR api#613](https://github.com/FORHU/fox-passport-republic-api/pull/613) to `staging` (`Closes #608`). The remote branch had been published earlier from this machine without our work (VS Code); the push was a fast-forward.
- **Next steps:**
  1. Confirm CI on api#613 passes; then review and merge (manual).
  2. Before releasing to `main`: staging database audit (below) and a remediation plan; existing coordinators without an approved clearance submit the Event Coordinator application. Never revoke existing appointments automatically.
  3. After merge: start web app#445 (match requests), then the Organizer migration (api#527, with Luwijiiiiiiii).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/role-authorization-gaps` (pushed at `b447dc8`, clean, PR api#613).
- **Local test data (local database only):** `coordinator@example.com` (seeded, approved), `e2e-coordinator-608@example.com` (approved through the real flow, invited by host@ as organizer), a place "api608 e2e home" for user@; passwords `Password123!`.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#608` (https://github.com/FORHU/fox-passport-republic-api/issues/608), board `In progress`. Epic api#517. Related, out of scope: `fox-passport-republic-app#482` (https://github.com/FORHU/fox-passport-republic-app/issues/482), the admin role panel keeps the old roles after a save until reload; found while testing, board `To-Do`.
- **Blockers and open questions:** Before release, someone with staging database credentials must count earned `event_coordinators` rows, coordinator rows without an approved application + clearance, and services in `event_coordinators`.
- **Last verified:** 2026-12-04

## Objective

Close the authorization gaps found by the 2026-12-04 audit so the API, not the apps, enforces who may become an Event Foxer, who may coordinate events, and who may send and receive match requests.

## Affected repositories

- `fox-passport-republic-api`: routes, services, repositories, tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-04-role-authorization-gaps/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-04-role-authorization-gaps/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-04-role-authorization-gaps/diagrams.md)

## Requirements

[api#608](https://github.com/FORHU/fox-passport-republic-api/issues/608); requirements 13a and 13b in [places-match-requests-stamps.md](../../../../requirements/places-match-requests-stamps.md).

- **In scope:** S1, S5, match-request roles, optional admin reason, tests (incl. S3 behaviour kept).
- **Out of scope:** legacy `/v1/matches`, Organizer migration, rewards, payout hold (api#609), required admin reason (app#476, then API).

## Acceptance criteria

As in api#608.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` (run from the uppercase `C:\` path), `pnpm build`.

## Dependencies and open questions

- api#527 (Luwijiiiiiiii) touches `isEventCoordinator`: mention in the PR.
- Existing coordinators without an approved application + clearance: handling decided after the staging count.

## Implementation notes

## QA outcomes

## Known limitations

## Permanent documentation updated
