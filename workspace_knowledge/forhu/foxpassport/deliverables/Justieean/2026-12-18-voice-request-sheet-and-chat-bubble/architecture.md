---
title: Voice request sheet and chat bubble: architecture
status: active
updated: 2026-12-18
created_by: Justieean
updated_by: []
---

# Architecture

PRs: api#831, mobile#715, mobile#728. Builds on [2026-12-17-citizen-voice-and-foxer-chat](../2026-12-17-citizen-voice-and-foxer-chat/architecture.md) (api#820, mobile#700, merged to `staging`).

## Rules

- The request flow is one bottom sheet (`FoxSheetPage`) with steps idle, recording, review and sent. The body and controls keep a fixed height so steps cross-fade without shifting.
- The sheet and the Voice card build their content only after the route animation ends (`RouteSettled`), and the card provider stays alive for a minute, so the slide stays at full frame rate.
- `GET /voice-requests?box=out` returns the recipient (`to`) and `expiresAt`. Messages lists pending requests and declined or expired ones within 48 h; accepted and cancelled are hidden.
- `VoicePill` has a `bubble` mode (220 by 44, round ends, 6 px tail corner on the sender's side) with `heard`, `unheard` and `autoplay`. Their notes that were unread when the chat first showed them keep a red dot until played, and the next one starts when one ends.
- "Heard" is the conversation's read mark, not a per-note flag. The API is unchanged for the bubble.
