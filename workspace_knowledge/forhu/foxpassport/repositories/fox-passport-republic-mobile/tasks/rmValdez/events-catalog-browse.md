---
title: FP-7b Events catalog reads packages (mobile#416)
status: done
updated: 2026-11-16
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FP-7b Events catalog reads packages (mobile#416)

## Status and resume point

- **State:** done
- **Done so far:**
  - Chose the mobile fix over porting API commit `1dbfea8`. The port's `Event.isPublic` would never be set by anything, so Events would still be empty. (rmValdez, 2026-11-16)
  - Created branch `fix/events-catalog-browse` from mobile `staging` `00aa97a`, moved #416 to `In progress`, and wrote the deliverables package. (rmValdez, 2026-11-16)
  - Implemented Phase 3, uncommitted. Events reads `eventsBrowse` (`city`, `q`, `maxPrice`) with no date or capacity filters, Home drops its date query and opens `eventDetail`, Search shows no date or capacity filter and no date sort for Events, and favorites use `event`. The Home heading is now "Events near you". Tests updated. (rmValdez, 2026-11-16)
  - Committed `521f4bd`, pushed, and opened [mobile#434](https://github.com/FORHU/fox-passport-republic-mobile/pull/434) to `staging` (`Closes #416`). CI `build_and_test` passed. Not merged. (rmValdez, 2026-11-16)
  - Built a debug APK from `521f4bd` against `https://dev.foxpassport.com/api/v1` (`.env.dev` `BASE_URL` changed for the build and restored): `active_workspace/fox-passport-republic-mobile/build/app/outputs/flutter-apk/app-debug.apk`. Phone not connected yet, so not installed. (rmValdez, 2026-11-16)
  - Checked the dev API the app now calls: `GET /event-templates/browse` returns 200 with 86 packages (2 pages of 50); `?city=Cebu City&q=birthday&maxPrice=50000` returns 3; `GET /event-templates/browse/<id>` returns 200 for a listed package and 404 for an unknown id. (rmValdez, 2026-11-16)
  - Device check passed on the Android emulator `Pixel_7_API_36` (SDK at `C:\Android\Sdk`, adb not on PATH) instead of the phone, with the same APK, logged in as seeded `gearfoxer@example.com` (password: api `SEED_PASSWORD` in `prisma/seeder/user.seeder.ts`). Events shows "86 EVENTS"; tapping "Fiesta Birthday Cebu 2" opens its detail (the "no price yet" banner is expected, since its seeded total is 0); the heart stored a favorite `type: event`, `targetId: seed-template-bulk-birthday-cebu-4`, and tapping again removed it. [Recorded on #434](https://github.com/FORHU/fox-passport-republic-mobile/pull/434#issuecomment-6908170854). (rmValdez, 2026-11-16)
  - #434 merged into mobile `staging` (`0514480`, 2026-11-16, by rmValdez). #416 closed (merged to staging), `Dev - Done`. FP-7 api#291: all linked bugs (#414, #426, #416) fixed and retested; [summary posted](https://github.com/FORHU/fox-passport-republic-api/issues/291#issuecomment-6909167907), closed, `Dev - Done`. (rmValdez, 2026-11-16)
- **Next steps:** none. Goes live with the next mobile `staging` to `main` release (manual).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/events-catalog-browse` (merged into `staging`, kept; working tree has a formatting-only change to `lib/l10n/generated/app_localizations.dart` from the APK build, not committed). Unused: api `fix/public-events-browse` (local only, no commits, from `staging` `d67f021`).
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README.
- **Issues:** `fox-passport-republic-mobile#416` (https://github.com/FORHU/fox-passport-republic-mobile/issues/416), closed (merged to staging), `Dev - Done`. Parent: `fox-passport-republic-api#291` (FP-7), closed, `Dev - Done`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-16

## Objective

Make the phone's Events catalog show what the web shows (published packages) instead of an empty list from a route that doesn't exist.

## Affected repositories

- `fox-passport-republic-mobile`: the catalog repository, the Home and Search Events views, and favorites.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-16-events-catalog-browse/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-16-events-catalog-browse/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-16-events-catalog-browse/diagrams.md)

## Requirements

- **In scope:** the Events path and parameters, removing date filters and sorting for Events, the tap destination, and the favorite type.
- **Out of scope:** the API port of `1dbfea8` (public booked events), Google/Facebook sign-in (Luigi), and Republic post links to booked events.

## Acceptance criteria

See [deliverables.md section 3](../../deliverables/rmValdez/2026-11-16-events-catalog-browse/deliverables.md#3-acceptance-criteria).

## Testing requirements

`dart format` check, `flutter analyze`, the feature-isolation scan, `flutter test`, and a check on the test phone.

## QA outcomes

2026-11-16, on `fix/events-catalog-browse`:

- `flutter gen-l10n`: passed. The generated files were then run through `dart format`, to match the committed style.
- `dart format --output=none --set-exit-if-changed .`: passed.
- `flutter analyze`: no issues in the touched files. 12 pre-existing infos remain in untouched files (`discarded_futures`, `unawaited_futures`, `cascade_invocations`).
- Feature-isolation scan: passed. No imports were added (one unused `intl` import was removed from `search_page.dart`).
- `flutter test` (full suite): passed, 1637 tests. This needed local `.env.dev` and `.env.prod` (gitignored), copied from `.env.example`.
- Test phone: pending.

## Known limitations

- The Home and Search date pickers (`hero_search`, `plan_sheet`) still pass a date to Search, which Events now ignores, since packages have no date.
- `ApiEndpoints.publicEventsBrowse`, `eventPublicVisibility` and the mock interceptor's `/events/browse` case are now unused by the catalog. They're left in place for a later cleanup.
