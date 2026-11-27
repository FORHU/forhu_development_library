---
title: RR-6 mobile: Challenges screen and Achievements restyle
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# RR-6 mobile: Challenges screen and Achievements restyle

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board):** mobile#423 is merged into `staging`; issues #421 and #422 moved to To QA and closed. Not checked on a device.
- **State:** built and in review, not checked on a device. [mobile#423](https://github.com/FORHU/fox-passport-republic-mobile/pull/423) open to `staging` (`Closes #421`, `Closes #422`), CI `build_and_test` passed. Not merged. It includes the commit of #420, so merge #420 first.
- **Issues:** [mobile#421](https://github.com/FORHU/fox-passport-republic-mobile/issues/421) (Achievements restyle, board In progress, Size S) and [mobile#422](https://github.com/FORHU/fox-passport-republic-mobile/issues/422) (Challenges screen, board In progress, Size S). API side: [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301).
- **Branch:** mobile `feat/challenges-achievements-design`, branched from `feat/citizen-milestones-screens` (not `staging`) because it uses the badge and model code of #420; the PR targets `staging`. Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** auto (PR to `staging`, never merged by me).
- **Built:**
  - Challenges: `challenges_page.dart` over the `challenges` list of `GET /milestones/me` (Book today, Weekly regular, Monthly explorer, Monthly champion): "Week · 1 of 3 bookings", lime progress bar, Done when finished, the note "Tokens stay pending until the bookings are attended"; a Challenges row on Passport under Milestones; the Token chip is hidden while the amount is 0.
  - Achievements: violet to lime, tiers drawn as badge shapes (circle, ringed circle, hexagon for tiers 1 to 3, in earned, next and locked states), the three filters on one row (a `PillChip` fills the width it is given, so in a `Wrap` each took a line).
- **Checks:** format clean, analyze 0 issues, no cross-feature imports, full suite 1601 passed (`challenges_test.dart` 10 new; 2 added to `achievements_test.dart`).
- **Not done:** device check; the blueprint's Daily login card on the Challenges screen (the daily login lives on Home, see `home-daily-login`); the blueprint's Achievements strip (Achievements is its own screen).
- **Next steps:** review and merge #420 then #423; device check with the API on `feat/rr-6-milestones-challenges`; designer to confirm tiers 1 to 3 as Common, Uncommon and Rare.
- **Blockers and open questions:**
  - Challenge Token amounts are seeded at 0 until the owner sets them; the screen shows no amount until then.
  - Achievements and Milestones overlap: Regular (attend events, +75 Tokens) and Critic (reviews, +75 Tokens) pay for what the Attended events and Reviews written milestones also pay, so one action pays twice. Proposal for the owner: make the overlapping achievements badge-only. Achievements also keep their XP and Coin values in the API, and have 3 tiers against 5 for milestones; not decided. These go in the unsent owner message.
- **Last verified:** 2026-11-12: format, analyze, isolation scan, full suite pass; CI on #423 passed. Not seen on a device.
