---
title: Event group chat with Foxer admins and admin tools
status: active
updated: 2026-12-23
created_by: Justieean
updated_by: []
owner: Justieean
assigned_agent: claude
priority: 0
dependencies: [fox-passport-republic-api#877]
---

# Event group chat with Foxer admins and admin tools

## Status and resume point

- **State:** in progress. API delivered: api#878 and api#889 merged to `staging` (rmValdez, 2026-12-23), api#888 closed. Mobile PR #788 open, CI green on `67446ba1` but now conflicting with `staging` (#779's `voice_bubble.dart` edit vs #788's delete); Pixel walk-through left.
- **Assigned agent:** claude
- **Priority / dependencies:** 0; stacked on api#878 (eyyannnn, `feat/event-chat-on-confirm`, closes api#877), which must merge before the api PR targets `staging`.
- **Handoff:** none
- **Done so far:**
  - Plan approved: Foxer admins (organizer = owner; team, venue owner, suppliers = admins); the chat opens at confirmation; admins type, citizens use voice; admins can pin, delete any message, remove a citizen and mute. Guest rules unchanged (Justieean, 2026-12-23).
  - Conflict check: api#878 overlaps, so this branch is stacked on it (Paul's choice). mobile#770 overlaps `messages_chat_page.dart`, to be resolved when it merges. The old `feat/event-group-chat` branches belong to eyyannnn's merged api#656 and mobile#616, so this task uses `feat/event-chat-admins` (Justieean, 2026-12-23).
  - Issues api#888 and mobile#783 created and put on board 29 as `In progress`, with `[claim]` comments; heads-up posted on api#878 (Justieean, 2026-12-23).
  - API (api#888): roles, `adminsOnly`, `EventChatRemoval` (migration `20261223100000_event_chat_roles`), Foxer membership in `EventChatSvc`, typed sending for admins, pin, delete any, remove citizen, `PATCH /:id/admins-only`. Checks: `tests/event-chat-admins.http.spec.ts` plus `event-chat.http.spec.ts` 22/22; full vitest 391 files, 5038 tests passed; `pnpm validate`, `validate:rbac` (allow-list entry, 173), lint (0 errors), `tsc --noEmit`, `pnpm build` passed. Tests must run from an `E:` (uppercase) cwd, or the auth mock fails with 401 (Justieean, 2026-12-23).
  - Mobile (mobile#783): role-aware composer (admins type, with mic), muted bar, Pin/Delete in the hold menu, pinned banner, members sheet with Remove, admins-only switch. 7 new widget tests in `voice_chat_test.dart`; the inbox preview test now expects voice only when `isVoice`. Checks: `flutter analyze` clean, `dart format` clean, full `flutter test` 2904 passed (Justieean, 2026-12-23).
  - One voice look in every chat (Paul's request): event chats reuse the private chat's `VoiceChatBubble` and `VoiceChatComposer`; Foxers get `VoiceRecorderBar` inline in the typing composer. `VoiceBubble` and `VoiceComposer` deleted. Event chat notes now stop at 60 s, like private chats (the API allows 120 s). Full `flutter test` 2905 passed, analyze clean. Local commits api `e96b3a71`, mobile `6d585a46` and `ac6cb827`, merged into both previews, not pushed (Justieean, 2026-12-23).
  - PRs opened to `staging` (Paul's request): api https://github.com/FORHU/fox-passport-republic-api/pull/889 (stacked on #878, merge that first) and mobile https://github.com/FORHU/fox-passport-republic-mobile/pull/788. CI passed on both (api: Lint, Build & Test, Vercel; mobile: build_and_test). Mobile also adds the group name and member taps (`de3638e4`, `a8d776d4`) (Justieean, 2026-12-23).
  - Chat polish on mobile#788 (Paul's requests, pushed): photos outside the bubble at their own aspect ratio, opening full screen under the sender's name with an X (`6afe5a1f`); in groups, Discord-style sender rows (40 dp face level with name and time, a run breaks on another sender, a system line, a new day or 7 quiet minutes), tap face or name for the profile; slide a text or photo message right to reply; faint photo outline from new `AppColors.photoOutline` tokens (`e90b21a6`, `67446ba1`). First CI run failed on `no_hardcoded_colors_test` (raw `Color(0x...)`), fixed by the tokens; CI then passed. `flutter test test/features/messages` 120 passed; full suite 2910 passed on CI (Justieean, 2026-12-23).
  - Known gaps: in a group, someone else's edited message no longer shows "edited" (it lived in the hidden time line); swipe-to-reply doesn't focus the text field; the voice composer's help text misaligns with the message column (Justieean, 2026-12-23).
- **Next steps:**
  1. Resolve the #788 conflict with `staging`: merge `origin/staging` into `feat/event-chat-admins`, keep `voice_bubble.dart` deleted, carry any #779 playback fix into `VoicePill` if not already there, rerun `flutter analyze` and `flutter test`, push (needs Paul's go-ahead).
  2. Pixel walk-through per the plan (seeded confirmed booking with organizer, team, supplier, 2 citizens; pin, delete, mute, remove; close at `endAt`; private invite).
  3. `/code-reviewer` on mobile#788.
- **Working branches:** library `docs/Justieean-foxpassport-workspace`.
  - api: `feat/event-chat-admins`, merged to `staging` via api#889; worktree `fox-passport-republic-api.worktrees/event-chat-admins` clean. Lock released.
  - mobile: `feat/event-chat-admins` at `67446ba1`, pushed, worktree `fox-passport-republic-mobile.worktrees/event-chat-admins` clean; PR https://github.com/FORHU/fox-passport-republic-mobile/pull/788 (CONFLICTING).
  - Preview worktrees (never pushed): mobile `local/night-out-preview` carries the #788 changes uncommitted on top of WIP `665c1c66`; api preview has the uncommitted local seeder `prisma/seeder/event-chat-test.seeder.ts` (accounts `eventchat.*@example.com`).
  - Lock `fox-passport-republic-mobile#783` (claude) kept.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** fox-passport-republic-api#888 (https://github.com/FORHU/fox-passport-republic-api/issues/888), closed (merged to staging), board `Dev - Done`; fox-passport-republic-mobile#783 (https://github.com/FORHU/fox-passport-republic-mobile/issues/783), board `In progress`.
- **Blockers and open questions:** #788 conflicts with `staging` until the merge above. mobile#770 may also overlap `messages_chat_page.dart`. Open: should event chat voice notes keep 2 min (API cap) instead of 60 s?
- **Last verified:** 2026-12-23

## Objective

Citizens going to the same event share one group chat run by the event's Foxers. Citizens talk with voice; Foxers type, send photos and voice, and keep order.

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/Justieean/2026-12-23-event-chat-admins/architecture.md)
- [deliverables.md](../../deliverables/Justieean/2026-12-23-event-chat-admins/deliverables.md)
- [diagrams.md](../../deliverables/Justieean/2026-12-23-event-chat-admins/diagrams.md)
