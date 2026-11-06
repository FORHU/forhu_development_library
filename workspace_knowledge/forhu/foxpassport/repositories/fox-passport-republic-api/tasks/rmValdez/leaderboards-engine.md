---
title: BE — Gamification Leaderboards Engine: Citizen Seasons, Foxer Reputation Ranks & City Splits
status: active
updated: 2026-11-06
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# BE — Gamification Leaderboards Engine: Citizen Seasons, Foxer Reputation Ranks & City Splits

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/leaderboards-engine.md`

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Fast-forwarded local `fox-passport-republic-api` to latest `origin/staging` and created task branch `feat/leaderboards-engine`. (rmValdez, 2026-11-06)
  - Reviewed specification requirements in `requirements/xp-and-coins.md` §8:
    - Split citizen and Foxer leaderboards.
    - Citizen tabs: `this_month` (season XP), `all_time` (level + total XP), `my_city` (season XP scoped to city). XP values remain private (§8.1); returns position, avatar, name, rank badge, and level.
    - Foxer tabs: `top_rated` (Foxer Score, min 3 bookings), `most_booked` (monthly completed bookings), `rising` (30-day Foxer Score delta, accounts under 6 months). Filterable by `role` and `city`. Returns position, name, rank badge, star rating, review count, and role.
    - Pinned authenticated user position in responses.
- **Next steps:**
  1. Define types in `src/modules/leaderboard/leaderboard.types.ts`.
  2. Implement `LeaderboardRepo` in `src/modules/leaderboard/leaderboard.repository.ts` querying seasonal XP (`RewardEvent`), Foxer Scores, and completed bookings.
  3. Implement `LeaderboardService` with Redis caching (`leaderboard:citizens:...`, `leaderboard:foxers:...`).
  4. Expose `GET /v1/leaderboard/citizens` and `GET /v1/leaderboard/foxers`.
  5. Add unit tests in `tests/leaderboards.spec.ts`.
  6. Run validations (`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - API: `feat/leaderboards-engine`
- **Issues:** Pending issue link
- **Blockers and open questions:** None
- **Last verified:** 2026-11-06

## Objective

Deliver Phase 6 Leaderboard Engine as specified in `requirements/xp-and-coins.md` §8:
- Citizen leaderboards partitioned by season (monthly), all-time, and city, keeping XP counts strictly private.
- Foxer leaderboards partitioned by operational Foxer Score, monthly booking volume, and rising stars, filtered by role and city.
- High-performance caching with pinned user position.
