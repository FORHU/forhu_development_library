---
title: Comment → private voice — architecture
created: 2026-12-15
updated: 2026-12-15
created_by: Justieean
updated_by: []
---

# Comment → private voice — architecture

Task: [voice-comments-private-voice](../../../tasks/Justieean/voice-comments-private-voice.md). PR: [mobile#678](https://github.com/FORHU/fox-passport-republic-mobile/pull/678).

## Decisions

- **Build beside the existing voice shop, mock only.**
  - The API already has voice-only Citizen chats and pay-per-message voice packages.
  - It has no voice comments, no voice requests and no Token holds.
  - The new model sits behind repositories, and the mock backend (`MockInterceptor` with `VoiceDemoBackend`) answers them.
- **No new packages.** Recording uses `record` and playback uses `video_player`.
- **Shared code** goes in `lib/shared/voice/`:
  - the domain rules
  - the recorder, moved from messages
  - the voice pill, waveform, transcript and hold-to-record widgets
  - the request repository
- **Screens:**
  - in `lib/features/messages/presentation/private_voice/`
  - the comments changes in `republic`
  - Features reach each other through routes only, which keeps `check_feature_isolation.sh` green.
- **One voice-only rule:** `isVoiceOnlyChat` in `lib/shared/voice/domain/voice_chat_rules.dart`.
  - A chat opened by a voice request is voice only. A chat with a Foxer keeps text.
  - It is unit tested, and `Conversation.isVoiceOnly` calls it for one-to-one chats.
- **"18+ verified"** means identity verified, because there is no age field. The server must check age (Pending).

## Missing API endpoints (contracts)

- `POST /feed/:postId/comments/voice`
  - Takes the audio upload, `durationMs`, `waveform` (0–1 values) and `parentId?`.
  - Returns the comment with `voice {url, durationMs, waveform, transcript|null}`.
- `GET /feed/:postId/comments`
  - Adds `counts {all, voice, text}`.
  - Adds `voice`, `pinned` and `likedByCreator` to each comment.
- `GET /users/:id/voice-card`
  - Returns `{id, name, imageUrl, verified, roles, isFoxer, intro?, sharedEvent?, friendsInCommon[], acceptsFrom, canRequest, price, following}`.
- `GET|PUT /users/me/voice-request-settings`
  - Body and response: `{acceptsFrom: everyone|following|nobody}`.
- `GET /voice-requests?box=in|out[&within=24h]` lists requests.
- `GET /voice-requests/:id` returns one request with `from`, `hello`, `foundIn` and `stamps`.
- `POST /voice-requests`
  - Takes the hello upload (30 s or less), `toId` and `contextPostId`, and holds 50 Tokens.
  - Errors: 402 `INSUFFICIENT_TOKENS`, 429 `RATE_LIMITED` (10 a day), and 403 when the recipient doesn't accept requests.
- `POST /voice-requests/:id/accept` charges the hold and returns `{conversationId}`.
- `POST /voice-requests/:id/decline` refunds the hold.
- A request still pending after 48 h expires and is refunded.
- `GET /conversations/:id/private-voice`
  - Returns `{conversationId, other, request, notes[{id, senderId, createdAt, heardAt, voice}]}`.
- `POST /conversations/:id/voice` sends a note. It returns 403 after the window ends.
- `POST /conversations/:id/notes/:noteId/heard` marks a note as played.
- `POST /conversations/:id/voice-window/extend`
  - Charges 30 Tokens for another 24 h. Returns 402 when the balance is short.
- A conversation gains `openedByVoiceRequest`.

## Collisions

- The branch is stacked on #673 (comments sheet handle), which must merge first.
- The API dev seed (`chore/voice-demo-seed`, `pnpm seed:voice-demo`) is kept local.
