---
title: RR-6 Milestones and challenges in the database, Big Spender
status: active
updated: 2026-11-12
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# RR-6 Milestones and challenges in the database, Big Spender

Saved in `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/eyyannnn/rr-6-milestones-challenges.md`.

## Status and resume point

- **State:** in progress. Slices A (schema, 1f9072e) and B (read path, a25a5bc) are committed on the branch; slices C to E not started. Mobile screens over this endpoint are in review (mobile#420, #423).
- **Done so far:**
  - Read [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301), moved it to In progress on board 29, took the existing remote branch `feat/rr-6-milestones-challenges` (it has no commits beyond `staging` 3014263), read the API rules (`AGENTS.md`, migration safeguards) and the current code. (eyyannnn, 2026-11-12)
  - Mapped what exists: achievements are code constants (`achievement.constants.ts`, 3 tiers each, XP and Coins) evaluated lazily by `AchievementSvc.evaluateAchievement`, which grants Coins through `RewardRepo.recordGrant` with the key `grant:<user>:achievement:<key>:tier_<n>` and awards badges by name. Counters come from `AchievementRepo.getCitizenCounters` (attended events, distinct venues and cities from passport stamps, reviews, posts, comments, likes). (eyyannnn, 2026-11-12)
- **Next steps:**
  1. Slice A, schema: DONE, committed. `Milestone`, `MilestoneTier`, `Challenge` in `prisma/schema/reward.prisma` (challenge column is `period`, not `window`, a reserved word) and migration `20261112120000_add_milestones_and_challenges` (create-only SQL plus seeds: 6 milestones, 31 tiers, 4 challenges; Big Spender and challenge Tokens seeded at 0 for an admin to set).
  2. Slice B, read path: DONE, committed. `GET /api/v1/milestones/me` (new `milestone` module): milestones with tiers and progress, Big Spender in pesos net of refunds, challenges over the Manila day, week or month; read only, 15 tests. Raised the RBAC baseline 178 to 179 in `tools/validate-rbac-guards.mjs` with the owner's approval (a read of the caller's own data, like achievements/me). Assumptions to confirm: booked = status confirmed, active or completed; attended = passport stamp; challenges count bookings by creation date.
  3. Slice C, earning: cumulative tier grants through `RewardService.grant` (idempotent per tier), Pending until attended, reversal on refund or chargeback, no back-pay for tiers already passed (badge only).
  4. Slice D, Big Spender: money paid on attended bookings minus refunds and chargebacks.
  5. Slice E, challenges: day, week, month windows in Manila time, qualifying and cancelled bookings.
  6. Tests per slice; `pnpm validate`, `validate:rbac`, `lint`, `test` (real `_test` database), `build`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/rr-6-milestones-challenges` (local commits 1f9072e, a25a5bc and a staging merge ce31d5e; `origin/feat/rr-6-milestones-challenges` is still at 3014263, so none of this is on GitHub; nothing pushed by me). A local-only `local/dev-all` branch also exists (this branch plus a merge of `feat/rr-7-daily-login`), never pushed; I left it, not deleted.
- **PR mode:** `auto` (inherited).
- **Issues:** `fox-passport-republic-api#301` (https://github.com/FORHU/fox-passport-republic-api/issues/301), board status In progress.
- **Blockers and open questions:**
  - Open product questions (spec section 12) still unanswered: do the introduction, profile and social rewards still pay Tokens; what happens to perks once unlocked by level. Token amounts per tier are the issue's defaults (10, 25, 50, 100, 200) until an admin sets them.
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
