---
title: Remove Event Coordinator from Admin role assignment (api#463)
status: done
completed_at: 2026-11-24
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Remove Event Coordinator from Admin role assignment (api#463)

## Status and resume point

- **State:** done (checks and CI pass; merged to `staging`)
- **Done so far:**
  - Scope decided with rmValdez: Event Coordinator stays a live Provider role (applied for, with background clearance). It's removed from **admin assignment only** (rmValdez, 2026-11-24).
  - Branch `fix/admin-remove-event-coordinator` in API (`194a73a`) and web (`445e9df7`); api#463 moved from `QA Backlogs` to `In progress` (rmValdez, 2026-11-24).
  - API: `changeRoleTypes` refuses a newly added `organizer` (`not_admin_assignable`, audited). Web: no Event Coordinator button; an existing holder keeps it on save. Tests added in both repositories; all checks pass (rmValdez, 2026-11-24).
  - API `c531afe`, [api#470](https://github.com/FORHU/fox-passport-republic-api/pull/470); web `1c5dbcd0`, [app#421](https://github.com/FORHU/fox-passport-republic-app/pull/421). CI passing on both (rmValdez, 2026-11-24).
  - Both merged into `staging` 2026-11-24 (09:37 UTC); #463 closed (rmValdez, 2026-11-25).
- **Next steps:**
  1. Check by hand in the Admin page (not run): no Event Coordinator button, and an existing holder keeps the role on save. Reaches dev when `staging` is delivered to `main` (api#472, app#422, open 2026-11-25).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api` and `fox-passport-republic-app`: task branch `fix/admin-remove-event-coordinator` kept (merged).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#463` (https://github.com/FORHU/fox-passport-republic-api/issues/463), closed (merged to staging), board status `Merged at staging`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-25

## Objective

Admins can no longer hand out Event Coordinator from the Admin page. It comes only from an approved Event Coordinator application, and nothing changes for existing coordinators.

## Affected repositories

- `fox-passport-republic-api`: admin role-type assignment.
- `fox-passport-republic-app`: Admin page Platform roles buttons.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-24-admin-remove-event-coordinator/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-24-admin-remove-event-coordinator/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-24-admin-remove-event-coordinator/diagrams.md)

## Requirements

- **In scope:** the admin assign buttons; the admin role-types endpoint.
- **Out of scope:** retiring the role, applications, the Provider subsection, badges, mobile.

## Acceptance criteria

From api#463, as scoped above:

- Not shown in the Admin role types.
- Can't be newly assigned there, by the UI or the API.
- Existing holders are handled safely.
- The other role types still work.

## Testing requirements

`tests/role-assignment.spec.ts` (API) and `src/__tests__/admin/roleAssignment.test.tsx` (web); the 5 checks in each repository.

## Dependencies and open questions

None.

## Implementation notes

See [architecture.md](../../deliverables/rmValdez/2026-11-24-admin-remove-event-coordinator/architecture.md).

## QA outcomes

Run 2026-11-24:

- **API:**
  - `validate`, `validate:rbac`, `build`: passed.
  - `lint`: 0 errors.
  - `test`: 219 files, 3033 tests passed (against the local test database).
- **Web:**
  - `validate`, `type-check`, `build`: passed.
  - `lint`: 0 errors.
  - `test`: 1203/1204. The one failure was already there (`permissions.test.ts`, skipped in CI).
- Manual browser check: not run.

## Known limitations

- An admin can't remove Event Coordinator from someone in the UI (the API still allows it).

## Permanent documentation updated

Pending.
