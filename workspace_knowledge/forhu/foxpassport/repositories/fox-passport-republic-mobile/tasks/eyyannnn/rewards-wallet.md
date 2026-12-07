---
title: Rewards wallet on mobile (Coins chip, Wallet, Rewards, Redeem)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Rewards wallet on mobile

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. Everything is merged into `staging` (#328, #331, #334, #336, #337, #338; issues #326, #330, #332, #333, #335 closed 2026-11-06). What is left: a phone check, a real redemption, and the items waiting on the API.
- **Issues:** mobile #326 Rewards (closed, merged to staging), #330 How XP and Coins work (in progress, PR #331), #333 Citizen tour (in progress, PR #334), #332 Rank name on the Wallet and Passport (in progress, branch pushed, no PR yet), #335 Foxer rank, level and Coins in every space (in progress, branch pushed, no PR yet); all on board 29. https://github.com/FORHU/fox-passport-republic-mobile/issues/326
- **Done so far (eyyannnn, 2026-11-05):**
  - Read the requirements PDF (XP, Coins, ranks, achievements and leaderboards, draft 2026-11-04) and what already exists: API ledger and `RewardService` merged (#238, PR #241, rmValdez); redemption endpoints `GET /rewards/me`, `GET /rewards/catalog`, `POST /rewards/redeem` in API PR #243 (rmValdez), merged into `staging` on 2026-11-05. Its migration also seeds the catalogue: booking vouchers of 20, 50, 100, 250 and 500 pesos for citizens, and boosts and fee discounts for Foxers.
  - New `lib/features/rewards/` (domain models, repository and providers, Wallet page, Rewards page, redeem sheet), a shared `CoinsChip` and `WalletRow` in `lib/shared/widgets/coins_chip.dart`, routes `/wallet` and `/rewards`, endpoint constants, and the strings.
  - Coins chip in the Home header; Wallet row under the level bar on the Passport (a new `heroFooter` slot on `CitizenProfileView` and `CitizenHero`). Both take no room when the balance cannot be had.
  - 20 new tests (parsing, repository, Wallet, Rewards, redeem, chip and row). Full suite 1302 pass, analyze and format clean, no feature imports another feature.
  - #330 "How XP and Coins work" screen (four cards, opened from Settings, says only what is live) in PR #331. (eyyannnn, 2026-11-05)
  - #333 Citizen first-run tour (five spotlight cards, once per account on the device, replay from Settings; nothing is paid or reported to the server) in PR #334. (eyyannnn, 2026-11-05)
  - #332 Rank name and level on the Wallet card and the Passport Wallet row (branch `feat/rank-name`). (eyyannnn, 2026-11-05)
  - #335 Foxer rank, level and Coins chip on every space Overview, read through `GET /rewards/me?path=` (branch `feat/foxer-progress`). (eyyannnn, 2026-11-05)
  - Fixed the strings conflicts that #328 caused on #331 and #334 by merging `staging` into both (no force-push). (eyyannnn, 2026-11-05)
- **Next steps:**
  1. Done: all pull requests merged into `staging` on 2026-11-05 and 2026-11-06.
  2. Done 2026-11-06: PRs opened, #332 → [#337](https://github.com/FORHU/fox-passport-republic-mobile/pull/337) (CI pass), #335 → [#338](https://github.com/FORHU/fox-passport-republic-mobile/pull/338) (stacked on #337, merge it first). #331 and #334 are already in `staging`. A Settings test that failed on `staging` (tour row not scrolled to) is fixed in [#336](https://github.com/FORHU/fox-passport-republic-mobile/pull/336) (CI pass); both branches carry that fix.
  3. Give a test account some Coins and try a real redemption and the voucher at booking; try the screens on a phone (the Wallet needs the API with the reward migrations, applied on the local database 2026-11-05).
  4. Not built, waiting on the API: Getting started checklist and tour reward (no `POST /onboarding/:step`; the one-time rules are never granted), reward sheet after an action, ranks and badges (#240), Foxer Score, leaderboards, achievements, Foxer Coins rules, and the Foxer rewards catalogue (redeeming a boost or fee discount only returns a voucher today).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/how-coins-work` (#331), `feat/citizen-tour` (#334), `feat/rank-name` (pushed), `feat/foxer-progress` (pushed, on top of rank-name); all pushed and clean. The rewards branch `feat/rewards-wallet` is merged.
- **Blockers and open questions:** none for the pull requests. A successful redemption is not verified (the test account has 0 Coins; giving it Coins needs a go-ahead for a throwaway script). Foxer-path levels can look low for accounts with the merged `providerFoxer` role, because some XP is still granted on the old per-role paths (API data, not the app).
- **Last verified:** 2026-11-06 (full mobile run: 1320 on #337, 1332 on #338; format and analyze clean; not seen on a phone).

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
