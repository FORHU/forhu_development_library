---
title: XP & Coins Phase 1 Foundation (Immutable Ledger, RewardService & Fee Budget)
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# XP & Coins Phase 1 Foundation (Immutable Ledger, RewardService & Fee Budget)

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/xp-coins-foundation.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Evaluated the gamification system proposal with product and technical review. (rmValdez, 2026-11-05)
  - Updated canonical requirements specification in `workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md` with immutable ledger lifecycle, `providerFoxer` consolidation, fee basis alignment, deduplication, and 6-phase rollout. (rmValdez, 2026-11-05)
  - Created 7 initiative tracking issues on GitHub across API, Web, and Mobile, adding all to Project Board #29 ("FoxPassport"). (rmValdez, 2026-11-05)
  - Linked Issue [#238](https://github.com/FORHU/fox-passport-republic-api/issues/238) and set status to `In progress` on Board #29. (rmValdez, 2026-11-05)
  - Created dedicated task branch `feat/xp-coins-foundation` in `active_workspace/fox-passport-republic-api` from `origin/staging`. (rmValdez, 2026-11-05)
  - Completed preliminary audit of existing `awardXP` call sites across 11 modules and verified `PricingSvc` fee calculation logic. (rmValdez, 2026-11-05)
- **Next steps:**
  1. Add Prisma models (`RewardRule`, `RewardEvent`, `RewardLifecycle`, and `Passport.coins`) in `prisma/schema/`.
  2. Review and generate safe Prisma migration (`pnpm exec prisma migrate dev`).
  3. Implement `RewardService.grant()` with concurrency locking, idempotency check, and 40% platform fee budget cap.
  4. Implement `RewardService.reverse()` as an append-only reversal event.
  5. Migrate existing `PassportSvc.awardXP` call sites across the 11 modules into `RewardService.grant()`.
  6. Add unit and integration tests proving idempotency, append-only reversals, and budget compliance.
  7. Run the 5 verification checks: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-api`: `feat/xp-coins-foundation` (from `origin/staging`)
- **Issues:** `fox-passport-republic-api#238` (https://github.com/FORHU/fox-passport-republic-api/issues/238), board status `In progress`.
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
  - Migration of 11 legacy `PassportSvc.awardXP` call sites into `grant()`.
  - Complete test coverage for solvency, idempotency, and anti-abuse safeguards.
- **Out of scope:**
  - Web and mobile UI screens (Phase 2).
  - Rewards redemption store and vouchers checkout (Phase 2, Issue #239).
  - 9-rank badges ladder and level curve recalculation (Phase 3, Issue #240).
  - Achievements, social Coins, referral Coins, and leaderboards (later phases).

## Acceptance criteria

- [ ] Immutable `RewardEvent` and `RewardLifecycle` schemas implemented in Prisma and migrated safely.
- [ ] `RewardService.grant()` issues XP and Coins with unique `idempotencyKey` preventing duplicate claims.
- [ ] `RewardService.reverse()` appends reversal records linked via `reversalOf` without mutating original grants.
- [ ] 40% platform fee liability budget cap strictly enforced across all booking beneficiaries.
- [ ] All 11 legacy `awardXP` call sites migrated and functioning identically.
- [ ] Unit & integration tests pass with high coverage.
- [ ] Clean architecture (`pnpm validate`), RBAC (`pnpm validate:rbac`), lint (`pnpm lint`), tests (`pnpm test`), and compilation (`pnpm build`) pass cleanly.

