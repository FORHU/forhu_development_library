---
title: Supplier withdrawal price review shows Before and After
status: in progress
created: 2026-12-28
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-mobile]
---

# Supplier withdrawal price review shows Before and After

**Issues:** FORHU/fox-passport-republic-mobile#824 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-28-withdrawal-before-after](../../../../deliverables/eyyannnn/2026-12-28-withdrawal-before-after/deliverables.md)

## Objective

From the web-vs-mobile gap list (item 40): the card only showed the new total, so the Citizen could not see what changed. It now shows the old and the new total.

## Status and resume point

- **State:** in review. [FORHU/fox-passport-republic-mobile#825](https://github.com/FORHU/fox-passport-republic-mobile/pull/825) to `staging` (Closes #824), branch `feat/824-withdrawal-before-after`, commit 244f4410, based on `origin/staging` eaa3069c. Format, analyze, feature isolation clean; `flutter test` 3,089 passed (CI Flutter 3.47.7, in a worktree).
- **Next:** CI on #825, review and merge (not ours). After it merges into `staging`, the checkpoint closes #824 and marks this `done`. Open: whether the web card needs the same line.
- **Last verified:** 2026-12-28.
