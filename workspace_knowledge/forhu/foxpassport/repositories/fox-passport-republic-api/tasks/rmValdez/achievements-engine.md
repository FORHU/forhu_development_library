---
title: BE — Gamification Achievements Engine: Milestone Progress, Multi-Tier Badges & Automation
status: done
updated: 2026-11-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# BE — Gamification Achievements Engine: Milestone Progress, Multi-Tier Badges & Automation

Saved in: `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/achievements-engine.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Fast-forwarded and branched `feat/achievements-engine` from latest `origin/staging` (`af7e14d`). (rmValdez, 2026-11-06)
  - Implemented `AchievementRepo` with aggregation queries for citizen & Foxer operational metrics. (rmValdez, 2026-11-06)
  - Implemented `AchievementSvc` evaluating 3-tier milestone progression, awarding XP and Coins idempotently via `RewardRepo.recordGrant`, and unlocking Tier III badges. (rmValdez, 2026-11-06)
  - Enforced social achievements anti-exploit guardrails (§6.2): Storyteller, Conversationalist, and Crowd Favorite award XP only (0 coins). (rmValdez, 2026-11-06)
  - Exposed `GET /api/v1/achievements/me` with RBAC guard audit clean. (rmValdez, 2026-11-06)
  - Seeded 9 Tier III milestone badges in `prisma/seeder/badge.seeder.ts`. (rmValdez, 2026-11-06)
  - Added unit test suite `tests/achievements.spec.ts` (7/7 tests passing). (rmValdez, 2026-11-06)
  - Verified `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. (rmValdez, 2026-11-06)
  - Opened PR [#260](https://github.com/FORHU/fox-passport-republic-api/pull/260) targeting `staging` — CI `Lint, Build & Test` and `Vercel` passed green. (rmValdez, 2026-11-06)
- **Next steps:**
  1. Build frontend Achievements UI in `fox-passport-republic-app` (Achievements tab on Passport booklet, progress bars, tier pips, and badge unlock indicators).
  2. Wire frontend API query to `GET /api/v1/achievements/me`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - API: `feat/achievements-engine` (PR #260)
  - Web App: `feat/ranks-badges-foxer-reputation` (PR #239)
- **Issues:** Pending issue link
- **Blockers and open questions:** None
- **Last verified:** 2026-11-09 (PR merged into `staging`)

## Objective

Deliver the Backend API achievements engine corresponding to Phase 5 of `requirements/xp-and-coins.md` §6:
- Multi-tier achievements with 3 tiers (I, II, III).
- XP and Coins rewards (with social achievements Storyteller, Conversationalist, Crowd Favorite awarding XP only).
- Automatic awarding of tier completion rewards and Tier III badges.
- Endpoints for user personal progress and public profile achievement display.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/achievement/` or `src/modules/passport/`.

## Requirements

- Follow clean architecture boundaries (`pnpm validate`).
- Idempotent reward grants via `RewardRepo` lifecycle keys.
- Capability guards on routes (`pnpm validate:rbac`).
- Must pass `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Acceptance criteria

- [ ] Citizen achievement milestones (*Regular*, *Stamp Collector*, *City Hopper*, *Critic*, *Storyteller*, *Conversationalist*, *Crowd Favorite*) accurately aggregated.
- [ ] Foxer achievement milestones (*Open for Business*, *Fully Booked*, *Five Stars*, *Quick Responder*, *Reliable*) accurately aggregated.
- [ ] Tier thresholds and rewards evaluated idempotently.
- [ ] Routes `GET /api/v1/achievements/me` and `GET /api/v1/achievements/user/:userId` return structured progress.
- [ ] All automated tests pass.

