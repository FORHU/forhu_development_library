---
title: BE — Gamification Progression: 9-Rank Ladder, Level Curve & Badge Automation
status: done
updated: 2026-11-06
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# BE — Gamification Progression: 9-Rank Ladder, Level Curve & Badge Automation

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/progression-ranks-badges.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Fast-forwarded all local clones (`fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`) to latest `staging`. (rmValdez, 2026-11-06)
  - Synced and merged library `origin/staging` into `docs/rmValdez-foxpassport-workspace`. (rmValdez, 2026-11-06)
  - Created task branch `feat/progression-ranks-badges` off `staging` in `active_workspace/fox-passport-republic-api`. (rmValdez, 2026-11-06)
  - Confirmed level curve formula and recompute script were merged in PR #254. (rmValdez, 2026-11-06)
  - Added 9 citizen rank badges and 8 Foxer rank badges to `prisma/seeder/badge.seeder.ts` matching specification table 4.2 & 5. (rmValdez, 2026-11-06)
  - Implemented `RANK_THRESHOLDS` in `passport.service.ts` to award rank-up Coins (50 to 2,000 Coins) and rank badges on promotion, and starter badges on initial XP. (rmValdez, 2026-11-06)
  - Implemented automated evaluation hook for `Host Master` badge in `event-request.service.ts` upon 50+ completed events. (rmValdez, 2026-11-06)
  - Implemented `FoxerScoreService`, `FoxerScoreRepo`, `FoxerScoreCtrl`, and routes (`GET /api/v1/foxer-score/me`, `GET /api/v1/foxer-score/:userId`) for composite 0-100 score and transparent public reputation. (rmValdez, 2026-11-06)
  - Added unit test suites `tests/foxer-score.spec.ts` (15/15 passing) and `tests/progression-ranks.spec.ts` (5/5 passing). (rmValdez, 2026-11-06)
  - Verified clean architecture, RBAC, ESLint, vitest, and TypeScript compilation. (rmValdez, 2026-11-06)
  - Committed and pushed to `feat/progression-ranks-badges`, opened PR #255 targeting `staging` (`Closes #240`). (rmValdez, 2026-11-06)
- **Next steps:**
  - Await code review and merge of PR #255 into staging.
  - Proceed to next Phase 3 deliverables (Web Foxer Management Console with Foxer Score & breakdown, or leaderboards).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - API: `feat/progression-ranks-badges` (PR #255 open)
- **Issues:** `fox-passport-republic-api#240` (https://github.com/FORHU/fox-passport-republic-api/issues/240), PR: https://github.com/FORHU/fox-passport-republic-api/pull/255
- **Blockers and open questions:** None
- **Last verified:** 2026-11-06

## Objective

Deliver Phase 3 gamification progression backend deliverables (Issue #240):
1. Complete 9-rank threshold bonuses: rank-up Coins and rank badges.
2. Badge automation hooks for key seeded badges (`First Review`, `Republic Voice`, `Host Master`, `City Builder`).
3. Foxer Score computation engine (Bayesian rating, volume, responsiveness, cancellation reliability, trust).

## Affected repositories

- `fox-passport-republic-api`: Progression ranking, badge automation hooks, and Foxer Score service.

## Requirements

- Specification: [requirements/xp-and-coins.md](../../../../requirements/xp-and-coins.md) sections 4, 5, 6, and 9.
- Clean Architecture (`pnpm validate`) and RBAC capabilities (`pnpm validate:rbac`) must be respected.
- Idempotent reward and badge granting (no double-paying coins or duplicate badges).
- No direct database writes in controllers or routes.

## Acceptance criteria

- [x] Rank-up Coins awarded when leveling up across rank thresholds (3, 5, 10, 15, 20, 30, 40, 50).
- [x] 9 Rank badges defined and seeded with correct metadata and rarity.
- [x] Automated badge evaluation hooks active for reviews, community posts, event completions, and venue approvals.
- [x] Foxer Score service calculates composite score (0-100) per specification section 9.1 with unit test coverage.
- [x] All 5 verification checks pass (`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`).

## Testing requirements

- Unit tests for rank-up bonus calculations and badge automation (`tests/progression-ranks.spec.ts`).
- Unit tests for Bayesian average and Foxer Score component weights (`tests/foxer-score.spec.ts`).
- Verification checks 1-5 cleanly executed.
