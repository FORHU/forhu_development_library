---
title: Voice message packages and charging (api#658) - design
status: approved
created_by: eyyannnn
updated: 2026-12-10
---

# api#658 design: balances and charging

Approved 2026-12-10. Rules and prices are in [`architecture.md`](architecture.md). This card charges for messages; selling packages is api#659.

## 1. What this card can and can't ship alone

Nothing sells a package until api#659. Charging switched on by itself would stop every chat between citizens. So charging sits behind the admin reward setting `voice.chargingEnabled` (env default `VOICE_CHARGING_ENABLED=0`), **off by default**, turned on once buying is live. Everything below is built and tested with it on.

## 2. Data

| Table | Fields | Notes |
|---|---|---|
| `VoiceBalance` | `userId` (unique), `remaining` | Messages left. A database check keeps it at 0 or more |
| `VoiceEntry` | `userId`, `delta`, `type` (`purchase`, `spend`, `returned`), `conversationId`, `messageId`, `key` (unique), `createdAt` | Append-only. No foreign key to the chat, so the history survives a declined request |
| `VoicePackage` | `messages`, `pricePhp`, `priceTokens`, `active` | Seeded with 10, 30 and 100 |
| `Conversation` | adds `voicePayerId`, `voicePayingStoppedAt` | Empty payer means the person who started the chat |

`VoiceBalance` can never differ from the sum of its entries: both change in one transaction.

## 3. Sending

1. Check first, before the clip is converted: member, not blocked, voice-only chat, and **may send** (below).
2. Convert and upload.
3. In **one transaction**: take one message (`update where userId = payer and remaining > 0`), save the message, write the `spend` entry with key `spend:<senderId>:<Idempotency-Key, or messageId>`.
4. Nothing taken → refuse and delete the uploaded file. Any error → the transaction rolls back, so nothing is counted.
5. Only after commit: socket events and notifications.

**Two messages at once with one left:** the update locks the balance row, so the second one finds 0 and is refused.

**A retry after a lost connection** would save and charge twice. The client sends an `Idempotency-Key` with the clip; a repeat returns the first message.

## 4. Who may send

| Sender | Allowed when |
|---|---|
| The payer | Paying is not stopped and their balance is above 0 |
| The other person | The same, **and** at least one message in this chat has been charged to the current payer |

Free, never charged: event group chats, chats with a Foxer, listening, and a Republic post shared on its own.

If either person becomes a Foxer, the chat turns typed and nothing is charged.

## 5. Stopping and taking over

`POST /conversations/:id/voice-payer`

- `{ "action": "stop" }`: the payer only. Neither can send until the payer resumes or the other takes over.
- `{ "action": "resume" }`: the payer only.
- `{ "action": "take" }`: the other person, only while the payer has stopped or has 0, and only with a balance of their own.

Taking over is always a tap. A balance is never spent because the other person's ran out. The new payer keeps paying until they stop or run out, even if the first one buys again.

## 6. Declined message requests

Declining deletes the chat. In the same transaction, the messages spent in it go back to whoever paid, as a `returned` entry with key `return:<conversationId>:<userId>:<returns so far>`. Blocking a request that is still waiting returns them the same way; the chat stays.

## 7. What the clients are told

`GET /conversations`, per voice-only private chat:

```json
{ "voice": { "charged": true, "payerIsMe": true, "remaining": 12, "stopped": false, "canSend": true, "canTakeOver": false, "reason": null } }
```

`remaining` is shown to the payer only. `reason` is one of `VOICE_EMPTY` (402), `VOICE_PAYER_STOPPED` (403) or `VOICE_WAIT_FOR_PAYER` (403), the same codes a refused send returns.

`GET /voice/balance` returns `remaining` and the history.

## 8. Tests

- Each side's message takes one from the payer; listening takes none.
- Two sends at once with one left: one succeeds, balance 0.
- A failed save or upload counts nothing; a retried request counts once.
- The other person waits for the payer; stop, resume and take over.
- Declined request returns everything spent in it, once.
- Event chats and Foxer chats are never charged; setting off means nothing is.

## 9. Decided 2026-12-10 (all four suggestions accepted)

1. **Free messages to start with?** With charging on, a new citizen can't reply to or message anyone until they buy. Suggestion: none, as agreed, but decide knowing it.
2. **Blocked instead of declined:** return the messages too? Suggestion: yes, treat a block of a pending request as a decline.
3. **Taking over by tap** (section 5) rather than automatically. Suggestion: by tap.
4. **Order:** this card first with the setting off, then api#659, then turn it on. Suggestion: yes.
