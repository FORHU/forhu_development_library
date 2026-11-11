---
title: RR-4 Web Stage 1 (Tokens, Paws, Foxer card, specialties, no XP)
status: active
updated: 2026-11-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# RR-4 Web Stage 1 (Tokens, Paws, Foxer card, specialties, no XP)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Branch `feat/rr-4-tokens-wallet-store` from app `origin/staging` `c66a5812`; app#279 moved to `In progress` on board #29. (rmValdez, 2026-11-11)
  - First slice, committed locally: the wallet and rewards store no longer depend on level, rank or XP, so api PR #307 can merge without locking every reward. `shared/api/rewards.ts` drops `level`, `rank`, `history[].xp`, `minLevel`, `levelQualified`. `RewardsStoreModal.tsx` drops the level lock and the "Current Level" line. `RewardsWalletView.tsx` replaces the rank card with a "How Tokens work" card (5 Tokens = ₱1, no expiry, 50% cap). Coins → Tokens in both files. Test updated. (rmValdez, 2026-11-11)
    - Checks: validate, lint (0 errors; 89 warnings, none in changed files), type-check, test (120 files, 847 passed), build: all pass.
  - Second slice on `feat/rr-4-retire-xp-web` (from app `staging` `4adcabf6`), commit `8d5bcc70`, pushed; [app PR #283](https://github.com/FORHU/fox-passport-republic-app/pull/283) open to `staging` (`Part of #279`). Citizen leaderboard retired (Foxer board only; citizen API call, hook and types removed; no `rankTitle` on Foxer rows). Tokens wording on the achievements and rewards pages, the Rewards tab and the passport subtitles. Helpful-vote toast without XP; `xpAwarded` dropped from the vote type. Wallet history fixed: `getRewardsWallet` maps the API's `grant`/`lifecycle` rows (`toWalletHistoryItem`). Before this, every row showed "undefined Tokens" and checkout found no saved voucher codes. `VOUCHER_RETURN` shows "TOKENS RETURNED". (rmValdez, 2026-11-11)
    - Checks: validate, lint (0 errors; 89 pre-existing warnings), type-check, test (120 files, 848 passed), build: all pass.
- **Next steps:**
  1. Get app PR #283 reviewed and merged. It should merge before api RR-1 D7 (Ian) removes `GET /leaderboard/citizens`.
  2. Third slice (J1 rest): XP, level and rank on the passport and profile screens (`PassportClient` progress tab, `PassportSidebarContent`, `PassportBookletCard`, `ProgressDashboard`, `UserJourney`, `PassportMatchesTab`, `PassportProgressTab`, `PublicCitizenProfileView`, `FoxerReputationCard`, `RankBadge`). It must merge before Ian's D6 removes those fields.
  3. J3 after api #312 (Paws) and RR-3: show `paws` ("4.8 Paws · 32", "New"), the Foxer card fields, and specialties.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/rr-4-tokens-wallet-store` (PR #282, merged); `feat/rr-4-retire-xp-web` (PR [#283](https://github.com/FORHU/fox-passport-republic-app/pull/283), open)
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`)
- **Issues:** `fox-passport-republic-app#279` (https://github.com/FORHU/fox-passport-republic-app/issues/279), board status `In progress`
- **Blockers and open questions:** none for the first slice. J3 waits on api RR-2 and RR-3.
- **Last verified:** 2026-11-11

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

The web side of Stage 1 from the [rewards spec](../../../../requirements/xp-and-coins.md): no XP, levels, ranks or citizen leaderboard; Tokens wording; Paws and the Foxer card; Provider specialties. Deliverables J1 to J3 in [deliverables.md](../../../../deliverables/2026-11-11-rewards-revision/deliverables.md).

## Affected repositories

- `fox-passport-republic-app`: wallet, store, passport, leaderboard, Foxer card, apply form and search

## Requirements

- **In scope:** J1, J2, J3.
- **Out of scope:** API changes (RR-1 to RR-3), mobile (RR-5), admin settings screens (Stage 3).

## Acceptance criteria

From app#279: no XP, level, rank or citizen leaderboard anywhere; "Coins" no longer in the UI; the Foxer card shows all five fields with "New" under 5 reviews; a Provider can't submit or save with no specialty; validate, lint, type-check, tests and build pass.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`, each reported as passed, failed, pre-existing, skipped (with reason) or blocked.
