---
title: RR-7 mobile: Daily login card and modals on Home
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# RR-7 mobile: Daily login card and modals on Home

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board):** mobile#425 is merged into `staging`; issue #424 moved to To QA and closed. Not checked end to end on a device.
- **Update 2026-11-13:** #425 is merged to `staging`. Two follow-ups are merged too: [mobile#429](https://github.com/FORHU/fox-passport-republic-mobile/pull/429) removes the redundant "Not now" button from the sheet (the corner close stays) and adds the `no_attended_booking` block message (daily login unlocks after a paid booking is attended this month), and [mobile#430](https://github.com/FORHU/fox-passport-republic-mobile/pull/430) turns a 404 from `/milestones/me` into the empty state until RR-6 ships (remove that branch once api#350 is deployed). The week now shows a ramp (15, 25, ... 75), not a flat +15, because the API sends the cycle. Still not checked on a device.
- **State:** built and in review, not checked end to end on a device (the card was seen working once on a device in its first version: claim paid 15, chip 410 to 425; the compact card, its new position and both modals have not been seen). [mobile#425](https://github.com/FORHU/fox-passport-republic-mobile/pull/425) open to `staging` (`Closes #424`). Not merged. CI `build_and_test` was still running on the latest push (the first version passed). Needs api#341 merged and its migration applied; until then the endpoint does not exist and the card hides itself.
- **Issue:** [mobile#424](https://github.com/FORHU/fox-passport-republic-mobile/issues/424), board In progress, Size M. API side: [api#302](https://github.com/FORHU/fox-passport-republic-api/issues/302), PR [api#341](https://github.com/FORHU/fox-passport-republic-api/pull/341).
- **Branch:** mobile `feat/home-daily-login` (from `origin/staging`, pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** auto (PR to `staging`, never merged by me).
- **Built:**
  - `DailyLoginCard` on Home, one slim row (coin, "Daily login" over "+15 Tokens" and the streak, a small Claim button), under the search bar and the kind chips so search stays first and the card never jumps after a claim. Claimed reads "Claimed today" with a check; a plain reason replaces the button for an unverified email or the monthly limit; it takes no room while loading, unreachable or the rule off. It lives in `shared/widgets` so Home does not import the rewards feature.
  - Modals (`daily_login_dialog.dart`): claiming opens "CLAIMED, Day N done", the new balance with a "+N Tokens" chip, Done; tapping the card opens "Day N of 7" with the week drawn out (done days checked, today the lime fox, days to come numbered, day 7 the coin), Claim and Not now. "Day 7 pays +N." only when day 7 pays more; no week when the server sends no cycle.
  - Model and repository: `DailyLoginStatus` (with `cycleDay`, `cycle`, `nextAmount`), `DailyLoginClaim`, `rewardsRepository.dailyLogin()` and `claimDailyLogin()`, `dailyLoginProvider`.
- **Decisions:** no first-open popup (the always-visible card replaces it, and a popup would collide with the first-run tour); the flat amount from the spec, not the blueprint's +5 and +20 (the owner said the minimum is 15 Tokens starting), so the week shows +15 every day until the owner sets a day 7 bonus. The blueprint's daily login boards are out of date against this.
- **Checks:** format clean, analyze 0 issues, no cross-feature imports, full suite 1601 passed (26 in `daily_login_card_test.dart`, 2 in `home_page_test.dart`). Two bugs found by the tests and fixed: the card button kept spinning behind the modal, and the modal did not load the balance when opened on a claimed day.
- **Not done:** device check of the compact card and the modals; a narrow 320 px check of the modal; the card does not refresh if the app stays open past Manila midnight until Home is shown again.
- **Next steps:** review and merge api#341 (and apply `pnpm prisma migrate deploy`), then #425; device check of claim, both modals, the position and the hidden states.
- **Last verified:** 2026-11-12: format, analyze, isolation scan, full suite pass.
