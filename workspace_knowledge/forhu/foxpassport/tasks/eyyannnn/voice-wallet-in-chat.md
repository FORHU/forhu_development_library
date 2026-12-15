---
title: Voice messages left and packages in private chats (mobile#663, app#563)
status: active
updated: 2026-12-15
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Voice messages left and packages in private chats (mobile#663, app#563)

## Status and resume point

- **State:** web [app#564](https://github.com/FORHU/fox-passport-republic-app/pull/564) and mobile [mobile#664](https://github.com/FORHU/fox-passport-republic-mobile/pull/664) merged into `staging`, issues app#563 and mobile#663 closed, cards Merged at staging (eyyannnn, 2026-12-15). Follow-ups from the phone check are in the notes below (layout fix and card size, mobile#669).
- **Done so far:** a card in every paid private chat shows the citizen's own balance ("You have N voice messages left", amber at 5 or fewer, red at 0, with a nudge) and the packages with prices, one tap to buy; shown whoever pays. Mobile [mobile#664](https://github.com/FORHU/fox-passport-republic-mobile/pull/664) (Tokens only; money stays web, mobile#611): analyze clean, messages tests 53 pass, 5 new. Web [app#564](https://github.com/FORHU/fox-passport-republic-app/pull/564) (Tokens and pesos): type check, eslint, messages tests 36 pass, 4 new. No API change.
- **Money (eyyannnn, 2026-12-14, asked by the user):** besides Tokens, citizens can pay for a package with money and top up Tokens with money. Web already had both. Mobile now has a peso button per package (Stripe checkout opens outside the app; balance re-read on return) and a Token top-up row, only when the shop says money is on. Warning put on mobile#664: selling digital goods from the Android app via a web payment page may break Google Play billing rules (mobile#611); merge only once decided. Messages tests 55 pass.
- **Web payment check (eyyannnn, 2026-12-15, local `staging`, Stripe test mode, automated Chrome):** ₱50 package by card (balance 0 to 25, both webhooks 200); ₱50 Token top-up (0 to 250 Tokens); 250 Tokens spent on 25 messages (25 to 50, Tokens 0). The ₱100 and ₱200 items, the phone and dev were not tried.
- **Phone check (eyyannnn, 2026-12-15, Pixel 7 emulator, `staging`):** card payment, Token top-up and Token purchase all worked. The packages card broke the chat's bottom bar; fixed on `fix/voice-wallet-layout`, PR open to `staging`.
- **Card size (eyyannnn, 2026-12-15):** hidden while the paying citizen is not low, one line otherwise, full at 5 or fewer; added to mobile#669.
- **Next steps:** merge [mobile#669](https://github.com/FORHU/fox-passport-republic-mobile/pull/669) (layout fix and smaller card); the Google Play billing question for money on Android (mobile#611) is still undecided.
- **Working branches:** `fox-passport-republic-mobile` and `-app`: `feat/voice-wallet-in-chat` (worktrees `-mobile-wallet`, `-app-wallet`).
- **PR mode:** `auto`.

## Objective

A citizen sees how many voice messages they have left and which packages they can buy, inside the chat, so they know when to buy.

## Affected repositories

- `fox-passport-republic-mobile`, `fox-passport-republic-app`.
