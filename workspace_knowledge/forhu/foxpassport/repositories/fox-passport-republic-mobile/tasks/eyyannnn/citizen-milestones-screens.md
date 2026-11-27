---
title: RR-6 mobile: Citizen Milestones list and journey screens
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# RR-6 mobile: Citizen Milestones list and journey screens

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board):** mobile#420 is merged into `staging`; issue #419 moved to To QA and closed. Not checked on a device.
- **State:** built and in review, not checked on a device. [mobile#420](https://github.com/FORHU/fox-passport-republic-mobile/pull/420) open to `staging` (`Closes #419`), CI `build_and_test` passed. Not merged.
- **Issue:** [mobile#419](https://github.com/FORHU/fox-passport-republic-mobile/issues/419), board 29 In progress, Size M. API side: [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301).
- **Branch:** mobile `feat/citizen-milestones-screens` (from `origin/staging`, pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** auto (PR to `staging`, never merged by me).
- **Deliverables:** covered by the existing package `deliverables/eyyannnn/2026-11-12-rewards-revision-completion/`; no new package.
- **Built:** `milestones.dart` model, `milestones_repository.dart` (`GET /milestones/me`), `milestones_page.dart` (closest reward + tracks with tier dots), `milestone_journey_page.dart` (tabs, ring with a "3 / 5 BOOKED" pill, fox badge row that picks a tier, tier cards), `milestone_badge.dart` (five rarity shapes, circle to eight-point star, in earned, next and locked states, from the blueprint badge sheet), `milestones_row.dart`; routes `/milestones` and `/milestones/:key`. Passport shows a Milestones row under Leaderboard; the Achievements row stays for everyone (reversed my earlier Foxer-only change).
- **Checks:** format clean, analyze 0 issues, no cross-feature imports, full suite 1590 passed (16 new tests in `milestones_test.dart`).
- **Not done:** device check; the hollow line-art fox of the blueprint (the app has only the solid fox PNG, so next and locked tint it); the profile's "highest badge"; Token labels show what a tier is worth, not what was paid (payout is api#301 slice C); `how_it_works_page.dart` still says it changes when milestones arrive.
- **Next steps:**
  1. Review and merge #420 (before #423, which includes its commit).
  2. Device check with the API on `feat/rr-6-milestones-challenges` (the only branch with `GET /milestones/me`): list, journey, back path, Find an event, empty and error states.
  3. Designer to confirm the badge shapes and the tier mapping.
- **Blockers and open questions:** the endpoint is only on the API branch `feat/rr-6-milestones-challenges`; a developer API on any other branch answers 404 and the screens show their error state.
- **Last verified:** 2026-11-12: format, analyze, isolation scan, full suite pass; CI on #420 passed. Not seen on a device.
