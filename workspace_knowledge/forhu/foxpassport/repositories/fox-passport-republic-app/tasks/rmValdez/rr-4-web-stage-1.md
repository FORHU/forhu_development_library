---
title: RR-4 Web Stage 1 (Tokens, Paws, Foxer card, specialties, no XP)
status: done
updated: 2026-11-12
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# RR-4 Web Stage 1 (Tokens, Paws, Foxer card, specialties, no XP)

## Status and resume point

- **State:** done
- **Done so far:**
  - Branch `feat/rr-4-tokens-wallet-store` from app `origin/staging` `c66a5812`; app#279 moved to `In progress` on board #29. (rmValdez, 2026-11-11)
  - First slice, committed locally: the wallet and rewards store no longer depend on level, rank or XP, so api PR #307 can merge without locking every reward. `shared/api/rewards.ts` drops `level`, `rank`, `history[].xp`, `minLevel`, `levelQualified`. `RewardsStoreModal.tsx` drops the level lock and the "Current Level" line. `RewardsWalletView.tsx` replaces the rank card with a "How Tokens work" card (5 Tokens = ₱1, no expiry, 50% cap). Coins → Tokens in both files. Test updated. (rmValdez, 2026-11-11)
    - Checks: validate, lint (0 errors; 89 warnings, none in changed files), type-check, test (120 files, 847 passed), build: all pass.
  - Second slice on `feat/rr-4-retire-xp-web` (from app `staging` `4adcabf6`), commit `8d5bcc70`, pushed; [app PR #283](https://github.com/FORHU/fox-passport-republic-app/pull/283) open to `staging` (`Part of #279`). Citizen leaderboard retired (Foxer board only; citizen API call, hook and types removed; no `rankTitle` on Foxer rows). Tokens wording on the achievements and rewards pages, the Rewards tab and the passport subtitles. Helpful-vote toast without XP; `xpAwarded` dropped from the vote type. Wallet history fixed: `getRewardsWallet` maps the API's `grant`/`lifecycle` rows (`toWalletHistoryItem`). Before this, every row showed "undefined Tokens" and checkout found no saved voucher codes. `VOUCHER_RETURN` shows "TOKENS RETURNED". (rmValdez, 2026-11-11)
    - Checks: validate, lint (0 errors; 89 pre-existing warnings), type-check, test (120 files, 848 passed), build: all pass.
  - Third slice on `feat/rr-4-passport-no-xp` (built on #283's branch), commit `15f39f50` plus a merge of app `staging`, pushed; [app PR #287](https://github.com/FORHU/fox-passport-republic-app/pull/287) open (`Part of #279`). The Progress tab becomes Badges (badge grid kept). Removed: sidebar rank badge, XP bar and perk level chips; the Matches tab's Global Ranks (old XP top 20) with `getLeaderboard`/`useLeaderboard`; `ProgressDashboard`, `UserJourney`, `CircularProgress`, `RankBadge`. `/progress` redirects to `/passport`. Booklet shows "Citizen". No level or XP on the public profile, no rank on the Foxer reputation card, no XP promises on stamps, achievements, the composer or the investment wizard. Product choice by rmValdez (2026-11-11): remove the XP-only screens, keep badges. (rmValdez, 2026-11-11)
    - Checks after merging `staging`: validate, lint (0 errors), type-check, test (119 files, 842 passed), build: all pass.
    - Not changed: Terms and Privacy still mention XP (FP-8 owner sign-off). Perks stay without level chips (open owner question).
  - app PRs #283 and #287 merged to `staging` 2026-11-11 08:26 UTC. J1 and J2 are done. (rmValdez, 2026-11-11)
  - Found while starting J3: since RR-3 is on `main` (#322), the API accepts only catalog specialties for a Provider (at least one, no cap). But the web apply form hard-coded its list, including "other" (not in the catalog, listed twice), capped choices at 3 and called them optional. So a Provider picking Other was refused on dev. Fix: api [#326](https://github.com/FORHU/fox-passport-republic-api/pull/326) `GET /categories/provider-specialties` (public, the list the API checks against; CI green). App [#289](https://github.com/FORHU/fox-passport-republic-app/pull/289) `feat/rr-4-provider-specialty-options`: the apply form loads it, needs at least one, has no cap for Providers (CI green). Merge #326 before #289. (rmValdez, 2026-11-11)
  - J3a on `feat/rr-4-paws-foxer-card` (built on #289), `5d00306f`; [app PR #290](https://github.com/FORHU/fox-passport-republic-app/pull/290). Leaderboard rows show Paws ("New" under 5 reviews, with the review count), Verified and "Foxer since"; a Specialty filter from the catalog; the Foxer profile shows Paws. Checks: validate, lint, type-check, build pass; test 844/845 (one `middlewareSecrets.test.ts` timeout under load, passes alone twice). (rmValdez, 2026-11-11)
  - J3 rest on `feat/rr-4-specialties-settings-search` (built on #290); [app PR #291](https://github.com/FORHU/fox-passport-republic-app/pull/291). `71b2a67f`: a Specialties panel in profile settings for Providers (`PUT /profile { specialties }`, at least one, the API's refusal message shown, then back to the saved list). `7ddb6c23`: search by specialty, at rmValdez's choice (a Providers tab of people via `GET /users/foxers?roleType=providerFoxer&specialty=`; a Specialty filter "Applies to Providers"; a chip; other sections say it applies to Providers only). Checks: validate, lint, type-check, test (122 files, 850 passed), build pass. (rmValdez, 2026-11-11)
  - api #326 and app #289 merged to `staging` (09:32 and 09:36 UTC): the apply form now loads specialties from the catalog. (rmValdez, 2026-11-11)
  - app #290 and #291 merged to `staging` 2026-11-11 10:00 and 10:01 UTC (CI `Lint, Build & Test` pass on both). J1 to J3 done; app#279 closed (completed) and moved to `Dev - Done` on board #29. (rmValdez, 2026-11-12)
- **Next steps:**
  1. None in this task. The browser check (and, with Ian, the phone check) before the next release to `main` is tracked in [rewards-revision](../../../../tasks/rmValdez/rewards-revision.md).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (checkpoint PR [#149](https://github.com/FORHU/forhu_development_library/pull/149) merged to `staging` 2026-11-11); `fox-passport-republic-app`: `feat/rr-4-tokens-wallet-store` (PR #282, merged); `feat/rr-4-retire-xp-web` (PR [#283](https://github.com/FORHU/fox-passport-republic-app/pull/283), merged); `feat/rr-4-passport-no-xp` (PR [#287](https://github.com/FORHU/fox-passport-republic-app/pull/287), merged); `feat/rr-4-provider-specialty-options` (PR [#289](https://github.com/FORHU/fox-passport-republic-app/pull/289), merged); `feat/rr-4-paws-foxer-card` (PR [#290](https://github.com/FORHU/fox-passport-republic-app/pull/290), merged); `feat/rr-4-specialties-settings-search` (PR [#291](https://github.com/FORHU/fox-passport-republic-app/pull/291), merged; clone checked out here, clean)
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`)
- **Issues:** `fox-passport-republic-app#279` (https://github.com/FORHU/fox-passport-republic-app/issues/279), closed (merged to staging), board status `Dev - Done`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-12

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
