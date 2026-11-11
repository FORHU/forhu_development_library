---
title: RR-5: Tokens, Paws, Foxer card and specialties on mobile (no XP)
status: active
updated: 2026-11-11
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# RR-5: Tokens, Paws, Foxer card and specialties on mobile (no XP)

## Status and resume point

- **State:** in progress. E1 (Tokens, no XP, level, rank or Citizens board) is done and in review as [mobile#395](https://github.com/FORHU/fox-passport-republic-mobile/pull/395) (`Part of #373`): full suite 1540 passed, analyze, format and the isolation scan clean, CI running. E2 (Paws, Foxer card, leaderboard filters, specialties in apply, profile and search) not started; the API side (api#308, api#315) is merged into `staging`, RR-2 (Paws fields) is rmValdez's.
- **Done so far:**
  - Started the task: read the repo rules (`AGENTS.md`), issue [mobile#373](https://github.com/FORHU/fox-passport-republic-mobile/issues/373) and the spec, checked the library-update gate (all acknowledged), moved the issue from To-Do to In progress on board #29. The API side is open for review: [api#308](https://github.com/FORHU/fox-passport-republic-api/pull/308) (RR-1: no XP, level or rank in reads) and [api#315](https://github.com/FORHU/fox-passport-republic-api/pull/315) (RR-3: specialties). (eyyannnn, 2026-11-11)
  - Mapped the code: 53 files under `lib/` mention XP, level or rank; 20 strings in `app_en.arb` say Coins; leaderboard, star-rating and specialty code listed below. (eyyannnn, 2026-11-11)
- **Next steps:**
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
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/rr-5-tokens-no-xp` (from `origin/staging` `b032e05`, clean, not pushed).
- **PR mode:** inherits from the project README (`auto`).
- **Issues:** `fox-passport-republic-mobile#373` (https://github.com/FORHU/fox-passport-republic-mobile/issues/373), board status `In progress`.
- **Blockers and open questions:**
  - E2 waits on RR-2 (Paws fields on the Foxer rows and profile) from rmValdez.
  - Whether the Foxer Score is shown to citizens anywhere today (`lib/shared/foxers/foxer_score.dart`): the spec says never; check in E2.
  - Not seen on a phone: all of this needs a real-device check.
- **Last verified:** 2026-11-11 (branch created; nothing run).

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
