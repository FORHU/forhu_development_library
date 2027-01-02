---
title: Urgent API fixes
status: in progress
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: codex
reviewer_agent: claude
priority: 1
dependencies: []
---

# Urgent API fixes

## Status and resume point

- **State:** handed to Codex, not started. Two fixes, each with its own branch, worktree, lock and PR to API `staging`.
- **Order (owner, 2027-01-02):** before the payment scenarios and everything else on the [board](../../agent-board.md). Afterwards Codex goes back to the board's order.
- **Codex starts here:** `.agents/resume/CODEX-URGENT-FIXES-HANDOFF.md` on the first PC (`DESKTOP-J0EE0HR`). It isn't in Git. On another PC, stop and ask the owner for it.
- **Claude:** reviews each PR independently. Nobody merges or deploys without the owner.

| Fix | Lock | PR | Claude's review |
|---|---|---|---|
| A | `fox-passport-republic-api#urgent-fix-a` | Not opened | Waiting |
| B | `fox-passport-republic-api#urgent-fix-b` | Not opened | Waiting |

## Rules for this work

- Reproduce each problem before fixing it. Add regression tests, and cover repeated and simultaneous requests and access where they apply.
- These repositories are public. Commits, PRs, comments and tests describe the correct behaviour only. Details stay in the local handoff.
- Made-up data, `_test` databases and Stripe test mode only.

## Needs someone else

- **Clyde:** the open infrastructure action in the [decision register](../../owner-decisions-and-actions.md) for private documents (api#737). The owner sends the message drafted in the local notes.
