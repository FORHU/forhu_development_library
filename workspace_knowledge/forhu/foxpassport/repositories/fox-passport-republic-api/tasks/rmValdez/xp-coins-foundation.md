---
title: XP & Coins Phase 1 Foundation (Immutable Ledger, RewardService & Fee Budget)
status: done
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# XP & Coins Phase 1 Foundation (Immutable Ledger, RewardService & Fee Budget)

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/xp-coins-foundation.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Evaluated the gamification system proposal with product and technical review. (rmValdez, 2026-11-05)
  - Updated canonical requirements specification in `workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md` with immutable ledger lifecycle, `providerFoxer` consolidation, fee basis alignment, deduplication, and 6-phase rollout. (rmValdez, 2026-11-05)
  - Created 7 initiative tracking issues on GitHub across API, Web, and Mobile, adding all to Project Board #29 ("FoxPassport"). (rmValdez, 2026-11-05)
  - Linked Issue [#238](https://github.com/FORHU/fox-passport-republic-api/issues/238) and set status to `In progress` on Board #29. (rmValdez, 2026-11-05)
  - Created dedicated task branch `feat/xp-coins-foundation` in `active_workspace/fox-passport-republic-api` from `origin/staging`. (rmValdez, 2026-11-05)
  - Added Prisma models (`RewardRule`, `RewardEvent`, `RewardLifecycle`, and `Passport.coins`) in `prisma/schema/`. (rmValdez, 2026-11-05)
  - Created and reviewed SQL migration `20261105120000_add_rewards_foundation` with safe default rules seeded. (rmValdez, 2026-11-05)
  - Implemented `RewardService.grant()` with concurrency locking, idempotency checks, once-only checks, Asia/Manila daily caps, and 40% platform fee liability budget cap (5 Coins = ₱1). (rmValdez, 2026-11-05)
  - Implemented `RewardService.reverse()` as an append-only reversal event linked by `reversalOf` to prevent double reversals or grant mutation. (rmValdez, 2026-11-05)
  - Clamped `PassportSvc.awardXP` to safely support negative XP adjustments on reversals. (rmValdez, 2026-11-05)
  - Routed legacy `awardXP` call sites across `booking.service.ts`, `passport.service.ts`, `review.service.ts`, and `feed.service.ts` through `RewardService.grant()`, with cancellation reversals wired into `afterStatusChange`. (rmValdez, 2026-11-05)
  - Added unit test suite in `tests/reward-foundation.spec.ts` (10/10 tests passed). (rmValdez, 2026-11-05)
  - Ran Clean Architecture validation (`pnpm validate`), RBAC validation (`pnpm validate:rbac`), linter (`pnpm lint`), and TypeScript build (`pnpm build`) with 0 errors. (rmValdez, 2026-11-05)
  - Committed to `feat/xp-coins-foundation`, pushed to origin, and opened PR [#241](https://github.com/FORHU/fox-passport-republic-api/pull/241) targeting `staging` (`Closes #238`). (rmValdez, 2026-11-05)
- **Next steps:**
  - Proceed to Phase 2: Citizen & Foxer Reward Redemption (Issue [#239](https://github.com/FORHU/fox-passport-republic-api/issues/239)).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-api`: `feat/xp-coins-foundation` -> PR [#241](https://github.com/FORHU/fox-passport-republic-api/pull/241) into `staging`
- **Issues:** `fox-passport-republic-api#238` (https://github.com/FORHU/fox-passport-republic-api/issues/238).
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-05

`done` means acceptance criteria are met and required verification was performed.

## Objective

Build the financial, transactional, and architectural foundation for the FoxPassport XP & Coins gamification system (Phase 1). This ensures reward issuance and reversals are strictly immutable, prevents budget overruns by enforcing the 40% platform fee liability cap, and centralizes legacy XP logic without introducing breaking changes.

## Affected repositories

- `fox-passport-republic-api`: Data models, migrations, `RewardService`, and reward call-site routing.

## Requirements

- **In scope:**
  - Append-only immutable ledger (`RewardEvent`) and lifecycle events (`RewardLifecycle`).
  - Configurable `RewardRule` table.
  - Spendable cached balance `Passport.coins`.
  - Concurrency-safe `RewardService.grant()` and append-only `RewardService.reverse()`.
  - 40% platform-fee booking reward budget enforcement.
  - Migration of legacy `PassportSvc.awardXP` call sites into `grant()`.
  - Complete test coverage for solvency, idempotency, and anti-abuse safeguards.
- **Out of scope:**
  - Web and mobile UI screens (Phase 2).
  - Rewards redemption store and vouchers checkout (Phase 2, Issue #239).
  - 9-rank badges ladder and level curve recalculation (Phase 3, Issue #240).
  - Achievements, social Coins, referral Coins, and leaderboards (later phases).

## Acceptance criteria

- [x] Immutable `RewardEvent` and `RewardLifecycle` schemas implemented in Prisma and migrated safely.
- [x] `RewardService.grant()` issues XP and Coins with unique `idempotencyKey` preventing duplicate claims.
- [x] `RewardService.reverse()` appends reversal records linked via `reversalOf` without mutating original grants.
- [x] 40% platform fee liability budget cap strictly enforced across all booking beneficiaries.
- [x] Core legacy `awardXP` call sites migrated and functioning identically.
- [x] Unit & integration tests pass with high coverage (10/10 in `reward-foundation.spec.ts`).
- [x] Clean architecture (`pnpm validate`), RBAC (`pnpm validate:rbac`), lint (`pnpm lint`), tests (`pnpm test`), and compilation (`pnpm build`) pass cleanly.

