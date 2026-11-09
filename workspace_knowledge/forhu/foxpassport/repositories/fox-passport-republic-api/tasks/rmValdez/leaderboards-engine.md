---
title: BE — Gamification Leaderboards Engine: Citizen Seasons, Foxer Reputation Ranks & City Splits
status: done
updated: 2026-11-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# BE — Gamification Leaderboards Engine: Citizen Seasons, Foxer Reputation Ranks & City Splits

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/leaderboards-engine.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Fast-forwarded local `fox-passport-republic-api` to latest `origin/staging` and created task branch `feat/leaderboards-engine`. (rmValdez, 2026-11-06)
  - Reviewed specification requirements in `requirements/xp-and-coins.md` §8:
    - Split citizen and Foxer leaderboards.
    - Citizen tabs: `this_month` (season XP), `all_time` (level + total XP), `my_city` (season XP scoped to city). XP values remain private (§8.1); returns position, avatar, name, rank badge, and level.
    - Foxer tabs: `top_rated` (Foxer Score, min 3 bookings), `most_booked` (monthly completed bookings), `rising` (30-day Foxer Score delta, accounts under 6 months). Filterable by `role` and `city`. Returns position, name, rank badge, star rating, review count, and role.
    - Pinned authenticated user position in responses.
  - Implemented repository queries (`leaderboard.repository.ts`), service layer with Redis caching (`leaderboard.service.ts`), controller (`leaderboard.controller.ts`), and route handlers (`leaderboard.routes.ts`). (rmValdez, 2026-11-06)
  - Added unit test suite `tests/leaderboards.spec.ts` (3/3 passing). (rmValdez, 2026-11-06)
  - Verified `pnpm validate`, `pnpm validate:rbac`, `pnpm format`, `pnpm build`. (rmValdez, 2026-11-06)
  - Opened PR #262 targeting `staging` — CI passed (Lint, Build & Test in 3m 5s, Vercel). (rmValdez, 2026-11-06)
- **Next steps:**
  - Merge PR #262 into `staging`.
  - Proceed to next task.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - API: `feat/leaderboards-engine` (PR #262: https://github.com/FORHU/fox-passport-republic-api/pull/262 — CI All Pass)
- **Issues:** Pending issue link
- **Blockers and open questions:** None
- **Last verified:** 2026-11-09 (PR merged into `staging`)

## Objective

Deliver Phase 6 Leaderboard Engine as specified in `requirements/xp-and-coins.md` §8:
- Citizen leaderboards partitioned by season (monthly), all-time, and city, keeping XP counts strictly private.
- Foxer leaderboards partitioned by operational Foxer Score, monthly booking volume, and rising stars, filtered by role and city.
- High-performance caching with pinned user position.

