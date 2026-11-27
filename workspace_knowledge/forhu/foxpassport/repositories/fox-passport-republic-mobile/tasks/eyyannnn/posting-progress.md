---
title: Posting progress bar (mobile#497)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Posting progress bar (mobile#497)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - From the QA backlog; card to In progress; branch `feat/posting-progress` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-posting` (eyyannnn, 2026-11-27)
  - "Posting… N%" bar across all photos and the video by bytes sent; "Posted." at 100% before closing; text-only runs until posted; failure shown in place, Post re-enabled (eyyannnn, 2026-11-27)
  - Widget tests; analyze clean, isolation OK, `flutter test` 2010 passed; merges cleanly with mobile#540, #542, #543, #544 (eyyannnn, 2026-11-27)
  - PR [mobile#549](https://github.com/FORHU/fox-passport-republic-mobile/pull/549) → `staging` (`Closes #497`), linked, card in Dev - Done; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#549; on merge, card to Merged at staging; remove the worktree.
  2. Next QA backlog: #496 (shorter, centred reference number; find the screen first).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/posting-progress` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#497` (https://github.com/FORHU/fox-passport-republic-mobile/issues/497), board status `Dev - Done`
- **Blockers and open questions:** none. Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

People see their post upload with a "Posting" bar that reaches 100%, and a clear error if it fails.

## Affected repositories

- `fox-passport-republic-mobile`: republic (compose post).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-posting-progress/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-posting-progress/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-posting-progress/diagrams.md)
