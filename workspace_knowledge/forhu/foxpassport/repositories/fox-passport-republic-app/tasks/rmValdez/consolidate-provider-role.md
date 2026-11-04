---
title: Integrate Unified Provider Role in Web App
status: active
updated: 2026-11-04
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Integrate Unified Provider Role in Web App

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-app/tasks/rmValdez/consolidate-provider-role.md`.

## Status and resume point

- **State:** in progress (PR opened, awaiting CI / review)
- **Done so far:**
  - Issue [#215](https://github.com/FORHU/fox-passport-republic-app/issues/215) created and moved to `In progress` on Board #29. (rmValdez, 2026-11-04)
  - Task branch `feat/consolidate-provider-role` created from `origin/staging`. (rmValdez, 2026-11-04)
  - Added `providerFoxer` to `ROLE_TYPES`, `FOXER_ROLES`, and `ROLE_BADGE` in `src/shared/constants/roles.ts`.
  - Added `"providerFoxer"` to `RoleType` in `src/shared/auth/types.ts` and `src/features/role-application/hooks/useApplyRole.ts`.
  - Added `"providerFoxer"` to `CREATOR_ROLE_TYPES` in `src/shared/lib/dashboard-path.ts` and `BOOKING_PAYOUT_ROLES` in `FoxerEarningsClient.tsx`.
  - Added unified Provider role card to `src/shared/data/roleCatalog.ts` and default route target in `src/app/foxer/apply/page.tsx`.
  - Implemented unified Provider wizard in `src/features/role-application/components/FoxerApplicationClient.tsx` supporting multi-category equipment, service, and talent specializations, dynamic document requirements, and submission with `roleType: "providerFoxer"`.
  - Added Provider menu label and descriptions in `src/shared/components/layout/user-menu/types.ts`.
  - Added test coverage in `src/__tests__/auth/dashboardAccess.test.ts`.
  - Ran all 5 verification suites cleanly: `pnpm validate`, `pnpm type-check`, `pnpm lint`, `pnpm test` (84 files, 602 tests passing), and `pnpm build` (`next build --webpack`).
  - Pushed branch and opened PR [#216](https://github.com/FORHU/fox-passport-republic-app/pull/216) targeting `staging` (`Closes #215`).
- **Next steps:**
  1. Await CI checks and review on PR #216.
  2. Proceed to Item 2: Mobile Flutter app (`fox-passport-republic-mobile`) integration.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-app`: `feat/consolidate-provider-role` (PR #216 targeting `staging`)
- **Issues:** `fox-passport-republic-app#215` (https://github.com/FORHU/fox-passport-republic-app/issues/215), PR [#216](https://github.com/FORHU/fox-passport-republic-app/pull/216).
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-04

`done` means acceptance criteria are met and required verification was performed.

## Objective

Integrate the consolidated `providerFoxer` (publicly: "Provider") role into the web application, updating the role application catalog, onboarding flow, and dashboard/navigation guards while maintaining backward compatibility for legacy supply roles (`gearFoxer`, `serviceFoxer`, `performerFoxer`).

## Affected repositories

- `fox-passport-republic-app`: UI role catalog, application wizard, dashboard pathing, and role access hooks.

## Requirements

- **In scope:**
  - Add `providerFoxer` to `ROLE_TYPES`, `FOXER_ROLES`, and `ROLE_BADGE` in `src/shared/constants/roles.ts`.
  - Update `roleCatalog.ts` and role application wizard to offer unified Provider.
  - Update dashboard pathing and route authorization guards to recognize `providerFoxer`.
  - Preserve backward compatibility for existing profiles with legacy supply roles.
- **Out of scope:**
  - Backend API changes (completed and merged in PR #230).
  - Mobile Flutter app changes (Item 2).

## Acceptance criteria

- [x] `providerFoxer` is recognized in role constants and badge maps.
- [x] Role catalog displays Provider ("Gear, Talent & Entertainment Services") for application.
- [x] Users with `providerFoxer` are routed to the provider dashboard and pass role access guards.
- [x] All verification commands pass cleanly (`validate`, `lint`, `type-check`, `test`, `build`).

## Testing requirements

- `pnpm validate` (passed)
- `pnpm lint` (passed)
- `pnpm type-check` (passed)
- `pnpm test` (passed)
- `pnpm build` (passed)
