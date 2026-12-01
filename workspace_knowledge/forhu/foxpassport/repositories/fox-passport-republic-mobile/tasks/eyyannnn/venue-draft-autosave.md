---
title: Save unfinished venues as drafts (mobile#501)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Save unfinished venues as drafts (mobile#501)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - From the QA backlog; card to In progress; branch `feat/venue-draft-autosave` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-drafts` (eyyannnn, 2026-11-27)
  - Save draft on every step (needs a name, as the API); leaving with unsaved changes asks save / discard / keep editing; drafts already listed under Drafts and reopen to the same record (eyyannnn, 2026-11-27)
  - Controller and routed screen tests; analyze clean, isolation OK, `flutter test` 2016 passed; merges cleanly with mobile#546 and #547 (eyyannnn, 2026-11-27)
  - PR [mobile#548](https://github.com/FORHU/fox-passport-republic-mobile/pull/548) → `staging` (`Closes #501`), linked, card in Dev - Done; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#548; on merge, card to Merged at staging; remove the worktree.
  2. Ask the team whether venue drafts should also save on their own as you type.
  3. Next QA backlog: #497 (Posting progress bar).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/venue-draft-autosave` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#501` (https://github.com/FORHU/fox-passport-republic-mobile/issues/501), board status `Dev - Done`
- **Blockers and open questions:** no autosave as you type (a system kill mid-edit loses unsaved typing). Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Venue owners keep an unfinished venue as a draft from any step and never lose changes by leaving.

## Affected repositories

- `fox-passport-republic-mobile`: spaces (venue studio).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-draft-autosave/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-draft-autosave/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-draft-autosave/diagrams.md)
