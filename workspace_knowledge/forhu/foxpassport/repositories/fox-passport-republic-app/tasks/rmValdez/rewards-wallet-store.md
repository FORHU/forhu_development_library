---
title: FE (Web) — Citizen Wallet, Rewards Store & Voucher Checkout Integration
status: done
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FE (Web) — Citizen Wallet, Rewards Store & Voucher Checkout Integration

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-app/tasks/rmValdez/rewards-wallet-store.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Fast-forwarded web `staging` to `origin/staging` (`3e19c078`). (rmValdez, 2026-11-05)
  - Created dedicated task branch `feat/rewards-wallet-store` without tracking base. (rmValdez, 2026-11-05)
  - Implemented shared rewards API client and types in `src/shared/api/rewards.ts`. (rmValdez, 2026-11-05)
  - Implemented React Query hooks in `src/features/gamification/hooks/useRewards.ts`. (rmValdez, 2026-11-05)
  - Built `RewardsWalletView` component featuring spendable/pending coin summaries, rank badges, and filterable ledger history. (rmValdez, 2026-11-05)
  - Built `RewardsStoreModal` component with level qualification gates, minimum booking subtotal calculation (50% fee limit), and instant copyable voucher code dialog. (rmValdez, 2026-11-05)
  - Created dedicated `/passport/rewards` route and integrated Rewards tab into `PassportClient`, `PassportSidebarContent`, and `MobilePassportView`. (rmValdez, 2026-11-05)
  - Integrated auto-display of redeemed Coin Vouchers into `EventPaymentPanel` with one-click application and Foxer payout preservation notice. (rmValdez, 2026-11-05)
  - Added unit test suite in `src/__tests__/rewards/rewardsWallet.test.tsx` (2/2 passing) and verified `EventPaymentPanel.test.tsx` (4/4 passing). (rmValdez, 2026-11-05)
  - Verified all 5 checks: `pnpm validate` (pass), `pnpm lint` (pass), `pnpm type-check` (pass), `pnpm test` (pass), and `pnpm build` (pass, 51/51 routes). (rmValdez, 2026-11-05)
  - Opened Pull Request #222 targeting `staging`: https://github.com/FORHU/fox-passport-republic-app/pull/222 (Closes #220). (rmValdez, 2026-11-05)
- **Next steps:**
  1. Await CI checks and code review on PR #222.
  2. Implement Mobile Flutter Rewards Wallet & Voucher Sheet (Issue #326).
  3. Coordinate with team on Phase 3: 9-Rank badges and progression ladder (Issue #240 / #221 / #327).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - `fox-passport-republic-app`: `feat/rewards-wallet-store` (PR #222 targeting `staging`)
- **Issues:** `fox-passport-republic-app#220` (https://github.com/FORHU/fox-passport-republic-app/issues/220), board status `In review`.
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-05

`done` means the acceptance criteria are met and the required verification was performed.

## Objective

Implement the Citizen Rewards Wallet, Rewards Store Catalog, and single-use voucher checkout integration in the Next.js web application (`fox-passport-republic-app`), consuming the verified backend APIs (`/api/v1/rewards/me`, `/catalog`, `/redeem`).

## Affected repositories

- `fox-passport-republic-app`: Rewards wallet UI, rewards catalog view/modal, checkout voucher integration.

## Requirements

- **In scope:**
  - Wallet balance cards for Spendable Coins, Pending Coins, Level, and Rank.
  - Transaction ledger history with status badges (`EARNED`, `REVERSED`, `REDEMPTION`, `RELEASED`).
  - Rewards Catalog grid with audience filtering (`citizen`), coin costs, minLevel requirements, and minimum booking subtotal warnings.
  - Interactive redemption dialog with optimistic feedback and instant voucher code presentation.
  - Checkout drawer voucher selection displaying eligible redeemed coin vouchers with minimum subtotal validation.
- **Out of scope:**
  - Mobile Flutter client (Issue #326).
  - 9-Rank badges and progression ladder visual backfill (Issue #221).

## Acceptance criteria

- [x] Wallet and rewards components adhere to Tailwind design tokens and layout boundaries.
- [x] Rewards catalog handles affordability and level qualification dynamically.
- [x] Voucher redemption invokes backend API and immediately provides voucher details.
- [x] Checkout applies owner-only coin vouchers with correct minimum booking subtotal rules.
- [x] Proportional verification checks pass cleanly (`pnpm validate`, `pnpm type-check`, `pnpm lint`, `pnpm test`, `pnpm build`).

