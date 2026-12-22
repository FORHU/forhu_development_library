---
title: Voice-only private chats and charging for them (api#657, api#658)
status: active     # active until State is done, then archived
updated: 2026-12-22
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Voice-only private chats and charging for them (api#657, api#658)

## Status and resume point

- **State:** in progress
- **Done so far:** (eyyannnn, 2026-12-10) **api#657 done:** API api#665, mobile mobile#617 and web app#533 open and linked, card Dev - Done (web full suite 1852 of 1853; the one failure, the permission list, fixed and rerun). app#533's CI permission check stays red until api#656 and api#665 merge. Found and fixed a mobile bug in mobile#616 (leaving a voice chat without recording threw). **api#658:** PR api#673 (stacked on api#665) open and linked, card Dev - Done; full suite 4,189 of 4,189 passed; charging off by default.
- **api#659 done:** (eyyannnn, 2026-12-11) shop, Token top-up, Stripe checkout and webhook; packages 25 / 60 / 130 messages for ₱50 / 100 / 200. Four shop routes added to the RBAC allow-list; validate, validate:rbac, lint, build and migrate diff pass, full suite 4,315 of 4,315. [api#689](https://github.com/FORHU/fox-passport-republic-api/pull/689) open, card Dev - Done. Not tried by hand against Stripe.
- **Tried by hand 2026-12-14 (eyyannnn, local API on `staging`, charging on, Stripe test key, through the API, not in a browser or phone):** private chat between citizens refuses typed text (`VOICE_ONLY`), refuses a voice message with 0 left (402 `VOICE_EMPTY`), the other person can't reply before the payer sends (`VOICE_WAIT_FOR_PAYER`), shop lists 25/60/130 messages, card checkout returns a real Stripe test link (payment itself and webhook credit not tried). Event group chat: first guest creates it, host/Ana/Ben in, outsider 404, text refused, rename and adding people refused, leaving the event removes access. Sending a real recording was blocked by a full C: drive (local MinIO), fixed later: the seeder (api#775) stored 12 clips that download as valid audio. Seed accounts: `voicechat.*@example.com`, password `Password123!`. Follow-ups opened: voice wallet card (mobile#664, app#564).
- **Next steps:** Monday 2026-12-14 (asked by eyyannnn): set up this machine with charging on and Stripe **test mode**, so the voice shop can be tried by hand in a browser and on a phone. api#689, then app#537, then mobile#639 merge on the owner or lead's approval. Buying inside the app (mobile#611) is parked.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `-api`: `feat/token-top-up` (pushed, worktree `fox-passport-republic-api-659`); `-app`: `feat/voice-shop` (app#537, see [web task](../../repositories/fox-passport-republic-app/tasks/eyyannnn/voice-shop-web.md))
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#657` and `#658` Dev - Done (merged); `#659` closed (api#689 merged 2026-12-11; app#537 and mobile#639 merged the same day)
- **Choices made while building, told to the user 2026-12-10:** a post shared on its own still goes between citizens (no typed note); typed text, captions and photos are refused; groups people make themselves stay typed, so a group of citizens can still type.
- **Library:** [forhu_development_library#201](https://github.com/FORHU/forhu_development_library/pull/201), merged into `staging` 2026-12-10.
- **Last verified:** 2026-12-11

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
