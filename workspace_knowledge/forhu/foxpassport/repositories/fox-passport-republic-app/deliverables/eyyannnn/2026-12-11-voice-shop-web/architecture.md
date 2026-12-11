---
title: Voice packages and Token top-up on web (app#529)
status: active
updated: 2026-12-11
created_by: eyyannnn
updated_by: []
---

# Architecture

All in `src/features/messages`; no new route.

| Piece | Responsibility |
|---|---|
| `api/voice.ts`, `hooks/useVoice.ts` | `/voice/*` and `/conversations/:id/voice-payer` calls; one Idempotency-Key per purchase until it goes through |
| `components/VoicePayBar` | Above the record button of a paid chat: messages left, stop or resume, pay instead, get messages |
| `components/VoiceShopModal` | Balance, packages (Tokens or money), Token top-ups, purchase history |
| `components/PurchaseReturn` | `/messages?purchase=<id or cancelled>` after Stripe |

The API decides what is on sale: no `voice` on a chat while charging is off, and no money
prices while money sales are off. Needs api#658 (merged) and api#659 for the shop.

**Collisions:** `ChatPanel.tsx` composer and `useSendVoice`, shared with event group chats
(api#645), which carry no `voice` and so are unchanged.

**Gestalt:** common region (pay bar, package rows), proximity (each price beside what it buys),
similarity (money buttons accent, Token buttons grey).
