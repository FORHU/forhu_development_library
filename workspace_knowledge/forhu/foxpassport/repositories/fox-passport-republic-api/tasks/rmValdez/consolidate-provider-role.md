---
title: Consolidate Provider Role (gearFoxer, serviceFoxer, performerFoxer)
status: done
updated: 2026-11-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Consolidate Provider Role (gearFoxer, serviceFoxer, performerFoxer)

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/consolidate-provider-role.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Issue [#228](https://github.com/FORHU/fox-passport-republic-api/issues/228) created and moved to `In progress` on Board #29. (rmValdez, 2026-11-04)
  - Task branch `feat/consolidate-provider-role` created from `origin/staging`. (rmValdez, 2026-11-04)
  - Added `providerFoxer` to `RoleType` enum in `prisma/schema/common.prisma` and `UserPath` in `prisma/schema/passport.prisma`. (rmValdez, 2026-11-04)
  - Added `ProviderFoxerApplication` model and reverse relations in `prisma/schema/identity.prisma` and `platform.prisma`. (rmValdez, 2026-11-04)
  - Generated Prisma Client v7.9.1. (rmValdez, 2026-11-04)
  - Updated `ROLE_TYPE_GRANTS` in `src/types/permissions.ts` granting `providerFoxer` unified capabilities: `asset:manage`, `service:manage`, `performer:manage`, `payouts:onboard`, `bid:submit-asset`, `bid:submit-service`, `promotions:manage-own`. (rmValdez, 2026-11-04)
  - Updated `APPLICATION_MODEL_BY_ROLE` and application file mapping in `src/modules/role-request/role-request.service.ts` and `role-request.repository.ts`. (rmValdez, 2026-11-04)
  - Updated application validation and document upload in `src/modules/role-request/role-request.controller.ts`. (rmValdez, 2026-11-04)
  - Added `providerFoxer` perks and XP handling in `src/modules/passport/passport.service.ts` and `src/modules/feed/feed.service.ts`. (rmValdez, 2026-11-04)
  - Updated browse & search filters in `asset.repository.ts`, `service.repository.ts`, `search.repository.ts`, and `users.repository.ts` to include `providerFoxer` alongside legacy roles for 100% backward compatibility. (rmValdez, 2026-11-04)
  - Updated `bidding.service.ts` capability verification for both asset and service bids. (rmValdez, 2026-11-04)
  - Added test coverage in `tests/permissions.spec.ts` verifying unified provider permissions; all 110 tests passed. (rmValdez, 2026-11-04)
  - All 5 required verification commands passed (`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`). (rmValdez, 2026-11-04)
- **Next steps:** None (task completed). Follow-up: new legacy applications are retired in `tasks/rmValdez/retire-legacy-supply-roles.md` (api #273).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-api`: `feat/consolidate-provider-role` (from `origin/staging`)
- **Issues:** `fox-passport-republic-api#228` (https://github.com/FORHU/fox-passport-republic-api/issues/228), closed and merged to `staging`; delivered to `main` in #237 and #246 (the missing migration came in #244, BUG-26).
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-09

`done` means acceptance criteria are met and required verification was performed.

## Objective

Consolidate the fragmented supply-side marketplace roles (`gearFoxer`, `serviceFoxer`, `performerFoxer`) into a single unified `providerFoxer` role (publicly: "Provider") in the API schema, permissions engine, and role request flows.

## Affected repositories

- `fox-passport-republic-api`: schema, authorization permissions, role request DTOs and service logic.

## Requirements

- **In scope:**
  - Add `providerFoxer` to `RoleType` enum in `prisma/schema/` (and generate Prisma client).
  - Update `src/types/permissions.ts` to grant unified inventory management permissions to `providerFoxer`.
  - Maintain backward compatibility for users with legacy roles.
  - Update role application endpoints (`POST /role-requests/apply`).
- **Out of scope:**
  - Frontend web UI rewrites (handled in follow-up task by As3l).
  - Mobile app screen updates (handled in follow-up task by eyyannnn).

## Acceptance criteria

- [x] `providerFoxer` is recognized in `RoleType` enum and validation schemas.
- [x] Users holding `providerFoxer` pass permission gates for both Assets (`asset:manage`) and Services (`service:manage`).
- [x] Role application endpoints accept unified Provider applications.
- [x] API test suite passes with 0 regressions.

## Testing requirements

- `pnpm lint`
- `pnpm validate`
- `pnpm validate:rbac`
- `pnpm test`
- `pnpm build`

