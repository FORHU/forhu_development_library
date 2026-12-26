---
title: Seed data that looks like real data, for the citizen demo
status: in progress
created: 2026-12-28
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api]
---

# Seed data that looks like real data, for the citizen demo

**Issues:** FORHU/fox-passport-republic-api#892 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-28-realistic-seeds](../../../../deliverables/eyyannnn/2026-12-28-realistic-seeds/deliverables.md)

## Objective

The demo uses the seeders, so what they write must look like real data: no "Bulk Test Venue", no events that are all in the past, and an account with chats, follows and saved items.

## Status and resume point

- **State:** in progress, waiting for CI and review. [FORHU/fox-passport-republic-api#893](https://github.com/FORHU/fox-passport-republic-api/pull/893) to `staging` (Closes #892), branch `feat/realistic-seeds` at 4af228dd (worktree `scratchpad/api-seeds`, clean).
- **Done (2026-12-28):** see the architecture note.
- **Checks (2026-12-28):** prettier, eslint (0 errors), `tsc` and RBAC (173, unchanged) clean; 11 new tests pass (8 unit, 3 integration). Full suite: 5,083 passed, 6 failed on the first run. `seed-safety` (script count 17 to 18) fixed; the two voice files failed because the copied `.env` had the voice shop switches on and pass with them off; `better-auth.brute` passed on rerun; `auth.session-replace` times out in its Redis hook here and does the same on a clean `origin/staging`.
- **Next:**
  1. CI on #893, then review and merge (not ours to merge). After it merges into `staging`, the checkpoint closes #892 and marks this `done`.
  2. The dev database (2026-12-28, owner's OK; no main seed, because it resets every seed account's password and the owner chose not to): "Local test:" taken out of 65 names and descriptions and 33 post texts (old values in `scratchpad/local-test-backup.sql`); the 50 Bulk venues and 100 Bulk events renamed and re-timed in place with the new generator (old values in `scratchpad/bulk-backup.sql`); the public-events venue and package renamed; `seed:demo` run for `user@example.com` (5 follows, 6 saved, 2 places, 3 chats, 6 reviews). No rows deleted. The seed lock already passed (database address unchanged).
  3. Code check (not part of this task, started 2026-12-28): a coverage run of the API suite failed halfway because Docker stopped (every failure was a refused database or Redis connection), so it has no numbers. Rerun it with Docker up, then read the price lines, item reviews, event chat roles and events feed changes. Saved cards (#885) is reviewed: no blocker.
  4. Left as it is: the 10 "on now" bulk events start two hours before whenever they were renamed (11 PM in Manila at the time); `pnpm seed` was not run, so the database keeps the old venue ids (`seed-venue-bulk-test-venue-<n>-<city>`) with the new names.
- **Not changed:** the "Local test:" rows came from outside the repository's seeders (their text is now plain, in the dev database only). The alliterative persona names in the scenario seeders (Hana Host, Felix Foxer) are left; a decision for the owner.
- **Last verified:** 2026-12-28.
