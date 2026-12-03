---
title: RR-5: Tokens, Paws, Foxer card and specialties on mobile (no XP)
status: archived
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# RR-5: Tokens, Paws, Foxer card and specialties on mobile (no XP)

## Status and resume point

- **Closed 2026-12-03 (eyyannnn):** done: every RR-5 PR is merged into `staging` (#395, #397, #400, #401, #432, #433); issue #373 is closed. Not done: QA's phone check of E1 and E2.
- **Update 2026-11-16 (board check):** mobile#432 and #433 are merged into `staging`, so every RR-5 PR is merged. Issue #373 moved to To QA and closed; what is left is the real-device check of E1 and E2, which is QA's. Mark this task done once QA has confirmed it.
- **Very next action (2026-11-13 checkpoint):** review and merge [mobile#432](https://github.com/FORHU/fox-passport-republic-mobile/pull/432) and [mobile#433](https://github.com/FORHU/fox-passport-republic-mobile/pull/433), both open and green. After that the only thing left on #373 is the real-device check of E1 and E2 (cannot be done from the session), then close #373 and mark this task done. Branches `feat/rr-5-leaderboard-specialty` and `fix/friendly-server-errors` are pushed; the mobile clone is on `fix/friendly-server-errors` with one old uncommitted change (`test/shared/widgets/achievements_row_test.dart`, line endings only, not mine).
- **Update 2026-11-13:** the E2 leftovers are in [mobile#432](https://github.com/FORHU/fox-passport-republic-mobile/pull/432) (CI green, open): the Providers leaderboard takes a specialty (the API now accepts `specialty`), with the specialty chips shared between search and the leaderboard, and the overall rating on the reviews overview is drawn as Paws. Foxer since, completed bookings and specialties on the Foxer card turned out to be done already (reputation panel and profile). Individual reviews and the write-review sheet keep their stars on purpose (one person's 1 to 5 rating, not a Foxer's Paws; say if that should change). Still open for #373: the real-device check. Separately, [mobile#433](https://github.com/FORHU/fox-passport-republic-mobile/pull/433) stops raw Dio and exception text reaching screens (a 500 showed a paragraph about `validateStatus` on the Account screen); it also covers the eight `ServerFailure(e.toString())` fallbacks in the repositories once the suite is green.
- **State:** in progress. E1 merged into `staging` as [mobile#395](https://github.com/FORHU/fox-passport-republic-mobile/pull/395). The Provider apply fix (at least one specialty, no cap) merged as [mobile#397](https://github.com/FORHU/fox-passport-republic-mobile/pull/397). The rest of E2 is built and open (2026-11-11), each with format, analyze and isolation scan clean and the full suite passing, none seen on a device:
  - [#400](https://github.com/FORHU/fox-passport-republic-mobile/pull/400) (`feat/rr-5-leaderboard-filters`, to `staging`): Paws on Foxer leaderboard rows ("4.8 · 32" or "New"), shared `PawsLabel`/`PawsRow`, entry model reads `paws`, `completedBookings`, `foxerSince`, `isVerified` (api#312). Role and city filters already existed.
  - [#401](https://github.com/FORHU/fox-passport-republic-mobile/pull/401) (`feat/rr-5-paws-screens`, stacked on #400): five paws on the Foxer profile; paw icon in search and home rows.
  - [#402](https://github.com/FORHU/fox-passport-republic-mobile/pull/402) (`feat/rr-5-specialties`, to `staging`): Provider apply form reads the catalog (`providerSpecialtiesProvider`), loading and retry states. Reads the catalog from [api#326](https://github.com/FORHU/fox-passport-republic-api/pull/326) (merged; api#324 was closed as a duplicate). Merged.
  - [#403](https://github.com/FORHU/fox-passport-republic-mobile/pull/403) (`feat/rr-5-specialties-profile-search`, stacked on #402): specialties in profile settings and a specialty chip filter on Foxer search.
  - **Not done:** leaderboard specialty filter (API accepts only `tab`, `role`, `city`); Foxer card extras Foxer since, bookings, specialties (the profile endpoint does not send them); stars still shown in the reviews section and the owner-only Foxer score card; web (RR-4) is not mine. Issue #373 stays open until these land.

- **Done so far:**
  - Started the task: read the repo rules (`AGENTS.md`), issue [mobile#373](https://github.com/FORHU/fox-passport-republic-mobile/issues/373) and the spec, checked the library-update gate (all acknowledged), moved the issue from To-Do to In progress on board #29. The API side is open for review: [api#308](https://github.com/FORHU/fox-passport-republic-api/pull/308) (RR-1: no XP, level or rank in reads) and [api#315](https://github.com/FORHU/fox-passport-republic-api/pull/315) (RR-3: specialties). (eyyannnn, 2026-11-11)
  - Mapped the code: 53 files under `lib/` mention XP, level or rank; 20 strings in `app_en.arb` say Coins; leaderboard, star-rating and specialty code listed below. (eyyannnn, 2026-11-11)
- **Next steps (current, 2026-11-11):**
  1. Done 2026-11-12: api#324 closed (superseded by api#326), mobile #400 to #403 merged. Next: step 2.
  2. Ask rmValdez or add on the API: `specialty` on the leaderboard, and Foxer since, bookings and specialties on the public Foxer profile. Then build the Foxer card extras and the leaderboard specialty filter.
  3. Real-device check of all of E1 and E2.
  4. Library: when everything merges, close #373 (merged to staging) and mark this task done.
- **Next steps (original plan, kept for history):**
  1. **E1** (due Tue 17), first PR (`Part of #373`): remove XP, level, rank and the citizen board, and rename Coins to Tokens.
     - Delete: `lib/core/utils/rank_info.dart`, `rank_ladder.dart`, `lib/features/rewards/domain/wallet_rank.dart`, `lib/shared/reward_moment/rank_up_sheet.dart`, and the rank badge widgets from the Nov 9 rank-badges work.
     - Strip XP bars, level chips and rank titles from: the passport pages, profile pages and citizen hero (`lib/shared/citizens/*`), the space More rows and overview header, wallet and rewards, the Home hero and Getting started card, and the reward sheet and moments.
     - Citizen leaderboard: remove `citizen_board.dart`, `citizens_view.dart` and the Citizens | Foxers switch in `leaderboard_page.dart`; keep the Foxer board.
     - Achievements (`features/gamification/*`): trim XP.
     - Strings: Coins to Tokens in `app_en.arb`, remove `{xp}` placeholders, run `flutter gen-l10n`.
     - Models must tolerate the API fields being absent (works before and after api#308 merges).
     - Tests: a no-"coin", XP, level or rank copy test; delete or adjust tests for removed screens.
  2. **E2** (due Wed 18), second PR (`Closes #373`): Paws replace stars (`foxer_reputation_panel`, `foxers_row`, `foxer_profile_page`, `reviews_section`, `search_page`, `ticket_card`), the Foxer card fields, Foxer leaderboard filters (role, city, specialty), specialties in the apply form (`role_application_*`, `role_catalog`), profile settings and search. Needs rmValdez's RR-2 (Paws fields) and api#315.
  3. The apply form needs the specialties field soon after api#315 merges: the API now refuses a Provider application with none.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/rr-5-specialties-profile-search` (checked out, clean, pushed); the other E2 branches are listed above and all pushed.
- **PR mode:** inherits from the project README (`auto`).
- **Issues:** `fox-passport-republic-mobile#373` (https://github.com/FORHU/fox-passport-republic-mobile/issues/373), board status `In progress`.
- **Blockers and open questions:**
  - E2 waits on RR-2 (Paws fields on the Foxer rows and profile) from rmValdez.
  - Whether the Foxer Score is shown to citizens anywhere today (`lib/shared/foxers/foxer_score.dart`): the spec says never; check in E2.
  - Not seen on a phone: all of this needs a real-device check.
- **Last verified:** 2026-11-11 (full suite 1553 passed on the last branch; analyze, format and isolation clean; not on a device).

## Objective

No XP, level, rank or citizen leaderboard anywhere in the app; Tokens instead of Coins; Foxers shown with Paws, a full Foxer card and specialties.

## Affected repositories

- `fox-passport-republic-mobile`: this task. Backend contracts: api#308 (RR-1), api#315 (RR-3), rmValdez's RR-2.

## Requirements

- **In scope:** the issue's scope. Visual reference: the Artifact canvas (Paws partial fill, Foxer profile, Foxer leaderboard, Settings).
- **Out of scope:** milestones, challenges, daily login, referrals and badges (Stage 2); the web app (RR-4); the QA API address.
- Rules from `AGENTS.md`: tokens from `lib/theme/tokens`, strings through ARB files, feature isolation (no cross-feature imports except `auth`), no try/catch in widgets, loading, error and empty states.

## Acceptance criteria

- No XP, level, rank or citizen leaderboard is visible anywhere.
- "Coins" no longer appears; "Tokens" does.
- The Foxer card shows Foxer since, Paws with review count, bookings, Verified and specialties, with "New" for fewer than 5 reviews.
- A Provider can't apply with no specialty.
- `dart format`, `flutter analyze` and `flutter test` pass.

## Testing requirements

`flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, the feature isolation scan, `flutter test` (full suite: this is substantial), plus layout stress tests for new or changed screens (320 and 360 px, 1x to 2x text), reported as passed, failed, pre-existing, skipped or blocked.

## Dependencies and open questions

See Blockers. The older record [tokens-paws-milestones](tokens-paws-milestones.md) is blocked and overlaps this one; fold it into this task once its design notes are used.

## Implementation notes

Pending: not yet implemented. Search before deleting: other features may import the rank utilities (feature isolation means they should only reach them via `lib/shared` or `lib/core`).

## QA outcomes

None yet.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
