---
title: Voice messages left and packages in private chats (mobile#663, app#563)
status: active
updated: 2026-12-14
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Voice messages left and packages in private chats (mobile#663, app#563)

## Status and resume point

- **State:** in progress: both PRs open, cards Dev - Done (eyyannnn, 2026-12-14).
- **Done so far:** a card in every paid private chat shows the citizen's own balance ("You have N voice messages left", amber at 5 or fewer, red at 0, with a nudge) and the packages with prices, one tap to buy; shown whoever pays. Mobile [mobile#664](https://github.com/FORHU/fox-passport-republic-mobile/pull/664) (Tokens only; money stays web, mobile#611): analyze clean, messages tests 53 pass, 5 new. Web [app#564](https://github.com/FORHU/fox-passport-republic-app/pull/564) (Tokens and pesos): type check, eslint, messages tests 36 pass, 4 new. No API change.
- **Money (eyyannnn, 2026-12-14, asked by the user):** besides Tokens, citizens can pay for a package with money and top up Tokens with money. Web already had both. Mobile now has a peso button per package (Stripe checkout opens outside the app; balance re-read on return) and a Token top-up row, only when the shop says money is on. Warning put on mobile#664: selling digital goods from the Android app via a web payment page may break Google Play billing rules (mobile#611); merge only once decided. Messages tests 55 pass.
- **Not verified:** the phone run was abandoned (slow first launch, the phone was signed in as another account) and the user asked for Chrome (`flutter run -d chrome --web-port 6003` from the `-mobile-wallet` worktree, last restarted with the money buttons); not yet seen by the user or me. Try it as `voicechat.ana@example.com` (seed api#775; password `Password123!`) with charging on.
- **Next steps:** try both with the seeded accounts; review and merge.
- **Working branches:** `fox-passport-republic-mobile` and `-app`: `feat/voice-wallet-in-chat` (worktrees `-mobile-wallet`, `-app-wallet`).
- **PR mode:** `auto`.

## Objective

A citizen sees how many voice messages they have left and which packages they can buy, inside the chat, so they know when to buy.

## Affected repositories

- `fox-passport-republic-mobile`, `fox-passport-republic-app`.
