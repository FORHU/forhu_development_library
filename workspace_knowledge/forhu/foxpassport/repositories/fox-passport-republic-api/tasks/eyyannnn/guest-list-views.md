---
title: Who sees a booking's guest list, and reopening it (api#550)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Who sees a booking's guest list, and reopening it (api#550)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge, after api#542)
- **Done so far:**
  - Views per person and reopening; 13 HTTP tests (11 fail without the change); build, validate, validate:rbac and lint pass (eyyannnn, 2026-12-01)
  - Full suite 256 files, 3510 tests passed; PR [api#551](https://github.com/FORHU/fox-passport-republic-api/pull/551) → `staging`, linked, CI passed, trial merges clean (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of api#551, merge after api#542.
  2. mobile#563 (decided by eyyannnn on 2026-12-01: reopening until the booking starts, emails hidden from hosts, host and door team only).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/guest-list-views` (from `origin/staging` `f4ef94f` with api#542 merged in, `4b56dae`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#550` (https://github.com/FORHU/fox-passport-republic-api/issues/550), board status `Dev - Done`
- **Blockers and open questions:** merge after api#542. A booking's own ticket code is still shown to linked guests and staff. Also created on 2026-12-01: mobile#563, api#549 (opening days; ask yzaBellaSP about time slots).
- **Last verified:** 2026-12-01

## Objective

Each person sees only the part of a booking's guest list they need, and the citizen can reopen a closed list.

## Affected repositories

- `fox-passport-republic-api`: booking module.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-guest-list-views/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-guest-list-views/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-guest-list-views/diagrams.md)
