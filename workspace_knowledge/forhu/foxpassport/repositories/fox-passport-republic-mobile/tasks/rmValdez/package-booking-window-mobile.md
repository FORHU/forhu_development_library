---
title: Show when a package opens for booking, mobile (mobile#646)
status: archived
updated: 2026-12-11
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Show when a package opens for booking, mobile (mobile#646)

## Status and resume point

- **State:** done (PR mobile#647 merged to `staging` 2026-12-11 as `85048a61`; issue mobile#646 closed, board `Dev - Done`) (rmValdez, 2026-12-11)
- **IDE:** Claude Code (own task, follow-up of api#675).
- **Done so far:**
  - Issue created after the owner's review; board `To-Do` (rmValdez, 2026-12-11).
  - Worktree `active_workspace/_wt-mob-646`, branch `feat/package-booking-window` from `staging` `b90c41d`, commit `ef50285` (rmValdez, 2026-12-11):
    - `EventPackage` reads `priorityOpenAt` / `publicOpenAt` (`GET /event-templates/browse/:id` returns both on `staging`) and `bookingOpening(...)` mirrors the API rule.
    - `UserEntity.isIdentityVerified` from `/profile`'s `identityVerifiedAt` (kept by `toJson`).
    - Package page: notice and Book disabled until open for the viewer; 4 strings in `app_en.arb`.
    - No retired Early Bird / Priority Access perks exist on mobile (checked on `staging`).
  - Checks on `ef50285`: gen-l10n, format, analyze (0 errors/warnings; 18 infos already on `staging`), feature isolation (only `auth`), `flutter test` 2402 passed. `event_flow_test` now gives the page a signed-in user (the page reads it). New tests in `test/features/event/booking_window_test.dart` and a stale-refusal test.
  - Local only: `.env.dev` / `.env.prod` copied (git-ignored) from the main clone so tests build.
  - [PR mobile#647](https://github.com/FORHU/fox-passport-republic-mobile/pull/647) to `staging` (`Closes #646`), not merged; CI `build_and_test` passed (7m44s) (rmValdez, 2026-12-11).
- **Next steps:**
  1. Owner reviews and merges PR mobile#647.
  2. After a build with it: check a package with both dates as a verified and an unverified Citizen.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/package-booking-window` (`ef50285`, pushed, clean) in `active_workspace/_wt-mob-646`.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#646` (https://github.com/FORHU/fox-passport-republic-mobile/issues/646), board `In progress`. Follows api#675; web counterpart app#538.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-11

## Objective

Citizens see on a package's page when booking opens for them (priority for verified IDs, then public), with Book held back until then. The API remains the authority.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

Design and rules: [api#675 deliverables](../../../../deliverables/rmValdez/2026-12-11-priority-booking-window/architecture.md).
