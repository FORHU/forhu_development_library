---
title: An event's group chat starts when its booking is confirmed
status: in progress
created: 2026-12-22
updated: 2026-12-22
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api, fox-passport-republic-mobile]
---

# An event's group chat starts when its booking is confirmed

**Issues:** FORHU/fox-passport-republic-api#877 (in progress). App part under FORHU/fox-passport-republic-mobile#766.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-22-event-chat-on-confirm](../../../../deliverables/eyyannnn/2026-12-22-event-chat-on-confirm/deliverables.md)

## Objective

The owner asked for the event group chat to exist from the moment the event is created, not from the first guest. Public joiners and private guests who accept are added as before (api#645).

## Status and resume point

- **State:** in progress, waiting for review. CI on #878 passed (Lint, Build & Test; Vercel). PR [FORHU/fox-passport-republic-api#878](https://github.com/FORHU/fox-passport-republic-api/pull/878) to `staging` (Closes #877), branch `feat/event-chat-on-confirm` at c472ed3c (worktree `scratchpad/api-eventchat`, clean).
- **Done:**
  - `EventChatSvc.apply` makes the chat for a `confirmed` or `active` booking with no guests yet (host alone); `pending` still waits for an accepted guest.
  - `PaymentSvc.settleBooking` syncs the chat the moment it confirms a booking (paid or ₱0).
  - `EventChatRepo.findToSweep` also returns upcoming booked bookings with no chat, so the minute sweep covers bookings confirmed before this change.
  - 3 new tests in `tests/event-chat.http.spec.ts` (each fails without its part of the change); the invited-guest test now expects the host alone before the guest accepts. Event chat spec 14/14.
  - App (mobile#766, `fix/citizen-polish`, eec21966): an empty event chat says who joins it; other empty chats say "No messages yet." instead of the inbox's text.
- **Checks (2026-12-22):** event chat spec 14/14; prettier, eslint, `tsc -p tsconfig.json` clean. Full suite: 369 of 390 files passed in the first run; the other 21 failed only because the local test database lacked `staging`'s `booking_price_lines` and `refund_recovery` migrations. After `prisma migrate deploy` on the test database (`localhost:5433/foxpassportrepublic_test`), those 21 pass (232 tests).
- **Local preview:** cherry-picked onto the main API clone's `local/preview-reels` as 1389e24e (not merged: that branch is 33 commits behind `staging`, and a merge would bring migrations the dev database doesn't have). Dev server restarted on port 6002. On 2026-12-22 the local API was also synced with `staging` (merge c31a8095; 3 new migrations applied to the dev database, server healthy). The app text is on the phone build (0 analyzer errors). Since 2026-12-22 the phone builds from `local/preview-demo` (local only): `staging` e012fae9 plus #769 and #770 merged; `local/preview-auth` is kept as it was.
- **Next:** wait for the review and merge of #878 (not ours to merge); after it merges into `staging`, the checkpoint closes #877 and marks this `done`.
- **Decision:** unpaid bookings get no chat, so an abandoned checkout leaves none behind.
- **Last verified:** 2026-12-22.
