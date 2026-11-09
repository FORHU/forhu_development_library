---
title: FE (Web) — Gamification Leaderboards UI: Citizens & Foxers Standings
status: done
updated: 2026-11-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FE (Web) — Gamification Leaderboards UI: Citizens & Foxers Standings

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-app/tasks/rmValdez/leaderboards-ui.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Fast-forwarded local `fox-passport-republic-app` to latest `origin/staging` and created task branch `feat/leaderboards-ui`. (rmValdez, 2026-11-06)
  - Created typed API client `src/shared/api/leaderboard.ts` connecting to `GET /api/v1/leaderboard/citizens` and `GET /api/v1/leaderboard/foxers`. (rmValdez, 2026-11-06)
  - Created React Query hooks `useCitizenLeaderboard` and `useFoxerLeaderboard` in `src/features/gamification/hooks/useLeaderboardData.ts`. (rmValdez, 2026-11-06)
  - Implemented `LeaderboardView.tsx` with:
    - Top Citizens vs Top Foxers primary toggle.
    - Citizen sub-tabs: `this_month` (Seasonal XP), `all_time`, and `my_city`.
    - Foxer sub-tabs: `top_rated`, `most_booked`, and `rising`.
    - Foxer role filtering (`venueFoxer`, `eventFoxer`, `providerFoxer`) and city filter dropdown.
    - Medal rank styling (🥇, 🥈, 🥉), citizen `<RankBadge />`, and LVL tags.
    - Strict XP privacy preservation (§8.1): raw XP totals are never displayed in public lists.
    - Pinned user position standing card displayed when outside top entries. (rmValdez, 2026-11-06)
  - Integrated Leaderboard tab into `PassportSidebarContent.tsx` and `PassportClient.tsx`. (rmValdez, 2026-11-06)
  - Created dedicated standalone route `src/app/passport/leaderboard/page.tsx` with `<RequireAuth>` and `LandingHeader`. (rmValdez, 2026-11-06)
  - Added route handlers and `next.config.mjs` redirects for `/user/rewards`, `/user/achievements`, `/user/leaderboard`, and `/passport` to avoid `/user/[id]` collision. (rmValdez, 2026-11-06)
  - Added unit test suite `src/__tests__/gamification/leaderboard.test.tsx` (4/4 tests passing). (rmValdez, 2026-11-06)
  - Verified architecture validation (`pnpm validate`), TypeScript check (`pnpm type-check`), and ESLint (`pnpm lint`). (rmValdez, 2026-11-06)
  - Added `requireAuth()` server guards to `/user/rewards`, `/user/achievements`, and `/user/leaderboard` redirect pages, passing route protection suite `middlewareSecrets.test.ts`. (rmValdez, 2026-11-06)
  - Committed and pushed to `feat/leaderboards-ui`, opened PR #241 targeting `staging`. (rmValdez, 2026-11-06)
  - Verified CI on GitHub Actions for PR #241 passed (Lint, Build & Test in 4m 20s). (rmValdez, 2026-11-06)
- **Next steps:**
  - Merge API PR #262 and Web App PR #241 into `staging`.
  - Proceed to next task.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - Web App: `feat/leaderboards-ui` (PR #241: https://github.com/FORHU/fox-passport-republic-app/pull/241)
  - API: `feat/leaderboards-engine` (PR #262: https://github.com/FORHU/fox-passport-republic-api/pull/262)
- **Issues:** Pending issue link
- **Blockers and open questions:** None
- **Last verified:** 2026-11-09 (PR merged into `staging`)

## Objective

Deliver the Web frontend Leaderboards experience corresponding to Phase 6 of `requirements/xp-and-coins.md` §8:
- Citizen rankings by month (seasonal), all-time, and city.
- Foxer rankings by rating, bookings count, and rising stars (< 6 months).
- Role filtering for Foxers and location dropdowns.
- Respect strict citizen privacy by not exposing raw XP counts in public entries.

## Affected repositories

- `fox-passport-republic-app`: `src/features/gamification/`, `src/app/passport/leaderboard/`, `src/shared/api/leaderboard.ts`.

