---
title: HTTP tests for item reviews, the events feed and event chat
status: in progress
created: 2026-12-28
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api]
---

# HTTP tests for item reviews, the events feed and event chat

**Issues:** FORHU/fox-passport-republic-api#971 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-28-http-route-tests](../../../../deliverables/eyyannnn/2026-12-28-http-route-tests/deliverables.md)

## Objective

The 2026-12-28 coverage run showed the review controller at 4.8%, the feed controller at about 40% and the conversation controller at about 45% of lines: their rules were tested, but their routes were not. Add HTTP tests (supertest, real test database). Tests only; no source change unless a test finds a real bug.

## Status and resume point

- **State:** in review. [FORHU/fox-passport-republic-api#972](https://github.com/FORHU/fox-passport-republic-api/pull/972) to `staging` (Closes #971), commit 411523b4. Three test files, 118 tests, all passing; full suite 413 files, 5,373 passed, 1 skipped (`auth.session-replace` excluded). Prettier, eslint (0 errors), `tsc` and RBAC (173, unchanged) clean.
- **Branch:** `test/http-routes-reviews-feed-chat` from `origin/staging` 6b213d82, worktree `scratchpad/api-http-tests`. Lock released on the PR hand-off.
- **Next:**
  1. CI on #972, then review and merge (not ours to merge). After it merges into `staging`, the checkpoint closes #971 and marks this `done`.
  2. Read-only code review of the merged price lines, item reviews, event chat roles and events feed is still to do (separate from this task).
- **Notes:** the event chat admin routes already had HTTP tests (`event-chat.http.spec.ts`, `event-chat-admins.http.spec.ts`), so none were added. The review controller went from 4.8% to about 76% from the new file alone. No bug found so far.
- **Last verified:** 2026-12-28.
