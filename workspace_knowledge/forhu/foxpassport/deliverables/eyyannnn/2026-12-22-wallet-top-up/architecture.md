---
title: Wallet top-up and bought Tokens, architecture
created_by: eyyannnn
updated_by: []
---

# Architecture

No schema change. One response grows, and the app gains a button and a list.

## API (api#880)

- `GET /api/v1/rewards/me` (`RewardService.getWallet`) adds:
  - `purchasedCoins`: `passport.purchasedCoins`, the bought Tokens held.
  - `boughtHistory`: bought Tokens moving, newest first, each `{ id, type: "bought", boughtFor, coinsDelta, messages?, reason, createdAt }`.
- `RewardRepo.getBoughtTokenHistory` reads two existing tables, 50 rows each, on existing indexes:
  - `wallet_purchases` (`[userId, createdAt]`): completed `token_pack` purchases (+`tokens`), and completed purchases with `boughtTokensSpent > 0`, which are voice packages bought with Tokens (−`boughtTokensSpent`). Dated by `completedAt`.
  - `voice_requests` (`[fromId, createdAt]`): accepted requests with `holdBought > 0` (−`holdBought`). Dated by `answeredAt`. Pending holds are left out, as their earned part is.
- `coins` stays earned Tokens only, so the rewards catalogue and redeeming don't change.
- **Why a list of its own:** the web (`toWalletHistoryItem`) and the app builds already out read every `history` line that isn't `lifecycle` as earned. In the app, a top-up in `history` would open the "Tokens earned" reward moment. A separate `boughtHistory` leaves every existing client as it is.
- **No double counting:** the earned part of a voice purchase is already a `REDEMPTION` lifecycle in `history` (`recordEarnedSpend`); `boughtHistory` carries only the bought part.

## App (mobile#771)

- `WalletSummary` reads `purchasedCoins` and `boughtHistory` (0 and empty from an older API). `WalletEntry.boughtFor` marks a bought line; such a line is never a grant, so reward moments can't count it.
- Wallet page:
  - **Balance card:** earned Tokens as before, then "+ N bought Tokens, for voice messages" when there are any.
  - **Buttons:** **Top up Tokens** (primary) and **Redeem rewards** (secondary) sit side by side when both labels fit in half the card at the reader's text size (measured with `TextPainter`), otherwise one above the other.
  - **History:** both lists merged by date. Bought lines say "Bought Tokens · date".
- Titles: "Topped up Tokens", "25 voice messages", "Voice request". Earned Tokens spent on voice messages (`REDEMPTION` with the voice shop's reason) get the same names instead of "Redeemed a reward".
- **Top up:** pushes `RouteNames.voiceTopUp(0)`, the existing `TopUpPage`. It pops `true` after a payment. Stripe's webhook credits the Tokens a moment later, so the wallet is read again up to 5 times, 2 s apart, until `purchasedCoins` changes, stopping if the page closes.

## Collisions (checked 2026-12-22)

- **API:** the only open PR is #878 (ours), which touches no reward or voice-shop file.
- **App:** only `app_en.arb` is shared, with #768 (Justieean), #769 and #770 (ours). The new strings sit beside `rewardsRedeemRewards`.
