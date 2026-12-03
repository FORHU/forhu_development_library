---
title: Public event turned private, people who joined stay or leave (api#577)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Public event turned private, people who joined stay or leave (api#577)

## Status and resume point

- **State:** done (merged into `staging` in api#581, 2026-12-03)
- **Done so far:**
  - Started after api#567 merged (branch from `staging` `ffffd63`); api#566 closed (eyyannnn, 2026-12-02)
  - Built: migration, ask on turning private (once each, notification), answer endpoint, private event readable by people who joined, answers on the host's booking; booking cache retired on join, leave, answer and ask (missed in api#567) (eyyannnn, 2026-12-02)
  - validate, validate:rbac, lint (0 errors), build passed; new spec 10 tests; with public-events, visibility and guest-list specs 67 passed (eyyannnn, 2026-12-02)
  - PR [api#581](https://github.com/FORHU/fox-passport-republic-api/pull/581) → `staging`, `Closes #577`; CI passed (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Review and merge of api#581.
  2. Then C (mobile#570).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/public-event-turn-private` (worktree `active_workspace/fox-passport-republic-api-turn-private`)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#577` (https://github.com/FORHU/fox-passport-republic-api/issues/577), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** no phone push in the API (in-app and socket only). Notification dates use Philippine time. Not tried in the apps.
- **Last verified:** 2026-12-02

## Objective

When a public event turns private, the people who joined are told and say whether they still go; no answer keeps their place.

## Affected repositories

- `fox-passport-republic-api`: `public-event`, `booking-visibility`, a migration.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-turn-private/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-turn-private/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-turn-private/diagrams.md)
