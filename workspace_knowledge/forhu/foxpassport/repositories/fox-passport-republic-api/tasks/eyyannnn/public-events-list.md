---
title: List public events and let citizens join them (api#566)
status: done
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# List public events and let citizens join them (api#566)

## Status and resume point

- **State:** done (merged into `staging` in api#567, 2026-12-02)
- **Done so far:**
  - Issue api#566 created (with mobile#568); branch from `staging` (eyyannnn, 2026-12-02)
  - Built: migration (`joinedAt`, open spots may be 0), `public-event` module (list, detail, join, leave) behind `PUBLIC_EVENTS`, routes before `/v1/bookings`, RBAC allow-list. Joining takes an open spot under the booking's row lock; the detail of an unlisted event only for people who joined (found in self-review) (eyyannnn, 2026-12-02)
  - validate, validate:rbac, lint (0 errors), build passed; new spec 20 tests; with the visibility, guest-list, guest-list-views and check-in specs 63 passed; PR [api#567](https://github.com/FORHU/fox-passport-republic-api/pull/567) → `staging`, `Closes #566`; full suite passed in CI (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Follow-ups are their own tasks: api#577 (api#581), api#578 (api#582).
  2. mobile#568 (mobile#573) uses it.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/public-events-list` (worktree `active_workspace/fox-passport-republic-api-public-events`, `ce1d397`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#566` (https://github.com/FORHU/fox-passport-republic-api/issues/566), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the team hasn't agreed to public events; everything stays behind `PUBLIC_EVENTS` (off). Decisions to confirm in review: joining works on a closed list; a host removing a joiner doesn't reopen the spot; a full event's text can't be re-saved. The migration was also applied by mistake to the local dev database (additive). Not tried in the apps.
- **Last verified:** 2026-12-02

## Objective

Citizens can browse free public events and join or leave one.

## Affected repositories

- `fox-passport-republic-api`: new `public-event` module, a migration, routes.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-public-events-list/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-public-events-list/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-public-events-list/diagrams.md)
