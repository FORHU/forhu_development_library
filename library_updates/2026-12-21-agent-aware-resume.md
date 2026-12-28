---
title: Initialize the lock directory on each machine
status: active
updated: 2026-12-22
created_by: rmValdez
updated_by: [eyyannnn, rmValdez]
applied_by: [Justieean, eyyannnn, rmValdez]
---

# Initialize the lock directory on each machine

## What changed

`/resume` can now schedule work for each agent and continue from task to task. A project gets this only after it adds an `agent-responsibilities.json`; until then `/resume` works as before.

The lock tool changed for everyone: a missing lock directory now counts as "locks unknown" instead of "no locks", so `node tools/task-lock.mjs list` reports an error until the directory exists.

## Steps for each developer

1. Sync your library copy as usual (`/resume` or `/sync-workspace`).
2. In each library copy on each of your machines, run `node tools/task-lock.mjs init`. It creates `active_workspace/.locks/` if it is missing and keeps any existing locks.

To use agent scheduling in a project, follow the [migration guide](../guidelines/agent-aware-resume-migration.md). This is optional.

## Done when

`node tools/task-lock.mjs list` shows `"known": true` in every copy you use. Then add your login to `applied_by`.
