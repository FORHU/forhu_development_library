# Deliverables: Remove Event Coordinator from Admin Role Assignment (api#463)

Branch `fix/admin-remove-event-coordinator` in `fox-passport-republic-api` and `fox-passport-republic-app`.

## Phase 1: API
- [x] `RoleAssignmentSvc.changeRoleTypes` refuses a newly added `organizer` (`not_admin_assignable`, audited).
- [x] Tests: refused and audited; kept when already held; removable (ends appointments).

## Phase 2: Web
- [x] `RoleAssignmentControls`: no Event Coordinator button; an existing `organizer` is kept on save.
- [x] Tests: the button is absent; an existing holder keeps the role when other roles change.

## Phase 3: Checks and PRs
- [x] API: `validate`, `validate:rbac`, `lint`, `test`, `build`. Web: `validate`, `type-check`, `lint`, `test`, `build`.
- [ ] PRs to `staging` (`Closes #463`).
