---
title: BE — Citizen & Foxer Reward Redemption (Catalogue, Vouchers & Wallet Endpoints)
status: done
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# BE — Citizen & Foxer Reward Redemption (Catalogue, Vouchers & Wallet Endpoints)

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/reward-redemption-catalogue.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Synchronized `fox-passport-republic-api` with merged Phase 1 baseline (`b89a6f8`) from `origin/staging`. (rmValdez, 2026-11-05)
  - Created dedicated task branch `feat/reward-redemption-catalogue` tracked to `origin`. (rmValdez, 2026-11-05)
  - Added Prisma models `CoinReward`, `CoinRedemption`, and `Voucher.ownerUserId` in schema modules. (rmValdez, 2026-11-05)
  - Created migration `20261105150000_add_reward_redemptions` with seeded catalogue perks for Citizens and Foxers. (rmValdez, 2026-11-05)
  - Enforced owner-only voucher application in `PricingService.evaluateVoucherEligibility`. (rmValdez, 2026-11-05)
  - Implemented `getCatalog`, `getWallet`, and `redeem` in `RewardService` and `RewardRepository` with atomic transaction, balance decrement, lifecycle logging, and single-use voucher creation. (rmValdez, 2026-11-05)
  - Exposed HTTP endpoints `GET /api/v1/rewards/me`, `GET /api/v1/rewards/catalog`, and `POST /api/v1/rewards/redeem`. (rmValdez, 2026-11-05)
  - Created unit tests in `tests/reward-redemption.spec.ts` (6 tests passing). (rmValdez, 2026-11-05)
  - Verified all checks: `pnpm validate` (pass), `pnpm validate:rbac` (pass), `pnpm lint` (pass), `pnpm build` (pass), and unit tests (pass). (rmValdez, 2026-11-05)
  - Opened Pull Request #243 to `staging`: https://github.com/FORHU/fox-passport-republic-api/pull/243 (Closes #239). (rmValdez, 2026-11-05)
- **Next steps:**
  1. Await CI checks and code review on PR #243.
  2. Coordinate with Jahz (As3l) for Web (Issue #220) and Mobile (Issue #326) UI consumption of endpoints.
  3. Prepare Phase 3: 9-Rank badges & level progression ladder (Issue #240).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-api`: `feat/reward-redemption-catalogue` (PR #243 targeting `staging`)
- **Issues:** `fox-passport-republic-api#239` (https://github.com/FORHU/fox-passport-republic-api/issues/239), board status `In review`.
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-05

`done` means acceptance criteria are met and required verification was performed.

## Objective

Deliver the Phase 2 backend reward redemption engine for FoxPassport: an audience-filtered rewards catalogue for Citizens and Foxers, user wallet transaction history endpoints, and concurrency-safe redemption logic that creates owner-scoped vouchers while deducting Coins atomically.

## Affected repositories

- `fox-passport-republic-api`: Data models, migrations, `RewardService`, `RewardController`, and routes.

## Requirements

- **In scope:**
  - `CoinReward` catalogue table (reward options for citizens and Foxers).
  - `CoinRedemption` record linking ledger spend events to generated vouchers.
  - Adding `ownerUserId` to `Voucher` (owner-only restriction).
  - `GET /rewards/me`: Wallet balance & full ledger history.
  - `GET /rewards/catalog`: Filtered by path, minLevel, active status, with `canAfford` calculation.
  - `POST /rewards/redeem`: Atomic balance check, ledger `REDEMPTION` lifecycle row, and Voucher creation.
  - 30-day voucher validity and 50% fee limit enforcement.
- **Out of scope:**
  - Web and Mobile UI integration (handled by Jahz in Issues #220 and #326).
  - 9-Rank badges and level curve backfills (Phase 3, Issue #240).

## Acceptance criteria

- [x] Prisma models and safe SQL migration created and applied cleanly.
- [x] Wallet endpoint `GET /rewards/me` returns spendable coins, pending coins, and chronological ledger events.
- [x] Catalogue endpoint `GET /rewards/catalog` returns eligible rewards based on user role and level.
- [x] Redemption endpoint `POST /rewards/redeem` creates owner-scoped vouchers and deducts Coins atomically.
- [x] Race conditions and concurrent double-spend attempts fail gracefully.
- [x] Comprehensive unit and integration test suite passing.
- [x] All 5 verification checks pass cleanly.

