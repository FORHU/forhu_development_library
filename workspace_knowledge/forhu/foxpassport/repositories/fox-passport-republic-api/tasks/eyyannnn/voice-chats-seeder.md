---
title: Seeder for voice-only citizen conversations (api#772)
status: done
updated: 2026-12-15
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Seeder for voice-only citizen conversations (api#772)

## Status and resume point

- **State:** done: PR [api#775](https://github.com/FORHU/fox-passport-republic-api/pull/775) merged into `staging`, issue api#772 closed, card Merged at staging (eyyannnn, 2026-12-15).
- **Done so far:** (eyyannnn, 2026-12-14) `pnpm seed:voice-chats` (`prisma/seeder/voice-chats-scenario.seeder.ts`, script in `package.json`) on `feat/seed-voice-chats`. Makes five accounts (`voicechat.ana|ben|cora|dan|erin@example.com`, password `Password123!`): Ana and Ben voice chat, Ana and Cora voice chat, Dan's request to Ana waiting to be accepted, a typed chat with Erin (Event Foxer) to compare, and the event group chat "Voice Night (Voice Chat Test)"; Ana has 25 voice messages. Run twice (it resets itself); `tsc`, prettier and eslint clean. Through the API, signed in as Ana: the voice chats, the request and the group chat show `voiceOnly: true`, Erin's shows `false`, balance 25.
- **Verified after freeing disk:** reran with no warning; all 12 clips download as valid audio/mp4 through the API. Not played in the web or mobile app.
- **Next steps:** review and merge api#775.
- **Working branches:** library `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/seed-voice-chats` (from `origin/staging`, pushed, commit 146ddf7).
- **PR mode:** `auto`.
- **Issue:** `fox-passport-republic-api#772`, board In progress.

## Objective

A seed to try private citizen-to-citizen chats, which take voice messages only (api#657), the event group chat, and a waiting request, without making accounts by hand.
