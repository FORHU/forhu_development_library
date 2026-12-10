---
title: Voice group chat for an event (api#645)
status: active     # active until State is done, then archived
updated: 2026-12-10
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Voice group chat for an event (api#645)

## Status and resume point

- **State:** in progress: delivered to `staging` (api#656, app#530, mobile#616 merged 2026-12-10), not tried by hand.
- **Done so far:** (eyyannnn, 2026-12-10) API pushed and PR opened to staging (11 new tests; full suite 4,116 passed, one cleanup-hook timeout that passes alone). Keep the issue open until web and mobile are in. Web pushed and PR app#530 opened to staging (suite 1850 passed, build passed; not tried in a browser). Mobile PR mobile#616 opened to staging (analyze clean, 2399 tests, Android debug build; not run on a device; iOS not built). api#645 set to Dev - Done.
- **Next steps:** try recording and playback in a browser (local web app) and on a real device; iOS is not built. Confirm: the host is in the chat, it ends at the event's end time, a clip is at most 2 minutes.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`, `-app`, `-mobile`: `feat/event-group-chat`
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#645` (https://github.com/FORHU/fox-passport-republic-api/issues/645), closed, board status `Merged at staging`
- **Decisions (eyyannnn, 2026-12-10):** every event; public = who joined, private = who accepted; removed after the event or on cancellation; blockers are told they share the chat; voice messages instead of text.
- **Assumed, to confirm:** the host is in it; "after the event" is its end time; nobody leaves the chat without leaving the event; a clip is at most 2 minutes.
- **Last verified:** 2026-12-10

## Objective

People going to the same event can talk together, by voice.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-10-event-group-chat/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-10-event-group-chat/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-10-event-group-chat/diagrams.md)
