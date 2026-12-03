---
title: Blocked people can't find or join each other's public events (api#592)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Blocked people can't find or join each other's public events (api#592)

## Status and resume point

- **State:** done (merged into `staging` in api#593, 2026-12-03)
- **Done so far:**
  - Found in a loophole review: blocks were checked in messages and follows, not public events, so a blocked person could find, open and join the citizen's event (eyyannnn, 2026-12-03)
  - Issue api#592 created and on board 29, with the developer's approval of the draft (no automatic removal on block) (eyyannnn, 2026-12-03)
  - Built: `PublicEventRepo.list` takes host ids to hide (`BlockRepo.getBlockedEitherWayIds`); `get` is not found for a blocked pair unless they joined before; `join` is not found; the controller passes the viewer to `list` (eyyannnn, 2026-12-03)
  - tsc, eslint, validate, validate:rbac clean; 3 new tests in `tests/public-events.http.spec.ts`; 25 public event, booking and block test files passed (259). The worktree's Prisma client was regenerated, and the local `foxpassportrepublic_test` database got `staging`'s two newest migrations (`20261202120000_stamp_image_cleared`, `20261203100000_booking_open_payment_intent`) (eyyannnn, 2026-12-03)
  - PR [api#593](https://github.com/FORHU/fox-passport-republic-api/pull/593) → `staging`, `Closes #592`; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI on api#593; review and merge (manual).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/blocked-users-public-events` from `origin/staging` (worktree `active_workspace/fox-passport-republic-api-public-events`, which held api#591's branch before; both pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#592` (https://github.com/FORHU/fox-passport-republic-api/issues/592), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** someone who joined before a block keeps their place unless the host removes them. Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

People who blocked each other never meet through a public event.

## Acceptance criteria

- A blocked pair, either way, don't see the host's event in the list.
- Opening or joining it is "not found".
- Someone who joined before the block can still open their ticket.
