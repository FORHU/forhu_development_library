---
title: Guest list and invitation rules (api#540)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Guest list and invitation rules (api#540)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Reproduced on a throwaway database; issue kept general because the repository is public (eyyannnn, 2026-12-01)
  - Rules added, 12 HTTP tests (11 fail without the fix); build, validate, validate:rbac, lint pass (eyyannnn, 2026-12-01)
  - Full suite 253 files, 3474 tests passed; PR [api#542](https://github.com/FORHU/fox-passport-republic-api/pull/542) → `staging`, linked, CI passed, trial merge clean against api#426 and api#541 (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of api#542; on merge, card to Merged at staging.
  2. Then api#539.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/guest-list-rules` (`37e8ed1`, pushed), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#540` (https://github.com/FORHU/fox-passport-republic-api/issues/540), board status `Dev - Done`
- **Blockers and open questions:** ticket codes are 8 hex characters and the answer route has no limit of its own that I found; consider a longer code before email invitations.
- **Last verified:** 2026-12-01

## Objective

Only the right people can change a booking's guest list or answer its invitations, and the list never exceeds the booked guests.

## Affected repositories

- `fox-passport-republic-api`: booking module.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-guest-list-rules/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-guest-list-rules/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-guest-list-rules/diagrams.md)
