---
title: Rank badges, rank-up sheet and Getting started checklist on mobile
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Rank badges, rank-up sheet and Getting started checklist on mobile

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board):** issue #327 moved to To QA and closed so QA can test it; the phone check and Next steps below are still open.
- **State:** merged into `staging` (mobile #349, #351, #352 and API #269, #277, #278, #279, 2026-11-09). Left: a check on a phone and the items under Next steps. (Issue #327 was closed on 2026-11-16 for QA, see the update above.)
- **Done so far:**
  - Linked mobile issue #327, assigned to eyyannnn and moved to `In progress` on board 29. (eyyannnn, 2026-11-09)
  - Branch `feat/rank-badges` created from `origin/staging` (`d61b673`). (eyyannnn, 2026-11-09)
  - Getting started checklist: `lib/shared/onboarding` (reads `GET /onboarding`, reports `POST /onboarding/:step`), the citizen tour asks the server first and reports when it closes (replay reports too), a Getting started card at the top of Home (Tour, Profile, ID, Booking, with rewards shown). Tests for the repository, the tour and the Home card. (eyyannnn, 2026-11-09)
  - Committed in two commits (`e4a3a26` badges, `e966fd4` checklist), pushed, PR [#349](https://github.com/FORHU/fox-passport-republic-mobile/pull/349) opened to `staging`. (eyyannnn, 2026-11-09)
  - Rank badge: `flutter_svg ^2.0.17` added, the nine SVGs copied to `assets/badges/`, `RankBadge` (`lib/shared/widgets/rank_badge.dart`) and `rankNumberForLevel` (`lib/core/utils/rank_ladder.dart`, a mirror of the server thresholds 1, 3, 5, 10, 15, 20, 30, 40, 50) with tests, including a test that all nine files parse. Shown on the Wallet page, `WalletRow` and `RoleProgress` (so every Foxer space and the Foxer Passport). The SVGs carry their own colours, so no tinting. (eyyannnn, 2026-11-09)
- **Next steps:**
  1. Check on a phone: reward and rank-up sheets, leaderboard, Achievements, rank badge on the Passport and Wallet, Getting started card; `flutter_svg` on Android and iOS.
  2. Unify the duplicated shared widgets (`RoundBackButton`, `PillChip`, `BoardChip`, rank helpers) if #351 and #352 left copies.
  3. Rank badge next to names on posts; provider space switcher and overview show role level and badges.
  4. Confirm with rmValdez the Pending hold's paid-attendance proxy (API #279).
  5. Needs decisions: Foxer score on list cards, Foxer Coins rules and spend catalogue, referral, streaks, Watch/Follow rewards, level recompute run, real redemption.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API clone on `staging`; mobile clone is on `feat/space-header-cleanup` (see [mobile UX polish](mobile-ux-polish.md)); task branches here are merged, kept on origin.
- **Issues:** `fox-passport-republic-mobile#327` (https://github.com/FORHU/fox-passport-republic-mobile/issues/327), board status `In progress`; API `fox-passport-republic-api#268` (https://github.com/FORHU/fox-passport-republic-api/issues/268), `In progress`.
- **Blockers and open questions:** mobile only, web app out of scope by decision (2026-11-09). Badge format: `flutter_svg` with the spec's SVGs (default) or PNGs at 24, 64 and 160 px. The Getting started checklist needs API #268 on `staging`. The reward sheet needs endpoints that return what they paid.
- **Last verified:** 2026-11-09 (all PRs merged with CI passing; gen-l10n, format, analyze, feature isolation and tests passed before merge; not seen on a phone).

## Objective

Show the nine rank badges and a rank-up moment in the mobile app, and the Getting started checklist, as `requirements/xp-and-coins.md` sections 3.4 and 5 describe, so XP and ranks are visible and the one-time rewards are discoverable.

## Affected repositories

- `fox-passport-republic-mobile`: widgets, assets, Home checklist, tour call.
- `fox-passport-republic-api`: only #268 (profile and ID rewards), which the checklist needs.

## Requirements

- **In scope:** the four next steps above, mobile only. See issue #327 for the acceptance criteria.
- **Out of scope:** the web app (`fox-passport-republic-app`, issues #220 and #221), referral rewards, the Pending hold for one-time Coins (needs rmValdez).
