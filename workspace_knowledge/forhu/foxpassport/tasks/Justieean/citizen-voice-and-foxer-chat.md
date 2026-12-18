---
title: Citizen voice requests and Citizen to Foxer chat
status: done
updated: 2026-12-18
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Citizen voice requests and Citizen to Foxer chat

## Status and resume point

- **State:** done. api#820 and mobile#700 merged into `staging` (2026-12-18); issues api#814 and mobile#694 closed and moved to `Merged at staging` on board 29. The redesigned chat was run on the Pixel; the Block and Report, tap and hold recording walk-through was not confirmed in the record. Follow-up: the chat voice bubble restyle is in [voice-request-sheet-and-chat-bubble](voice-request-sheet-and-chat-bubble.md).
- **Done so far:** (Justieean, 2026-12-17)
  - Free voice requests (api#814, mobile#694) built and tested; the Voice card was redesigned (Follow and Open chat 50/50, ⋯ menu opens upward); email login now reads `/profile` so verified citizens see the request button; `openChatWithUser` moved to `lib/shared/voice/` to pass the feature-isolation CI check.
  - Private voice chat redesign: profile header, "Private voice" subtitle, ⋯ menu with Mute, Pin, Block and Report, safety banner, timeline with date pill, "accepted your request" line and waveform bubbles with time and "Heard". Flat header buttons; the composer fills the bottom inset.
  - Recording: tap (default) or hold, via the shared `VoiceRecorderBar` from #689, with review before send. The task branch merges `feat/voice-comment-review` (five commits), so mobile#700 depends on #689.
  - API: voice chat messages keep length and bars (`voiceDurationMs`, `voiceWaveform`, migration `20261217060000_voice_message_duration_waveform`, optional `waveform` form field); accepting a request copies the hello's length and bars.
  - PRs: api#820 (head `8c702816`) and mobile#700 (head `23de66f7`), both to `staging`. Local checks: mobile analyze clean, 2,569 tests, isolation script exit 0; API tsc, lint, validate and the 3 voice specs. CI passed on both (mobile `build_and_test`, API `Lint, Build & Test`). Both PR bodies updated with this.
  - Seeder `pnpm seed:voice-test` (Event Foxer with a video post, two citizens Ana and Ben) exists locally in the API worktrees only, uncommitted. Ana and Ben's chats, requests, comments, follows and notifications were cleared twice for fresh tests.
- **Next steps:** Paul walks through the redesigned chat on the Pixel (header, timeline, tap and hold recording, Block and Report); restart the API on 6002 so duration and waveform show (the running server predates the new code); fix what shows. Decide whether to commit the seeder. Merge order: api#820 before mobile#700, and #689 before #700. Tell eyyannnn (api#658) that requests are free for now.
- **Working branches:** library `docs/Justieean-foxpassport-workspace`; api and mobile `feat/citizen-voice-and-foxer-chat` (both pushed, clean); preview worktrees `local/night-out-preview` hold the latest merge (never pushed). APK with tap-or-hold installed on the Pixel.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** `fox-passport-republic-api#814`, `fox-passport-republic-mobile#694`, board 29 `In progress`. PRs: api#820, mobile#700.
- **Blockers and open questions:** the web app will hit the new 403; the stray `V` line in mobile `.env.dev` needs deleting; the mic's screen-reader label is the shared "Record a voice comment" (in #689's code).
- **Last verified:** 2026-12-18

## Objective

Citizens reach other citizens only by a private voice request (free for now), and citizens chat with Foxers at once.

## Affected repositories

- `fox-passport-republic-api`: free send, card `conversationId`, `startConversation` rules.
- `fox-passport-republic-mobile`: price-0 Voice card, profile and chat entry points.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-17-citizen-voice-and-foxer-chat/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-17-citizen-voice-and-foxer-chat/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-17-citizen-voice-and-foxer-chat/diagrams.md)

## Requirements

- **In scope:** free voice requests; profile and chat entry points; Foxer typed chat at once.
- **Out of scope:** billing (api#658), web app changes, 18+ check on requests.
