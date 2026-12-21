---
title: LaunchOverlay Ticker Lifecycle Correction - Execution Plan
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: []
---

# LaunchOverlay Ticker Lifecycle Correction - Execution Plan

Issue: [mobile#722](https://github.com/FORHU/fox-passport-republic-mobile/issues/722).

## Work and verification

- [x] Reproduce the 60 known failures on clean staging and capture names, counts, and common exception (60 LaunchOverlay teardown failures; 3 separate VoiceRecorderBar full-run failures).
- [x] Add a disabled-overlay removal regression assertion and the minimal conditional ticker disposal fix.
- [x] Run LaunchOverlay tests (7/7), all eight previously affected files (70/70), and the combined D5 + fix full Mobile suite (2,620/2,620).
- [x] Reverify D5 Mobile changes on top of the corrected baseline in a disposable combined worktree; D5 focused event/ticket/realtime/shell tests passed 75/75. Original D5 worktree preserved.
- [x] Run format, targeted analysis, diff hygiene, and source review. Open separate staging PRs: Mobile fix #726, API D5 #832, Web D5 #585. D5 Mobile commit is pushed and awaits #726 integration before its own PR.
- [x] Update Mobile #722 and API #828 with evidence, PR links, and dependency order. No merge or deployment.

## Acceptance

- Disabled overlay can be mounted and removed without exceptions.
- Enabled launch animation, startup auth check, retry, first-screen routing, and navigation remain unchanged.
- No skipped tests, suppressed exceptions, or weaker assertions.
- All affected and complete Mobile tests pass before issue completion or D5 PR readiness.

## Current verification status

The regression is fixed and verified. Clean staging reproduced 60 deactivated-widget errors. LaunchOverlay tests pass 7/7, all eight affected files pass 70/70, and the combined clean staging + D5 + fix full suite passes 2,620/2,620. D5-focused coverage passes 75/75. PR #726 is open to staging and its build_and_test CI passed. Web #585 CI passed. API #832 test job remains in progress after lint/build checks passed. Owner approval is required for any merge/deployment.