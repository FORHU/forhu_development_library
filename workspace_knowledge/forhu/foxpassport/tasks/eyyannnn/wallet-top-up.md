---
title: Top up Tokens from the Wallet, and show bought Tokens
status: done
created: 2026-12-22
updated: 2026-12-23
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-api, fox-passport-republic-mobile]
---

# Top up Tokens from the Wallet, and show bought Tokens

**Issues:** FORHU/fox-passport-republic-mobile#771, FORHU/fox-passport-republic-api#880: both closed (merged to staging). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-22-wallet-top-up](../../deliverables/eyyannnn/2026-12-22-wallet-top-up/deliverables.md)

## Objective

The owner asked for a top-up option in the Wallet, and chose to show bought Tokens there too (2026-12-22). Bought Tokens buy voice messages only, so they stay apart from the earned Tokens that pay for rewards.

## Status and resume point

- **State:** done. Both PRs merged into `staging` (#881 earlier; #773 by rmValdez on 2026-12-23); #880 and #771 closed (merged to staging).
- **Added (2026-12-23): Top up and Redeem side by side.** Mobile #773 commit 0154e1f8: the buttons stacked on most phones because the full labels did not fit half the card; they now stay side by side as "Top up" and "Redeem" (`rewardsTopUpShort`, `rewardsRedeem`) and stack only with very large text. New test at 393 wide. Full suite 2,914 passed; one unrelated voice recorder test failed under load and passed 3 of 3 alone. Merged into `local/preview-demo` (76aa8c84).
- **Screen check fixes (2026-12-23):** commit 8833d655 on `feat/wallet-top-up`, pushed. The Wallet no longer says "No Tokens yet" under a balance (only when there are no Tokens at all); Top up Tokens labels its balance "Bought Tokens, for voice messages"; Token counts have thousands separators. Tests: a Wallet test and `top_up_page_test.dart`. Full suite 2,914 passed; format, analyze, isolation clean. #773's description updated. In the phone build (000a0193).
  - API: [FORHU/fox-passport-republic-api#881](https://github.com/FORHU/fox-passport-republic-api/pull/881) to `staging` (Closes #880), branch `feat/wallet-bought-tokens` at fb0248b8 (worktree `scratchpad/api-wallet`, clean). CI: Lint, Build & Test, Vercel passed.
  - App: [FORHU/fox-passport-republic-mobile#773](https://github.com/FORHU/fox-passport-republic-mobile/pull/773) to `staging` (Closes #771), branch `feat/wallet-top-up` at ffb6e058 (worktree `scratchpad/mobile-wallet`, clean). CI: build_and_test passed.
- **Done:**
  - API: `GET /rewards/me` adds `purchasedCoins` and `boughtHistory` (top-ups, bought Tokens spent on packages and accepted voice requests); `history` and `coins` unchanged. A list of its own because the web and current app builds read every `history` line that isn't `lifecycle` as earned (the app would greet a top-up as Tokens earned).
  - App: Top up Tokens beside Redeem rewards (stacked when the labels don't fit), the wallet read again after a payment until the bought Tokens change, the bought Tokens line, bought lines in History; earned Tokens spent on voice messages named like the bought ones instead of "Redeemed a reward".
- **Checks (2026-12-22):**
  - API: prettier, `eslint src` (0 errors) and `tsc` clean; full suite 390 files, 5,028 tests passed.
  - App: format, `gen-l10n`, analyze (no issues) and feature isolation clean; full suite 2,907 tests passed. Test merges with #768, #769 and #770 (all touch `app_en.arb`) are clean.
- **Local preview:** API `local/preview-reels` merged it (57cab53f); the user's dev server restarted on its own. Phone `local/preview-demo` merged it (58df2f07); Homebrew `gen-l10n`, analyze 0 errors. Press ▶ in Xcode to load it.
- **Changed after a test top-up (2026-12-22):** the user's 250-Token top-up was credited 10 s after paying, but the Tokens chip and the Wallet's big number counted earned Tokens only, so nothing seemed to happen. The user chose to show the total with the split. Commit d39843ce on `feat/wallet-top-up` (PR #773 and issue #771 descriptions updated):
  - The Wallet's balance is earned plus bought, with "250 bought, for voice messages · 1,240 earned, for rewards" under it.
  - The Tokens chip, the Passport's Wallet row and the daily login's Balance show the same total. The Rewards page keeps earned Tokens only, labelled "Earned, for rewards".
  - Seven Token changes in chats now call `refreshWallet`.
  - Checks: format, analyze and isolation clean; 2,911 of 2,912 tests passed. The one failure, `voice_recorder_bar_test` "hold and let go goes to review", isn't touched by the change and passed 3 times alone.
  - Phone `local/preview-demo` merged it (b2b024a9); analyze 0 errors. CI on #773 at d39843ce: build_and_test passed (6m44s). Later merged with saved cards in the phone preview (b2da438d); `wallet_page.dart` is changed by both #773 and #777.
- **Next:** none.
- **Note:** a local `.env` with the voice shop switches on fails `voice-shop.http.spec.ts` "sells nothing until the switches are on"; the worktree's copy has them removed.
- **Last verified:** 2026-12-23.
