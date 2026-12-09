---
title: Deleting an unused Place removes its address and coordinates (api#641)
status: active     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Deleting an unused Place removes its address and coordinates (api#641)

## Status and resume point

- **State:** in progress (issue and branch created; no code yet)
- **Done so far:**
  - Issue api#641 created, sub-issue of api#517, board `In progress`, Size `S` (Priority not set: the board's Priority field has no options) (rmValdez, 2026-12-09).
  - Branch `fix/place-delete-removes-unused` from `origin/staging` `83015a6f`; deliverables package written (rmValdez, 2026-12-09).
  - Finding: no client calls `DELETE /places/:id` (web and mobile, `main` and `staging`). Mobile's only place delete is `DELETE /event-templates/:id/place`. So the 2026-12-09 phone note "deleted in the app" in [places-v1](../../../fox-passport-republic-mobile/tasks/rmValdez/places-v1.md) doesn't match the code, and the fix reaches users only once a client offers Delete (rmValdez, 2026-12-09).
- **Next steps:**
  1. Implement repository, service and controller changes ([deliverables](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/deliverables.md) steps 2–4).
  2. Tests, the five checks, `/code-reviewer`, PR to `staging` (`Closes #641`).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/place-delete-removes-unused` (local, not pushed).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#641` (https://github.com/FORHU/fox-passport-republic-api/issues/641), board `In progress`. Part of `api#517`.
- **Blockers and open questions:** whether a Delete action on web and mobile belongs to this work or a follow-up (asked 2026-12-09).
- **Last verified:** 2026-12-09

## Objective

`DELETE /v1/places/:id` removes a Place's row (address and coordinates) when nothing uses it, and archives it otherwise, as decided with the owner on 2026-12-09.

## Affected repositories

- `fox-passport-republic-api`: place repository, service, controller, route comment, integration tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/diagrams.md)

## Requirements

- **In scope:** api#641 checklist: delete-or-archive, owner only, `removed` in the response, tests for each link.
- **Out of scope:** clearing a used Place's address after its events end (needs a retention rule); client Delete actions (pending the open question).
