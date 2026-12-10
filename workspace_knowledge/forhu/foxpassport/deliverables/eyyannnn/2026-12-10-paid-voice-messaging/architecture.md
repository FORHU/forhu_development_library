---
title: Paid voice messaging and Token top-up - architecture
status: planned
created_by: eyyannnn
updated: 2026-12-10
---

# Architecture

Phase 1 (voice-only citizen chats, free) is being built under api#657. Buying Tokens changes the rewards spec (`requirements/xp-and-coins.md`, §6.5); the team agreed on 2026-12-10.

## The rule (decided 2026-12-10)

| Chat | How | Cost |
|---|---|---|
| Private, both are citizens | Voice | One person's package, replies included |
| Private, either is a Foxer | Typed | Free |
| Event group chat | Voice | Free (api#645, unchanged by this plan) |

- **Packages.** A citizen has a number of voice messages left, across all their private chats. Every voice message in a chat they pay for takes one, from either side. Listening is free.
- **Who pays.** Whoever started the chat. At zero, both stop; the other person may buy and take over.
- **Protection.** The other person can send only after the payer has sent, and the payer can stop paying for a chat at any time.
- **Topping up.** A package is bought with money or with Tokens. Tokens are earned, or bought with money.

## Assumed, not yet confirmed

- A "Foxer" is a venue, provider or event Foxer, a Partner or an admin, as in api#644. Checked when a message is sent.
- Old typed chats between citizens stay readable; no new typing.
- Bought Tokens buy voice packages only, never discounts or vouchers, and are not refundable except for a failed or double charge.
- A voice message that fails to save is not counted. Deleting a sent one returns nothing.
- A message request that is declined returns the message to the payer (decided 2026-12-10).

## Prices (starting values, set by an admin; packages changed to start at ₱50 on 2026-12-10)

At the current 5 Tokens = ₱1.

| Voice package | Money | Tokens |
|---|---|---|
| 25 messages | ₱50 | 250 |
| 60 messages | ₱100 | 500 |
| 130 messages | ₱200 | 1,000 |

Token top-ups: ₱50 = 250, ₱100 = 500, ₱200 = 1,000.

## Data

- `VoicePackage`: messages, price in pesos, price in Tokens, active.
- `VoiceBalance`: messages left, one per citizen, with an append-only `VoiceEntry` (purchase, spend, return) keyed so nothing counts twice.
- `Conversation`: `payerId` and whether the payer stopped.
- `Passport.purchasedCoins`: bought Tokens, apart from earned `coins`. A package spends bought Tokens first, since earned ones have other uses.
- `TokenPack` and `WalletPurchase` (api#659): the top-ups on sale, and what was bought (voice package or Tokens), with the Stripe session. A card purchase pays no invoice.
- Two switches, both off: `voice.chargingEnabled` (charging and buying with Tokens) and `voice.moneySalesEnabled` (selling for money, waiting on the legal check).

## How it works

- Sending takes one message with a conditional update (`remaining > 0`) in the same transaction that saves it, so two sends at zero can't both pass.
- Voice upload reuses api#656 (`POST /conversations/:id/voice`), opened to private chats between citizens.
- Money goes through Stripe Checkout, confirmed by the existing `checkout.session.completed` webhook with its idempotency.
- `GET /conversations` says for each chat: voice or typed, who pays, messages left, and whether this person may send.

## Blockers and risks

- **App stores:** Tokens and packages sold inside the phone apps must generally use Apple's and Google's billing (15 to 30%). Web first.
- **Legal:** selling stored credit may carry obligations in the Philippines. The owner should check.
- **Spec change:** buying Tokens needs the rewards spec updated and agreed.

## Open

None of the earlier questions: prices, returning a declined message and the team's agreement to Token top-up were all confirmed on 2026-12-10. The legal check and app store billing above still stand.
