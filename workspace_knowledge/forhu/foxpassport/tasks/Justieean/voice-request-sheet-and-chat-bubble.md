---
title: Voice request sheet, sent requests in Messages and chat voice bubble
status: in progress
updated: 2026-12-18
created_by: Justieean
updated_by: []
owner: Justieean
---

# Voice request sheet, sent requests in Messages and chat voice bubble

## Status and resume point

- **State:** in progress. Three PRs open and waiting for review; CI on mobile#728 was still running at the last check.
- **Done so far:** (Justieean, 2026-12-18)
  - Voice request bottom sheet (3 steps plus "Request sent") replaces the old record page and sent page; the review player fills the pill; steps keep one height; the sheet slides in smoothly (`RouteSettled` placeholder, voice card kept alive for a minute). User confirmed the slide is smooth.
  - "Sent requests" section in Messages (pending, declined and expired within 48 h); tap opens the person's Voice card. API change: `GET /voice-requests?box=out` now returns `to` and `expiresAt`.
  - Chat voice bubble restyled to the spec image: 220 by 44, round ends (22) with a 6 px tail corner, round 36 px play button, 45% white bars on my note until heard, grey bars and a red dot on a new note from them, speed chip while playing, "Sent" then "Heard" label, autoplay of the next new note from them.
  - Checks: mobile analyze clean; full `flutter test` 2,589 passed on #715 and 2,619 on #728 (before the last radius change; messages and voice tests, 126, passed after it); API `voice-requests.http.spec.ts` 6 passed, `tsc` clean.
  - Local only, never committed: `prisma/seeder/baguio-events.seeder.ts` (12 published events around Baguio City with map pins, all five categories) in the API preview worktree.
  - Board 29: today's merged items moved to `Merged at staging` and their issues closed (see the three voice tasks).
- **Next steps:** review and merge in order: api#820 and mobile#700 already merged, so retarget api#831 and mobile#715 to `staging` (they are stacked on the citizen-voice branches), check their CI, then merge mobile#728 (it conflicts lightly with #715 in `voice_pill.dart`; both changes are additive). Walk the sent-requests flow and the chat bubble on the Pixel (send, decline, accept; autoplay, speed chip, dot).
- **Working branches:** library `docs/Justieean-foxpassport-workspace`; mobile `feat/voice-request-sheet` (#715, head `2a0f078c`) and `feat/voice-chat-bubble` (#728, head `70b398bf`); api `feat/voice-sent-requests` (#831, head `a9752406`). Preview worktrees (`local/night-out-preview`, never pushed) hold all three.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** none (no issue exists for this work). PRs: api#831, mobile#715, mobile#728.
- **Blockers and open questions:** "Heard" means the other person opened the chat, since the API has no per-note played flag; the red dot and autoplay do not persist after a chat is reopened. Not built from the bubble spec: Sending ring and retry, voice-closed state, transcripts, long-press menu, earpiece switch. Not verified: sent-requests flow end to end, hold gesture on the new sheet, TalkBack, 320 dp, paid top-up round trip, autoplay on a device.
- **Last verified:** 2026-12-18

## Objective

Move the voice request into a bottom sheet, show the citizen's own sent requests in Messages, and bring the chat voice bubble to the new design.

## Affected repositories

- `fox-passport-republic-mobile`: sheet, Sent requests list, chat bubble.
- `fox-passport-republic-api`: `box=out` returns the recipient and expiry.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Justieean/2026-12-18-voice-request-sheet-and-chat-bubble/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Justieean/2026-12-18-voice-request-sheet-and-chat-bubble/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Justieean/2026-12-18-voice-request-sheet-and-chat-bubble/diagrams.md)
