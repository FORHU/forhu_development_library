---
title: Voice comments and voice requests: architecture
status: active
updated: 2026-12-16
created_by: Justieean
updated_by: []
---

# Architecture

Issues: api#810, mobile#681. Mobile base: PR mobile#678.

## Model

A voice request gates first contact only. Send holds 50 Tokens; accept charges them; decline, block or 48 h without an answer refunds them. After accept the chat is an ordinary citizen voice chat billed by voice-message packages (api#658). No reply window, Extend or Heard. Transcripts are always null.

## API

- `PostComment` gains `voiceUrl`, `voiceDurationMs`, `voiceWaveform`.
- New `VoiceRequest` table (sender, recipient, hello recording, hold split bought/earned, status, expiry, conversation) with one pending request per pair.
- `User.voiceRequestsFrom`: everyone, following, nobody.
- New `src/modules/voice-requests/`; expiry sweep job.
- Reuses `convertVoice`, `S3Svc.uploadVoice`, `VoiceShopRepo.spendTokens`.

## Mobile

Repositories point at the real endpoints; voice features get their own `VOICE_REQUESTS` flag instead of `USE_MOCK`; the window chat page is removed and accepted requests open the existing chat.

## Collisions and risks

- `feed.service.ts` comments and `conversation.service.ts` list are shared with other work.
- The api#658 billing owner (eyyannnn) has not agreed to request-then-packages.
- `toId` has no foreign key, so a deleted recipient still leads to a refund.
- Daily limit is 10 requests (the app's rule); no `Idempotency-Key`, the one-pending-per-pair index covers double sends.
- A refund must restore the bought/earned Token split, so it is stored on the request.

```mermaid
sequenceDiagram
  Sender->>API: POST /voice-requests (hello)
  API->>API: hold 50 Tokens
  Recipient->>API: accept
  API->>API: charge, create conversation
  Note over API: decline or 48 h: refund
```
