---
title: Wire admin invitations flow into /admin/users and /accept-invite (ID-5)
status: done
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Wire admin invitations flow into /admin/users and /accept-invite (ID-5)

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-market-web/tasks/rmValdez/admin-invitations-ui.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Created issue `FORHU/mapanytime-market-web#106` on FORHU Project Board #32 (`In progress`) (rmValdez, 2026-11-10).
  - Created task branch `feat/admin-invitations-ui` from `origin/staging` in `active_workspace/mapanytime-market-web` (rmValdez, 2026-11-10).
  - Created Zod contracts and schemas in `src/features/adminInvites/contracts/adminInvite.contract.ts` (rmValdez, 2026-11-10).
  - Implemented typed API client in `src/features/adminInvites/api/adminInvite.client.ts` (`listAdminInvites`, `createAdminInvite`, `revokeAdminInvite`, `validateAdminInvite`, `acceptAdminInvite`) (rmValdez, 2026-11-10).
  - Built `InviteAdminModal.tsx` with role selection (`ADMIN`, `SUPER_ADMIN`, `SUPPORT_AGENT`, `DEVELOPER`), expiration selector, dialog focus trap, keyboard navigation, and error handling (rmValdez, 2026-11-10).
  - Built `AdminInvitesTable.tsx` with status filter tabs (`ALL`, `PENDING`, `ACCEPTED`, `REVOKED`, `EXPIRED`), search bar, status badges, and revoke confirmation dialog (rmValdez, 2026-11-10).
  - Integrated "Invite Admin" button and Staff Invitations tab into `src/app/admin/users/page.tsx` (rmValdez, 2026-11-10).
  - Implemented public onboarding card `AcceptInviteCard.tsx` and routes `src/app/accept-invite/page.tsx` and `src/app/admin/accept-invite/page.tsx` with token validation, password setup, and account activation (rmValdez, 2026-11-10).
  - Updated `src/app/admin/layout.tsx` to bypass `AdminAuthGate` and admin chrome for `/admin/accept-invite` onboarding (rmValdez, 2026-11-10).
  - Added unit test suite `src/features/adminInvites/__tests__/adminInvite.client.test.ts` (5 tests passing) (rmValdez, 2026-11-10).
  - Verified with `pnpm validate` (0 violations), `pnpm type-check` (0 errors), `pnpm lint` (0 warnings), `pnpm test` (39 suites, 374 tests passing), and static Next.js compilation (50/50 routes) (rmValdez, 2026-11-10).
  - Pushed to `origin feat/admin-invitations-ui` and opened [PR #107](https://github.com/FORHU/mapanytime-market-web/pull/107) targeting `staging` (`Closes #106`) (rmValdez, 2026-11-10).
  - Executed QA task `MA-1` (`mapanytime-market-web#108`): added comprehensive end-to-end component test suites in `InviteAdminModal.test.tsx` (4 tests), `AdminInvitesTable.test.tsx` (3 tests), and `AcceptInviteCard.test.tsx` (5 tests); full suite now passes 42 suites and 386 tests cleanly (commit `8070773`, pushed to PR #107) (rmValdez, 2026-11-10).
- **Next steps:**
  - Await code review and merge for PR #107.
  - Proceed to Wednesday deliverable: Financial Settlements and Agent Payouts Dashboard (`FIN-1`–`FIN-3`, `AGT-4`, issues `MA-2` through `MA-5`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-market-web`: `feat/admin-invitations-ui` (`8070773`, pushed; [PR #107](https://github.com/FORHU/mapanytime-market-web/pull/107) open to `staging`)
- **Issues:**
  - `mapanytime-market-web#106` (https://github.com/FORHU/mapanytime-market-web/issues/106), board status `In progress`, linked to PR #107 (`Closes #106`)
  - `mapanytime-market-web#108` (https://github.com/FORHU/mapanytime-market-web/issues/108), board status `In progress`, linked to PR #107 (`Closes #108`)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-10

## Objective

Provide a user-friendly UI for managing administrator onboarding (`ID-5`): allow administrators with `users.manage` permission to invite new staff members by email, track and revoke pending invitations from `/admin/users`, and allow invitees to securely activate their account and set their password on a dedicated `/accept-invite` onboarding page.

## Affected repositories

- `mapanytime-market-web`: Admin UI and public onboarding page.

## Requirements

- **In scope:**
  - Admin invitations API client (`getInvites`, `createInvite`, `revokeInvite`, `validateInvite`, `acceptInvite`).
  - `/admin/users` UI updates: "Invite Administrator" button and modal (email, role selection, optional expiration), and an "Invitations" table showing status badges (`PENDING`, `ACCEPTED`, `REVOKED`, `EXPIRED`) with revoke action.
  - `/accept-invite` public page: reads `token` query param, validates on mount, displays invited email and role, presents first name, last name, and password form, and redirects to login on success.
- **Out of scope:** Backend changes (`/v1/admin/invites` endpoints were completed and tested in `mapanytime-api` PR #179).

## Acceptance criteria

- Admins can dispatch an invitation with email, role, and expiration days.
- Pending invites appear in a dedicated section with revoke capability.
- Valid invite link allows the user to submit credentials and redirects to login.
- Invalid or expired tokens show clear, user-friendly error states.
- All checks (`lint`, `type-check`, `validate`, `test`, `build`) pass cleanly.

## Testing requirements

- Unit tests for API client and `/accept-invite` / user modal components.
- Standard suite: `pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`, `pnpm build`.
