---
title: RR-6 Milestones and challenges in the database, Big Spender
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# RR-6 Milestones and challenges in the database, Big Spender

Saved in `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/eyyannnn/rr-6-milestones-challenges.md`.

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board check):** api#350 is merged into `staging` (2026-11-16). The 'open' wording below is out of date. Issue #301 stays In progress: the marketing-pool limit and chargeback reversal still wait on the owner, and **staging needs `prisma migrate deploy` and `MILESTONES_LAUNCH_AT` set before the new code serves**; then remove the 404 fallback from mobile#430.
- **Very next action (2026-11-13 checkpoint):** nothing to build that needs no decision. [api#350](https://github.com/FORHU/fox-passport-republic-api/pull/350) is open and green on its latest commit (`ff4e53f`); the next step is review and merge (yours), then on deploy run `prisma migrate deploy` and set `MILESTONES_LAUNCH_AT`, then remove the 404 fallback from mobile#430. Still to build once the owner answers: the marketing-pool limit (floor, delayed or lost when a slice runs out, what counts as fee revenue, who is alerted) and chargeback reversal (what a chargeback does to a booking). Branch `feat/rr-6-milestones-challenges` is pushed and the API clone's working tree was clean at this checkpoint.
- **State:** in progress, in review. [api#350](https://github.com/FORHU/fox-passport-republic-api/pull/350) is open to `staging` (part of #301, does not close it) with slices A, B and C (earning, challenges, held and scoped release, reversal, sweep, pay-on-read removed) at `80c81c9`, plus `ff4e53f` (2026-11-13): release and reversal now look milestones and challenges up by the grants' own keys, so switching one off no longer strands held or paid Tokens, and `tests/milestone.integration.test.ts` (14 tests) runs the milestone queries and the pay, hold, release, reverse and challenge flows against a real Postgres (they all passed first time, which the mocked unit specs could not show). CI passed on `80c81c9`; it was re-running on `ff4e53f`. **Chargeback reversal is not a decision-free build:** the API has no Stripe `charge.dispute` handling at all (its "disputes" are the in-app refund disputes), so there is nothing to hook; it needs a decision on what a chargeback does to a booking, and the event enabled in Stripe. Not done: the marketing-pool limit, chargeback reversal (see the 2026-11-13 notes below). Earlier note: slices A (schema, 1f9072e) and B (read path, a25a5bc) were committed on the branch; slices C to E were not started. Mobile screens over this endpoint are in review (mobile#420, #423).
- **Done so far:**
  - Read [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301), moved it to In progress on board 29, took the existing remote branch `feat/rr-6-milestones-challenges` (it has no commits beyond `staging` 3014263), read the API rules (`AGENTS.md`, migration safeguards) and the current code. (eyyannnn, 2026-11-12)
  - Mapped what exists: achievements are code constants (`achievement.constants.ts`, 3 tiers each, XP and Coins) evaluated lazily by `AchievementSvc.evaluateAchievement`, which grants Coins through `RewardRepo.recordGrant` with the key `grant:<user>:achievement:<key>:tier_<n>` and awards badges by name. Counters come from `AchievementRepo.getCitizenCounters` (attended events, distinct venues and cities from passport stamps, reviews, posts, comments, likes). (eyyannnn, 2026-11-12)
- **Next steps:**
  1. Slice A, schema: DONE, committed. `Milestone`, `MilestoneTier`, `Challenge` in `prisma/schema/reward.prisma` (challenge column is `period`, not `window`, a reserved word) and migration `20261112120000_add_milestones_and_challenges` (create-only SQL plus seeds: 6 milestones, 31 tiers, 4 challenges; Big Spender and challenge Tokens seeded at 0 for an admin to set).
  2. Slice B, read path: DONE, committed. `GET /api/v1/milestones/me` (new `milestone` module): milestones with tiers and progress, Big Spender in pesos net of refunds, challenges over the Manila day, week or month; read only, 15 tests. Raised the RBAC baseline 178 to 179 in `tools/validate-rbac-guards.mjs` with the owner's approval (a read of the caller's own data, like achievements/me). Assumptions to confirm: booked = status confirmed, active or completed; attended = passport stamp; challenges count bookings by creation date.
  3. Slice C, earning. **C1 DONE 2026-11-13 (uncommitted at this note):** `MilestoneSvc.reconcile` pays each tier once (key `milestone:<user>:<milestone>:<tier>`) for the five attended-mode milestones, measured against a baseline taken just before `MILESTONES_LAUNCH_AT` (no back-pay; unset means nothing pays); hooked after the attendance grant in `passport.service.ts`; 9 new tests (24 in `milestone.spec.ts`). **Also DONE 2026-11-13 (uncommitted):** reconcile hooked after a review; nightly sweep `milestone-sweep.job.ts` at 02:00 over citizens with a stamp, review or succeeded refund in the last 2 days (registered in `server.ts`); reversal of a paid tier whose count drops below target (badge stays, no second payment); old pay-on-read removed from `AchievementSvc` (badges kept, no Token grant, tiers report `coins: 0`) so citizen achievements no longer double-pay milestones and Foxers no longer get Tokens. **Big Spender:** `Booking.totalAmount` is the discounted items total plus platform fee (venue pricing path, `booking.service.ts`), so it is after voucher discounts; NOT verified for the event-booking path, the processing fee, or chargebacks (only succeeded refunds are subtracted). **C2 and challenges DONE 2026-11-13 (uncommitted):** the paid-mode `booked_events` milestone now pays, held as Pending until the first N paid bookings behind a tier (N the target, read from the database each time) are all attended, then released by `RewardRepo.releaseGrant` for that grant only; `releasePendingGrants` now skips `milestone_tier` and `challenge_period` grants, which fixes the handoff finding that any paid attendance released every held grant. Challenges pay once per Manila day, week or month (key `challenge:<user>:<key>:<periodStart>`), count only bookings made at or after launch, held and released the same way, reversed if a cancellation drops the period below target. **Deliberate departure from the design above:** no `RewardQualification` table or migration, because the bookings behind a tier or period are always recomputable (the first N paid bookings), so a stored link adds state that can go stale (a cancelled booking replaced by another). Revisit only if a tier ever depends on something that cannot be recomputed. **Still to do:** the marketing-pool limit on these Tokens (spec section 6.2 item 4: a monthly pool of the larger of a floor and 10% of last month's fee revenue, in four weekly slices, pausing awards when a slice is used up; it also governs one-time rewards and daily login, so it is its own piece of work and should not hide inside RR-6); chargeback reversal; a held grant for a challenge an admin later deactivates is never released (`listActiveChallenges` only returns active ones); deploy steps: set `MILESTONES_LAUNCH_AT`, run `prisma migrate deploy` (milestone tables only; no new migration from C2). Original plan: cumulative tier grants through `RewardService.grant` (idempotent per tier), Pending until attended, reversal on refund or chargeback, no back-pay for tiers already passed (badge only).
  4. Slice D, Big Spender: money paid on attended bookings minus refunds and chargebacks.
  5. Slice E, challenges: day, week, month windows in Manila time, qualifying and cancelled bookings.
  6. Tests per slice; `pnpm validate`, `validate:rbac`, `lint`, `test` (real `_test` database), `build`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/rr-6-milestones-challenges` (pushed 2026-11-13 at 80c81c9 on top of 1f9072e, a25a5bc and two staging merges; PR #350 to `staging`; working tree clean). A local-only `local/dev-all` branch also exists (this branch plus a merge of `feat/rr-7-daily-login`), never pushed; I left it, not deleted.
- **PR mode:** `auto` (inherited).
- **Issues:** `fox-passport-republic-api#301` (https://github.com/FORHU/fox-passport-republic-api/issues/301), board status In progress.
- **Blockers and open questions:**
  - **Decided 2026-11-13 (Ian, working defaults until the owner says otherwise; revisit with the owner for 1 and 3):** (1) milestone and challenge Tokens draw from the monthly marketing pool (spec section 6.2, item 4), not the per-booking 40%-of-fee budget; (2) only event `Booking` rows count for now; (3) the old social and Foxer achievements keep their badges and stop paying Tokens; (4) one badge per milestone that upgrades with the tier.
  - Older open product questions (spec section 12), partly settled by the above: do the introduction, profile and social rewards still pay Tokens; what happens to perks once unlocked by level. Token amounts per tier are the issue's defaults (10, 25, 50, 100, 200) until an admin sets them.
  - Daily login (RR-7, api#302): the owner said the minimum is 15 Tokens starting, so seed 15 a day; the design's +5 and +20 are not used. Day 7 bonus still to decide.
  - Local `.env` points to a developer Postgres on port 5433; do not migrate it without saying so first.
- **Last verified:** 2026-11-12: `pnpm validate`, `validate:rbac`, `lint`, `build` pass; `tests/milestone.spec.ts` 15 pass. Specs that rely on `vi.mock` (booking-reminder.claim, achievements) fail on this machine, cause not investigated, so the full suite was not run. The 5433 developer database: at the owner's request on 2026-11-12 `pnpm prisma migrate deploy` applied this migration and four earlier pending ones (messaging indexes, deactivate foxer-only rules, voucher return enum, facebook sharing); `GET /milestones/me` answers locally when the API runs this branch. Its history still lists `20261014140000_add_public_event_visibility`, which is not in this branch (came from another branch).
- **Open: one API branch cannot show everything.** Milestones are only here; daily login is on `feat/rr-7-daily-login` (api#341), the leaderboard order fix on `fix/leaderboard-new-foxers-last` (api#343). A developer API on any one branch answers 404 for the others. Pushing this branch (needs the owner's go-ahead) and merging would fix it.

## Objective

Move milestones and challenges out of code into admin-editable tables and make Tokens flow through the existing ledger, as in the approved rewards revision. Spec: [rewards-revision-2026-11.md](../../../../requirements/rewards-revision-2026-11.md) sections 3.2, 3.3, 4, 5, 10 (#2); issue [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301).

## Affected repositories

- `fox-passport-republic-api`: schema, migration, achievement and reward modules, tests.

## Requirements

- **In scope:** the scope list in api#301 (tables, cumulative tiers, Big Spender, challenges, qualifying rules, progress migration without back-pay).
- **Out of scope:** daily login, referrals, badges for First Booking and Verified, admin endpoints (RR-7 and RR-8); mobile screens.

## Acceptance criteria

The acceptance list in api#301.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` against a real `_test` database, `pnpm build`, each reported as passed, failed, pre-existing or blocked.
