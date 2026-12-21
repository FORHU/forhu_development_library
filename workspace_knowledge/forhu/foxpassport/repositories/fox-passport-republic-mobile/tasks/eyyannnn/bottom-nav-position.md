---
title: Bottom nav at the same distance from the edge on every phone
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Bottom nav at the same distance from the edge on every phone

## Status and resume point

- **State:** done (PR #712 merged into staging on 2026-12-19)
- **Done so far:** the bar sat 16 above the safe area: about 50 pt up on an iPhone, about 40 on the coworker's Android. Now `max(40, inset + 4)` from the edge, per the developer's request for one position on every phone. PR https://github.com/FORHU/fox-passport-republic-mobile/pull/712, CI pass (eyyannnn, 2026-12-18).
- **Next steps:** owner merges #712; check on the iPhone and an Android phone.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/bottom-nav-lower` (from `origin/staging`), pushed, PR #712 (worktree in the session scratchpad)
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#711` (https://github.com/FORHU/fox-passport-republic-mobile/issues/711); closed (merged to staging) 2026-12-21; board status not set (token lacks the `project` scope)
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-18

## Objective

The floating bottom bar sits at the same place on every phone.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-18-bottom-nav-position/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-18-bottom-nav-position/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-18-bottom-nav-position/diagrams.md)
