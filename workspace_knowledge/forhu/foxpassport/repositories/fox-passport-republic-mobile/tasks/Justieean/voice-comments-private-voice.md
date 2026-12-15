---
title: Comment → private voice (voice comments, Voice card, private voice requests)
status: in progress
created: 2026-12-15
updated: 2026-12-15
created_by: Justieean
updated_by: []
owner: Justieean
---

# Comment → private voice

## Status and resume point

- **State:** in progress. The PR is open and its CI passed; it is waiting for Paul to review and merge it.
- **Done so far:**
  - All 9 planned phases are built and committed as 10 commits: the domain rules, the audio widgets, voice comments, the Voice card, request and top-up, the recipient screens, the private chat, the mock seeder and the tests.
  - The new backend pieces are mock only (`USE_MOCK=true`). Sign in as user@example.com for the demo data.
  - **Checks:**
    - `flutter analyze`: no issues.
    - `flutter test`: 2,509 passed.
    - `check_feature_isolation.sh` and `dart format`: clean.
    - A web smoke test on port 8085 found 7 bugs, all fixed in `c9c9507`.
  - **Not verified:**
    - Microphone recording, sending a request and the Request sent screen, because the headless browser has no microphone.
    - Anything on a real phone.
- **Next steps:**
  1. Paul reviews and merges #673 (`fix/comments-sheet-handle`) first, then #678 (agents never merge).
  2. Decide whether to open an issue for this work. None exists, so the PR has no `Closes`.
  3. Hand the missing API endpoint contracts to the API team. They are listed in the PR body and in the deliverables package.
  4. Optional: check recording on a device.
- **Working branches:**
  - **Mobile:** `feat/voice-comments-private-voice` in worktree `active_workspace/fox-passport-republic-mobile.worktrees/voice-private`.
    - Stacked on `fix/comments-sheet-handle` (#673). Pushed, working tree clean.
    - PR [#678](https://github.com/FORHU/fox-passport-republic-mobile/pull/678) to `staging`. CI `build_and_test` passed.
  - **API:** `chore/voice-demo-seed` (commit `836fb8a8`, `pnpm seed:voice-demo`) in worktree `active_workspace/fox-passport-republic-api.worktrees/voice-demo-seed`.
    - **Kept local on purpose** (Paul, 2026-12-15). Not pushed.
  - **Library:** `docs/Justieean-foxpassport-workspace`.
- **PR mode:** `auto`, but PRs are opened only on Paul's explicit request.
- **Issues:** none (flagged; no issue is created without Paul saying so).
- **Blockers and open questions:**
  - #673 must merge first.
  - "18+ verified" is mapped to identity verified, because there is no age field. Server-side age checks are Pending.
  - **Local DB:** the API seed changed user@example.com in Paul's local DB to "Paul Santos", verified, 20 coins. It was "Regular User", unverified, 0 coins.
- **Last verified:** 2026-12-15

## Objective

Build the "Comment → private voice" designs (`UI-UX/FoxPassport - Comment → private voice-png`) in the mobile app:

- voice comments with filters
- the Voice card
- paid private voice requests: a 50-Token hold, charged on accept and refunded on decline or after 48 h
- the recipient's Requests screen
- a 24 h voice-only private chat with Extend

Chats with a Foxer keep text. A mock seeder for user@example.com demos the whole flow.

## Affected repositories

- `fox-passport-republic-mobile` (PR #678).
- `fox-passport-republic-api`: dev seed only, kept local.

## Deliverables & Architecture Reference

- [Deliverables package](../../deliverables/Justieean/2026-12-15-voice-comments-private-voice/architecture.md)
