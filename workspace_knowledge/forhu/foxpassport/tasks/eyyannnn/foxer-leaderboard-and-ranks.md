---
title: Rank display and the Foxer leaderboard (Most booked)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Rank display and the Foxer leaderboard (Most booked)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board):** mobile#348 is merged into `staging`; issue #347 moved to To QA and closed. API issues #257 and #259 (my leaderboard endpoints, PRs closed unmerged as superseded by rmValdez's) were moved to To QA and closed as completed, since the work is on `staging`. Phone check still left.
- **State:** in review. API #256 (`RankSvc`) and the mobile leaderboard screens (#344, #346) are merged. **API #258 and #261 (my leaderboard endpoints) were closed unmerged on 2026-11-06 as superseded**: `staging` already had a complete leaderboard from rmValdez (commit `cf05511`) at the same endpoints, and my files would have overwritten it. The merged screens had been built against my contract, not theirs, so mobile [#348](https://github.com/FORHU/fox-passport-republic-mobile/pull/348) (closes #347, CI was running) aligns them with the API on `staging` and adds the Top rated and Rising Foxer tabs. Not run against a live API or a phone.
- **Pull requests:**
  - API [#256](https://github.com/FORHU/fox-passport-republic-api/pull/256) `RankSvc` and a rank on each passport path: merged. Refs #240.
  - API #258 and #261: closed, not merged (superseded; branches kept).
  - mobile [#344](https://github.com/FORHU/fox-passport-republic-mobile/pull/344) Foxer leaderboard screen and [#346](https://github.com/FORHU/fox-passport-republic-mobile/pull/346) Citizens | Foxers switch with a Leaderboard row on the citizen Passport: merged.
  - mobile [#348](https://github.com/FORHU/fox-passport-republic-mobile/pull/348) contract fix: open.
- **Done so far (eyyannnn, 2026-11-06):**
  - Decided with the user: no new bottom tab for leaderboards; one shared screen, entered by a row in each space's More tab and by a row on the citizen Passport.
  - `RankSvc`: the nine-rank ladder as one table; `RewardService.calculateRank` answers from it; `/passport/me` and `/passport/:userId` carry a `rank` per path. `staging` also has rmValdez's `RANK_THRESHOLDS` (it pays rank-up Coins); a test in `tests/rank.spec.ts` fails if the two tables disagree.
  - Mobile screens: Citizens | Foxers switch, role chips, city filter, pinned own place, loading, empty and error states, and a no-city message with an Edit profile button.
  - Merge of `staging` into the stacked API branches kept both sides of every conflict; the leaderboard files were a true collision (see State), not a merge artifact.
- **Next steps:**
  1. Mobile #348 is merged into `staging` (2026-11-09, checked 2026-11-11). Close API #257 and #259 (their work was delivered by rmValdez's commit) if asked, and close mobile #347 and move it to done if it is still open.
  2. Try the leaderboards and the Passport row on a phone with the API on `staging`.
  3. Rank badge widget and rank-up sheet (mobile #327), after checking that the app renders SVG.
  4. Foxer Score on Foxer cards, profiles and reviews, and an Achievements screen: the API exists on `staging`, the mobile screens do not.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/rank-service` (merged), `feat/foxer-leaderboard` and `feat/citizen-leaderboard` (pushed, PRs closed, kept); mobile: `fix/leaderboard-api-contract` (#348), `feat/foxer-leaderboard-screen` and `feat/citizen-leaderboard-screen` (merged); all clean.
- **Issues:** mobile #343, #345 closed (merged to staging); mobile #347 `In progress` (#348); API #257 and #259 still open (mine, superseded); API #240 and mobile #327 stay open.
- **Blockers and open questions:**
  - Observations for rmValdez, not changed by me: a caller outside the top 50 gets `position = entries.length + 1`; positions are list indexes so ties do not share one; the citizen `season` month uses server local time, not Manila.
  - Month-end leaderboard prizes: amounts are still an open decision (spec section 13, item 6). Bookings between linked accounts are not excluded (the data has no such link).
- **Last verified:** 2026-11-06 (mobile 1388/1388 on #348, format, analyze and the isolation check clean; API suites passed before the stacked branches were closed).

## Objective

Let people see their rank everywhere it belongs, and compete: a Foxer leaderboard by role and city, ranked by completed bookings this month.

## Affected repositories

- `fox-passport-republic-api`: `RankSvc`, the passport rank field, `/leaderboard/foxers`.
- `fox-passport-republic-mobile`: Foxer Passport, the leaderboard screen and its entry rows.

## Requirements

- **In scope:** the ladder in one place, rank on the passport, the Foxer Most booked board, its mobile screen.
- **Out of scope:** the Foxer Score and its tabs, the citizen leaderboard, month-end prizes, rank badge artwork, ignoring linked accounts.

## Acceptance criteria

- One ladder serves every rank name; the passport carries a rank per path.
- The board ranks by completed bookings this month in Manila time, never sends counts, pins the caller.
- The screen opens from every Foxer space and handles loading, empty and error.
- Format, analyze, lint, validate, build, the isolation check and the full test runs pass.

## Testing requirements

Unit and route tests against the test database (API); model, repository, page and More-row tests (mobile); the full suites.
