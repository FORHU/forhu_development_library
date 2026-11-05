---
title: Rewards wallet on mobile (Coins chip, Wallet, Rewards, Redeem)
status: active
updated: 2026-11-05
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Rewards wallet on mobile

## Status and resume point

- **State:** in progress. Built and tested with a mocked API; not yet run against the real API or on a phone.
- **Issue:** `fox-passport-republic-mobile#326` (https://github.com/FORHU/fox-passport-republic-mobile/issues/326), board status `In progress`, assigned to eyyannnn.
- **Done so far (eyyannnn, 2026-11-05):**
  - Read the requirements PDF (XP, Coins, ranks, achievements and leaderboards, draft 2026-11-04) and what already exists: API ledger and `RewardService` merged (#238, PR #241, rmValdez); redemption endpoints `GET /rewards/me`, `GET /rewards/catalog`, `POST /rewards/redeem` in API PR #243 (rmValdez), merged into `staging` on 2026-11-05. Its migration also seeds the catalogue: booking vouchers of 20, 50, 100, 250 and 500 pesos for citizens, and boosts and fee discounts for Foxers.
  - New `lib/features/rewards/` (domain models, repository and providers, Wallet page, Rewards page, redeem sheet), a shared `CoinsChip` and `WalletRow` in `lib/shared/widgets/coins_chip.dart`, routes `/wallet` and `/rewards`, endpoint constants, and the strings.
  - Coins chip in the Home header; Wallet row under the level bar on the Passport (a new `heroFooter` slot on `CitizenProfileView` and `CitizenHero`). Both take no room when the balance cannot be had.
  - 20 new tests (parsing, repository, Wallet, Rewards, redeem, chip and row). Full suite 1302 pass, analyze and format clean, no feature imports another feature.
- **Next steps:**
  1. Run the API from `staging` locally, give the account some Coins, and try the flow on the phone: chip, Wallet, Rewards, redeem, voucher code.
  2. API PR #243 is now merged into `staging` (seen 2026-11-05), so the endpoints exist there. Run the API from `staging` (the local database still needs `prisma migrate deploy`, which is not applied yet), try the flow, then open the mobile PR to `staging` (`Closes #326`).
  3. Not in this slice: voucher selection in the booking review sheet (the issue lists it; needs a look at checkout and the API's voucher check), pending Coins unlock dates (the API returns only a total), the reward sheet after an event, How Coins work, ranks (#327), the tour and Getting started checklist.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/rewards-wallet` (from `staging`, commit `acc00dc`, pushed 2026-11-05, no pull request yet).
- **Blockers and open questions:** the local database is behind on migrations (not applied; needs a go-ahead). Reward `rewardType` values are unknown to the app, so "Discounts" are rewards with a Peso or percentage amount and the rest are "Perks". The doc's open decisions (level curve, margin, expiry, Foxer catalogue) do not block this slice.
- **Last verified:** 2026-11-05 (mobile: `flutter test` 1302 pass, analyze and `dart format` clean; against a mocked API only).

## Objective

Let a citizen see their Coins, see what they can buy, and redeem a discount voucher, as in section 7 and 11.4 of the XP and Coins requirements.

## Affected repositories

- `fox-passport-republic-mobile`: the whole slice.
- `fox-passport-republic-api`: owned by rmValdez (#238, #239, #240); read only.

## Requirements

- **In scope:** Coins chip, Wallet (balance, pending, history), Rewards catalogue (affordable, almost, locked by level), redeem sheet and voucher.
- **Out of scope:** see Next steps 3.

## Acceptance criteria

- Clean feature isolation, `flutter gen-l10n`, `dart format`, `flutter analyze` clean, widget and unit tests passing (met).
- The flow works against the real API and on a phone (pending).

## Progress log (eyyannnn, 2026-11-05, later)

- **Pull requests (all to `staging`, CI `build_and_test` passing on the first two):** #328 Rewards (closes #326); #331 How XP and Coins work (closes #330, merge after #328); #334 Citizen first-run tour (closes #333, independent). Branch `feat/rank-name` (#332, rank name on the Wallet and Passport row) is pushed but has no pull request until #328 merges, because it builds on that branch.
- **Verified against the real API (local database migrated, seeded citizen):** `GET /rewards/me`, `GET /rewards/catalog` match the models field for field; `POST /rewards/redeem` without Coins answers 400 `{message: "Insufficient coins. Required: 100, Available: 0."}`, shown as the message. Not verified: a successful redemption (the account has 0 Coins), and any screen on a phone.
- **Found:** the API has reward rules for `finish_intro`, `complete_profile` and `verify_identity`, but nothing in `src/` grants them, so the Getting started checklist cannot honestly show those rewards yet. Also still missing in the API: `POST /onboarding/:step` (server flag and the tour reward), action endpoints returning `xpAwarded`/`coinsAwarded` (for the reward sheet), ranks and the level curve (#240), achievements, leaderboards, streaks, referrals.
- **Housekeeping:** closed delivered issues API #225, #229, #232 and mobile #320 (their pull requests are merged into `staging`) and set them to Dev - Done on the board.
