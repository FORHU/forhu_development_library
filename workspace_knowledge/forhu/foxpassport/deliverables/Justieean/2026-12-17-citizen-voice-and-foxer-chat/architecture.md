---
title: Citizen voice requests and Foxer chat: architecture
status: active
updated: 2026-12-17
created_by: Justieean
updated_by: []
---

# Architecture

Issues: api#814, mobile#694. Builds on [2026-12-16-voice-requests](../2026-12-16-voice-requests/architecture.md) (api#812, mobile#686, both merged to `staging`).

## Rules

- Citizen to citizen: a private chat starts only from an accepted voice request. Microtransactions are set aside: requests are free for now.
- Citizen to Foxer: a typed chat opens at once, with no accept step.

## API

- `voice-request.service.ts`: `send` stops holding Tokens (`VOICE_REQUEST_PRICE = 0`, hold 0/0). Daily limit and one pending per pair stay. `accept`, `refund` and `sweep` work unchanged on a 0 hold. `card` returns `conversationId` when the pair already has a chat.
- `conversation.service.ts` `startConversation`: either side a Foxer, create `accepted`, no message-request notice. Both citizens and no chat, 403 `VOICE_REQUEST_REQUIRED`; an existing chat is still returned.

## Mobile

- Voice card and record screen work with price 0: no top-up, no Token copy.
- Citizen profile button, post actions and the start-chat route send a citizen to the Voice card (or the existing chat). Foxer profiles keep Message.
- A stale `VOICE_REQUEST_REQUIRED` opens the Voice card.

## Collisions and risks

- The web app still shows Message between citizens and will meet the new 403; no web change here.
- api#658 billing owner (eyyannnn) should hear requests are free for now.
- Removing the hold also removes the passport row lock that made the daily count race-safe; take the lock without spending.
