# Architecture: Remove Event Coordinator from Admin Role Assignment (api#463)

## Decision (rmValdez, 2026-11-24)

Event Coordinator (`RoleType.organizer`) stays a live role. It's a Provider Foxer who applies to run an event when its Event Foxer is absent. Since app#396 it has been shown as a Provider subsection, and it's granted by approving that application, which includes a background clearance. It's **not** something an admin hands out from the Admin page, so it's removed **from admin role assignment only**. Applications, the Provider subsection, existing holders and their badges are unchanged.

## Current state

- Admin → user row → **Assign Roles → Platform roles** shows Venue Foxer, Event Foxer, Provider Foxer, Investor and **Event Coordinator** (`RoleAssignmentControls.tsx`, `ROLE_TYPES.map`).
- `PATCH /admin/users/:id/role-types` (`RoleAssignmentSvc.changeRoleTypes`) accepts any `RoleType`, `organizer` included.

## Change

- **API:** `changeRoleTypes` refuses to *newly add* `organizer` (400, reason `not_admin_assignable`, recorded in the audit log like the other refusals).
  - Keeping it for someone who already holds it is allowed, as is removing it.
  - Removing it still ends their Organizer appointments (ADR 0005).
- **Web:** the Platform roles buttons leave out `organizer` (`ASSIGNABLE_ROLE_TYPES`). The component's state still carries an existing `organizer`, so applying other changes doesn't strip it. The badges showing a user's current roles are unchanged.

## Collision analysis

- **Role applications** (`role-request` approval pushes `organizer`): unaffected, because they don't go through `changeRoleTypes`.
- **Mobile:** has no admin role assignment.
- **Schema and data:** no change.

## Known limitation

An admin can no longer remove Event Coordinator from someone in the UI, because the button is hidden. The API still allows it. If that's needed, the button can be shown only to current holders, for removal.
