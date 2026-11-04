---
title: Integrate Unified Provider Role in Mobile App
status: active
updated: 2026-11-04
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Integrate Unified Provider Role in Mobile App

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/rmValdez/consolidate-provider-role.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Issue [#321](https://github.com/FORHU/fox-passport-republic-mobile/issues/321) created and moved to `In progress` on Board #29. (rmValdez, 2026-11-04)
  - Task branch `feat/consolidate-provider-role` created from `origin/staging`. (rmValdez, 2026-11-04)
- **Next steps:**
  1. Search for role models, enums, constants, ARB localization, and spaces in `lib/`.
  2. Add `providerFoxer` / "Provider" to role entities, space switcher, and role application catalog.
  3. Ensure backward compatibility for users holding legacy roles (`gearFoxer`, `serviceFoxer`, `performerFoxer`).
  4. Run proportional pre-completion verification (`flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation, `flutter test`).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-mobile`: `feat/consolidate-provider-role` (from `origin/staging`, working tree clean)
- **Issues:** `fox-passport-republic-mobile#321` (https://github.com/FORHU/fox-passport-republic-mobile/issues/321), board status `In progress` on Board #29.
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-04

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
  - Web App changes (completed and opened in PR #216).

## Acceptance criteria

- [ ] `providerFoxer` is recognized in role models and profile badges.
- [ ] Provider role application is available and submits `providerFoxer`.
- [ ] Provider space switcher recognizes `providerFoxer` holders.
- [ ] All proportional verification checks pass cleanly.

## Testing requirements

- `flutter gen-l10n`
- `dart format --output=none --set-exit-if-changed .`
- `flutter analyze`
- Feature isolation scan
- `flutter test`
