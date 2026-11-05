---
title: Integrate Unified Provider Role in Mobile App
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Integrate Unified Provider Role in Mobile App

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/rmValdez/consolidate-provider-role.md`.

## Status and resume point

- **State:** in progress (PR opened, awaiting CI / review)
- **Done so far:**
  - Issue [#321](https://github.com/FORHU/fox-passport-republic-mobile/issues/321) created and moved to `In progress` on Board #29. (rmValdez, 2026-11-04)
  - Task branch `feat/consolidate-provider-role` created from `origin/staging`. (rmValdez, 2026-11-04)
  - Added `messageRoleProvider` and `roleApplyProviderTypes` to `lib/l10n/app_en.arb` and generated localizations with `flutter gen-l10n`. (rmValdez, 2026-11-05)
  - Added `AppColors.roleProvider` (`#A9AFBB`) to `lib/theme/tokens/colors.dart`. (rmValdez, 2026-11-05)
  - Added unified Provider catalog entry in `lib/shared/roles/role_catalog.dart`. (rmValdez, 2026-11-05)
  - Registered `providerFoxer` in `_appliesInApp` across `onboarding_page.dart` and `role_application.dart`. (rmValdez, 2026-11-05)
  - Updated `RoleApplicationDraft` to support `providerFoxer` with combined asset/service types, business name validation, experience/portfolio options, and KYC document handling. (rmValdez, 2026-11-05)
  - Extended `AppSpace.gear` and `AppSpace.services` to admit `providerFoxer`, enabled cross-category listings in `ListingStudioPage`, and updated role space labels in `SpaceSwitcher` and `ProviderOverviewPage`. (rmValdez, 2026-11-05)
  - Added unit tests in `test/features/roles/role_application_test.dart` and `test/features/spaces/spaces_domain_test.dart` (55/55 passed). (rmValdez, 2026-11-05)
  - Ran verification checks: `flutter gen-l10n`, `dart format`, `flutter analyze` (0 errors / 0 warnings on modified files), and feature isolation check. (rmValdez, 2026-11-05)
  - Pushed branch and opened PR [#324](https://github.com/FORHU/fox-passport-republic-mobile/pull/324) targeting `staging` (`Closes #321`). (rmValdez, 2026-11-05)
- **Next steps:**
  1. Await CI checks and review on PR #324.
  2. When PR #324 is merged, close issue #321 and mark task done.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-mobile`: `feat/consolidate-provider-role` (PR #324 targeting `staging`)
- **Issues:** `fox-passport-republic-mobile#321` (https://github.com/FORHU/fox-passport-republic-mobile/issues/321), PR [#324](https://github.com/FORHU/fox-passport-republic-mobile/pull/324).
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-05

`done` means acceptance criteria are met and required verification was performed.

## Objective

Integrate the consolidated `providerFoxer` (publicly: "Provider") supply role into the mobile Flutter application (`fox-passport-republic-mobile`), enabling providers to apply, view badges, and navigate to provider spaces, while preserving backward compatibility for legacy supply roles.

## Affected repositories

- `fox-passport-republic-mobile`: Role models, role applications, space switcher, and localization.

## Requirements

- **In scope:**
  - Support `providerFoxer` in role models and constants.
  - Update role application catalog and forms for Provider.
  - Support Provider in space switcher and navigation.
  - Maintain backward compatibility for `gearFoxer`, `serviceFoxer`, and `performerFoxer`.
- **Out of scope:**
  - Backend API changes (completed and merged in PR #230).
  - Web App changes (completed and merged in PR #216).

## Acceptance criteria

- [x] `providerFoxer` is recognized in role models and profile badges.
- [x] Provider role application is available and submits `providerFoxer`.
- [x] Provider space switcher recognizes `providerFoxer` holders.
- [x] All proportional verification checks pass cleanly.

## Testing requirements

- `flutter gen-l10n` (passed)
- `dart format --output=none --set-exit-if-changed` (passed)
- `flutter analyze` (passed, 0 errors / 0 warnings on modified items)
- Feature isolation scan (passed)
- `flutter test` (passed, 55/55 passed)
