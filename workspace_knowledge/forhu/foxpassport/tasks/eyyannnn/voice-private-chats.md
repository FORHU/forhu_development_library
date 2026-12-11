---
title: Voice-only private chats and charging for them (api#657, api#658)
status: active     # active until State is done, then archived
updated: 2026-12-10
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Voice-only private chats and charging for them (api#657, api#658)

## Status and resume point

- **State:** in progress
- **Done so far:** (eyyannnn, 2026-12-10) **api#657 done:** API api#665, mobile mobile#617 and web app#533 open and linked, card Dev - Done (web full suite 1852 of 1853; the one failure, the permission list, fixed and rerun). app#533's CI permission check stays red until api#656 and api#665 merge. Found and fixed a mobile bug in mobile#616 (leaving a voice chat without recording threw). **api#658:** PR api#673 (stacked on api#665) open and linked, card Dev - Done; full suite 4,189 of 4,189 passed; charging off by default.
- **api#659 (in progress):** shop, Token top-up, Stripe checkout and webhook written; packages now 25 / 60 / 130 messages for ₱50 / 100 / 200 (the user: start at ₱50; Stripe refused ₱20). Related tests passed (876); full suite running. Merged 2026-12-10 by the team: api#656, api#665, app#530, app#533, mobile#616.
- **Next steps:** wait for the api#659 full suite; merge `origin/feat/voice-packages` (rmValdez merged `staging` into it and added `GET /voice/balance` to the RBAC allow-list; the new voice routes likely need the same) into `feat/token-top-up`, rerun, open the PR on api#673, link, Dev - Done, remove the worktree. Then app#529 and mobile#610. The user to try voice recording on the local web app.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `-api`: `feat/token-top-up` in the worktree `active_workspace/fox-passport-republic-api-659` (13 files uncommitted); `-mobile`: `feat/voice-private-chats` (mobile#617 open); web merged
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#657`, Dev - Done (api#665 and app#533 merged, mobile#617 open); `#658`, Dev - Done (api#673 open); `#659`, In progress
- **Choices made while building, told to the user 2026-12-10:** a post shared on its own still goes between citizens (no typed note); typed text, captions and photos are refused; groups people make themselves stay typed, so a group of citizens can still type.
- **Library:** [forhu_development_library#201](https://github.com/FORHU/forhu_development_library/pull/201), merged into `staging` 2026-12-10.
- **Last verified:** 2026-12-10

## Objective

Two citizens talk by voice in private. A chat with a venue, provider or event Foxer, a Partner or an admin stays typed. api#658 adds charging: balances and packages in the database, one message taken from the payer per recording, off until packages can be bought (api#659).

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

- [`architecture.md`](../../deliverables/eyyannnn/2026-12-10-paid-voice-messaging/architecture.md), [`deliverables.md`](../../deliverables/eyyannnn/2026-12-10-paid-voice-messaging/deliverables.md) (phase 1), [`diagrams.md`](../../deliverables/eyyannnn/2026-12-10-paid-voice-messaging/diagrams.md)

## Notes for the clients

- `GET /conversations`: each chat has `voiceOnly`; a last message that is a recording has `lastMessage.isVoice`.
- Refusals carry code `VOICE_ONLY`.
- api#658, only while charging is on: each private chat between citizens has `voice` (`payerIsMe`, `remaining` for the payer, `stopped`, `canSend`, `canTakeOver`, `reason`); refusals `VOICE_EMPTY` (402), `VOICE_PAYER_STOPPED` and `VOICE_WAIT_FOR_PAYER` (403); `POST /conversations/:id/voice-payer {action: stop|resume|take}`; `GET /voice/balance`; send an `Idempotency-Key` header with each recording.
