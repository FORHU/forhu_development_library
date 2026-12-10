---
title: Paid voice messaging and Token top-up - deliverables
status: planned
created_by: eyyannnn
updated: 2026-12-10
---

# Deliverables

Each phase can ship on its own.

- [ ] 0. Event group chat on mobile and web (api#645; API in api#656)
- [ ] 1. Private chats between citizens become voice only, free for now
- [ ] 2. Voice packages bought with Tokens, and charging
- [ ] 3. Money on web: Token top-up, and packages bought with money
- [ ] 4. Buying inside the mobile app (store billing)

## Cards (created 2026-12-10, To-Do): api#657, api#658, api#659, app#529, mobile#610, mobile#611

1. **[api] Private chats between citizens are voice only** (phase 1): voice allowed in private chats; typed text refused between two citizens; typed chat with a Foxer unchanged; old chats readable; tests.
2. **[api] Voice message packages and charging** (phase 2): packages and balance; payer is the starter; replies counted; other side waits for the payer; stop paying; take over at zero; nothing counted on failure; tests including two sends at one message left.
3. **[api] Token top-up, and buying voice packages with money or Tokens** (phases 2 and 3): packages bought with Tokens or money; Token packs; bought and earned balances apart; Stripe checkout and webhook, never credited twice; purchase history; tests.
4. **[app] Voice chats, packages and top-up on web** (phases 1 to 3): record and play; messages left beside the record button; buy and top up; stop paying; Gestalt.
5. **[mobile] Voice chats and packages on mobile** (phases 1 and 2): record and play; messages left; buy with Tokens; stop paying; microphone permission and recording and playback packages.
6. **[mobile] Buy Tokens and packages in the app** (phase 4): Apple and Google billing; developer account setup; receipts checked by the API.
