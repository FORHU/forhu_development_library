---
title: Agent-aware resume workflow migration guide
status: active
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# Agent-aware resume workflow migration guide

> **Do not turn on agent scheduling yet.** Do not add an `agent-responsibilities.json` to any project for now. The shared checkpoints it writes (`resume/<agent>.json`) record full local folder paths, which usually include your computer username. Committing one publishes those paths to everyone who can read the library, and to anyone at all if the library is public. Wait until shared checkpoints no longer contain local paths and this warning is removed. `/resume` works normally without that file.

## Migration order

1. Implement and review the generic scheduler, session lease, lock behavior, checkpoint schema and skills in the maintainer's `development_library`.
2. After the owner merges it, port the shared files to the template (pull request to `staging`, then `main`). Run the same test suites there.
3. Other libraries merge `template/main` through a pull request to their own `staging`.
4. Each project opts in separately by adding its `agent-responsibilities.json`. Until then `/resume` works on the developer's own open tasks as before. Agent roles and priorities belong in that file, never in global rules.

Do not merge or propagate before the owner approves. Keep each library PR open for its normal review and CI policy.

## Project migration

- Copy the new task metadata as optional fields. Keep human owner distinct from assigned_agent. Existing tasks without assignment are eligible only when their project profile responsibility matches; ambiguous tasks route for clarification.
- Create project agent-responsibilities.json from the template. Specify runtime agents, responsibility IDs, path exclusions, priority overrides and handoff evidence. Do not add project ownership to global rules.
- Create one project resume/<agent>.json file per active agent. Start from task records and verified refs; never copy a checkpoint claim as current remote state.
- Add .agents/resume/ to ignore rules for machine-local checkpoints and session leases. Do not place secrets in checkpoints.
- Run `node tools/task-lock.mjs init` once per machine. Until the lock directory exists, resume stays in READ_ONLY.
- Set `repo` in each task to the repository's `owner/name`. A name that does not match a clone's origin is not schedulable.
- Tasks need an owner: the `owner` field, or the `tasks/<login>/` folder they are in.
- For unattended runs, add `executor` and `validation` commands to agent-responsibilities.json. The executor runs in the task's workspace with DEVLIB_TASK_ID, DEVLIB_TASK_FILE, DEVLIB_AGENT, DEVLIB_MODE, DEVLIB_REPO and DEVLIB_SHA set, edits files (the scheduler commits them after validation, so the agent's sandbox does not need write access to .git), and prints a last line such as `{"outcome":"completed","evidence":[]}` (or `blocked` / `failed` with a `reason`). Commands run without a shell, so on Windows name an `.exe` or use `node <script>`, not a `.cmd` file.
- For Claude Code or Codex, use the supplied executor: `["node", "<library>/tools/resume-agent-executor.mjs", "claude"]` (or `"codex"`). Add `"--", "<full path to the CLI>"` when it is not on PATH; on Windows give the `.exe`. It keeps the CLI's normal sandbox and permission limits.
- Port tools/resume-*.mjs, tools/task-lock.mjs and their tests together before enabling resume. Keep task locks at active_workspace/.locks/, task-lock-before-library-lock order, owner-checked release and owner-authorized stale handoff.
- Discover existing worktrees in place. Do not rename, recreate, reset, clean or delete them during migration. Verify remote, branch and SHA.

## Rollout gates

For each library, verify online/offline/read-only/blocked modes, unreadable-lock scoping, same-agent concurrent session refusal, restart recovery, agent-specific selection, continuous scheduling, bounded retries and no-progress suppression. Record exact revision and evidence. If a library lacks a compatible lock tool, do not enable writes until the tested tool and lock migration are present.

## Compatibility notes

The maintainer's library owns the generic engine and core skills. The template receives only generic behavior, without project data. Team libraries keep their own review and ownership checks, and each project keeps its agent assignments, path boundaries and priorities in its own configuration.