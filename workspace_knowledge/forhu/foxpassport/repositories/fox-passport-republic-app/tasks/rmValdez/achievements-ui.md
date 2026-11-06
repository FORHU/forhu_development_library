---
title: FE (Web) — Gamification Achievements UI: Milestones, Multi-Tier Badges & Trackers
status: active
updated: 2026-11-06
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FE (Web) — Gamification Achievements UI: Milestones, Multi-Tier Badges & Trackers

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-app/tasks/rmValdez/achievements-ui.md`

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Fast-forwarded local `fox-passport-republic-app` to latest `origin/staging` and created task branch `feat/achievements-ui`. (rmValdez, 2026-11-06)
  - Created typed API client `src/shared/api/achievements.ts` connecting to `GET /api/v1/achievements/me`. (rmValdez, 2026-11-06)
  - Created React Query hook `useAchievements.ts` in `src/features/gamification/hooks/`. (rmValdez, 2026-11-06)
  - Created `AchievementsView.tsx` with summary metrics banner, category switcher (Citizen / Foxer), 3-tier pip tracks, progress bars, reward indicators, and social milestone guardrail notes (§6.2). (rmValdez, 2026-11-06)
  - Mounted Achievements tab in `PassportClient.tsx` and added sidebar navigation in `PassportSidebarContent.tsx`. (rmValdez, 2026-11-06)
  - Created dedicated route at `src/app/passport/achievements/page.tsx` and added mobile navigation card in `MobilePassportView.tsx`. (rmValdez, 2026-11-06)
  - Configured navigation redirects in `next.config.mjs` for `/user/achievements` and `/achievements` to `/passport/achievements`. (rmValdez, 2026-11-06)
  - Added unit test suite `src/__tests__/gamification/achievements.test.tsx` (4/4 tests passing). (rmValdez, 2026-11-06)
  - Verified architecture validation (`pnpm validate`), TypeScript check (`pnpm type-check`), and all gamification tests pass. (rmValdez, 2026-11-06)
- **Next steps:**
  1. Await CI checks completion on PR #240.
  2. Merge PR #240 into staging.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - Web App: `feat/achievements-ui` (PR #240: https://github.com/FORHU/fox-passport-republic-app/pull/240)
- **Issues:** Pending issue link
- **Blockers and open questions:** None
- **Last verified:** 2026-11-06

## Objective

Deliver the Web frontend achievements experience corresponding to Phase 5 of `requirements/xp-and-coins.md` §6:
- Display multi-tier achievement cards for 7 citizen achievements and 5 Foxer achievements.
- Show current progress, target counters, percentage completion, and tier pips (I, II, III).
- Indicate XP and Coins rewards, adhering to social milestone guardrail (XP & badges only, 0 coins).
- Enable citizen and Foxer navigation seamlessly within the Passport booklet and standalone view.

## Affected repositories

- `fox-passport-republic-app`: `src/features/gamification/`, `src/app/passport/achievements/`, `src/shared/api/`.

## Requirements

- Follow clean architecture boundaries (`pnpm validate`).
- Strict typing with zero TypeScript errors (`pnpm type-check`).
- Fully accessible with loading skeletons and error resilience.
