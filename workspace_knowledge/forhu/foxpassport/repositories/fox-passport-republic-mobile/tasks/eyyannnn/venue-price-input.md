---
title: Venue price input adds a decimal after the second digit (mobile#503)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Venue price input adds a decimal (mobile#503)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - From the QA backlog; card to In progress; branch `fix/venue-price-input` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-price` (eyyannnn, 2026-11-27)
  - Cause: the field rewrote its text with the draft's double (`1` became `1.0`). `StudioField` now keeps text that already says the same number; prices shown with `plainNumber` (venue price, extra guest fee, listing price) (eyyannnn, 2026-11-27)
  - Tests fail on `staging` and pass with the fix; analyze clean, isolation OK, `flutter test` 2009 passed (eyyannnn, 2026-11-27)
  - PR [mobile#546](https://github.com/FORHU/fox-passport-republic-mobile/pull/546) → `staging` (`Closes #503`), linked, card in Dev - Done; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#546; on merge, card to Merged at staging; remove the worktree.
  2. Next QA backlog: #499 (pick several venue photos at once).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/venue-price-input` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#503` (https://github.com/FORHU/fox-passport-republic-mobile/issues/503), board status `Dev - Done`
- **Blockers and open questions:** none. Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Venue owners can type a whole-number price without a decimal point being added as they type.

## Affected repositories

- `fox-passport-republic-mobile`: spaces studio fields (venue and listing studios).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-price-input/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-price-input/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-price-input/diagrams.md)
