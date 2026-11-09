---
title: FE (Web) — Ranks & Badges Display, Foxer Dashboard Reputation & Progression
status: done
updated: 2026-11-06
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FE (Web) — Ranks & Badges Display, Foxer Dashboard Reputation & Progression

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-app/tasks/rmValdez/ranks-badges-foxer-reputation.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Fast-forwarded local `fox-passport-republic-app` to latest `staging`. (rmValdez, 2026-11-06)
  - Created task branch `feat/ranks-badges-foxer-reputation` off `staging`. (rmValdez, 2026-11-06)
  - Linked GitHub Issue #221. (rmValdez, 2026-11-06)
  - Bundled 9-rank badges SVGs (`rank-1-newcomer.svg` through `rank-9-legend.svg`) in `public/badges/`. (rmValdez, 2026-11-06)
  - Synchronized level progression constants in `gamification.ts` with API: $250 \times 1.12^{(L-1)}$ capped at L25. (rmValdez, 2026-11-06)
  - Implemented `<RankBadge />` in `src/features/gamification/components/RankBadge.tsx`. (rmValdez, 2026-11-06)
  - Wired rank badges and titles into `PassportBookletCard.tsx`, `PassportSidebarContent.tsx`, and `RewardsWalletView.tsx`. (rmValdez, 2026-11-06)
  - Created typed API client `src/shared/api/foxerScore.ts` and React Query hook `src/features/dashboard/hooks/useFoxerScore.ts`. (rmValdez, 2026-11-06)
  - Created `<FoxerReputationCard />` displaying composite score (0-100), Foxer rank badge, 5-factor progress bars, and operational metrics grid on creator dashboard. (rmValdez, 2026-11-06)
  - Added unit test suite `src/__tests__/gamification/rankBadge.test.tsx` (5/5 passing). (rmValdez, 2026-11-06)
  - Passed architecture validation (`pnpm validate`), TypeScript check (`pnpm type-check`), and all 97 test suites (705/705 tests). (rmValdez, 2026-11-06)
- **Next steps:**
  - PR merged into `staging`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - Web App: `feat/ranks-badges-foxer-reputation`
- **Issues:** `fox-passport-republic-app#221` (https://github.com/FORHU/fox-passport-republic-app/issues/221), board status `Done`
- **Blockers and open questions:** None
- **Last verified:** 2026-11-06

## Objective

Deliver the Web frontend deliverables for Phase 3 (Issue #221):
- Display 9-rank badges (Newcomer to Legend) on avatars, profiles, and Passport header.
- Render level progression with XP breakdown.
- Integrate Foxer management console reputation panel with operational metrics (cancellation rate, reply time, volume) and score breakdown.
- Display transparent public star rating and review count on public Foxer cards.

## Affected repositories

- `fox-passport-republic-app`: Web UI, components, hooks, and views.

## Requirements

- Follow clean architecture boundaries (`pnpm validate`). No deep relative imports `../../`, no cross-feature imports.
- Reusable components live under `src/shared/` or feature directories `src/features/gamification/`, `src/features/dashboard/`.
- Must pass `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.

## Acceptance criteria

- [x] Rank badge rendered cleanly on citizen profile, Passport header, and feed cards.
- [x] Foxer score operational metrics rendered in Foxer dashboard.
- [x] Public reputation correctly displays authentic star ratings and review count ("New" when < 5 reviews).
- [x] Tests and build pass cleanly.

