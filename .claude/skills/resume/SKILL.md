---
name: resume
description: Resumes work from the last checkpoint - syncs the library branch with staging, gates on unacknowledged library updates, then continues the current developer's open tasks. In projects with an agent-responsibilities.json it selects tasks for this agent and keeps scheduling until no safe work remains. Use when the user says "continue" or "resume", or runs /resume.
model: sonnet
---

# Resume

Resume is a continuous scheduler. A report or prior task pointer restores context; neither can force task selection. Continue independent safe work when a check, task, or remote service is blocked.

Never discard, reset, stash or commit existing work while resuming. Load only the context needed to resume.

## 1. Identify agent and project

- The library root's folder name, minus `-library`, is this copy's project. In a project copy, `git sparse-checkout list` should limit `workspace_knowledge/` to that project; if it doesn't, offer to set it up as in step 4 of the add-project skill.
- If the developer (`gh api user --jq .login`) isn't in the project README's **Team** table, they are new: run the new-developer checks in `AGENTS.md` step 10 and add them after the sync in section 2, so the row is written on the project branch.
- Resolve the project from the current library. In a full Development Library, use the project named by the user or by the agent checkpoint; do not scan unrelated projects.
- Resolve the human developer from GitHub when available. Offline, the runner accepts only `git config codex.resumeDeveloper <login>` in the library, or a local checkpoint saved while identity was verified. A task record naming a login proves nothing. Otherwise the mode is READ_ONLY. Set the config value only when the developer confirms their login.
- Resolve agent identity from the active runtime (Claude, Codex, etc.), not the human login.
- Look for the project's `agent-responsibilities.json`. If it is malformed, report it and do not infer ownership. **If there is none, the project has not adopted agent scheduling:** do section 2, then follow "Projects without agent scheduling" at the end of this skill instead of sections 3 to 9.

## 2. Sync the library and check for updates

1. **Working tree.** Run `git status`, note the branch, and report uncommitted changes before pulling anything.
2. **Sync** (don't load another skill): `git fetch origin`; switch to `docs/<developer>-<project>-workspace` (or this work's branch in a full copy), creating it with `git switch --no-track -c <branch> origin/staging` only if it exists nowhere; ask before pulling if tracked files are modified; `git pull --ff-only`; `git merge --no-edit origin/staging`. Conflict only in an `updated_by:` list: keep every name. Any other conflict: stop and report. In a checkout shared with another agent, run these steps as one command: `node tools/task-lock.mjs run --library --agent <agent> --op "resume sync" -- <sync script>`. On `LOCK_NOT_ACQUIRED`, wait and retry; never break the lock. If the fetch fails, say so and continue from the local revision.
3. **Library update gate.** Find `library_updates/*.md` (not `applied/`) whose `applied_by` lacks `<developer>`. None: go on silently. Otherwise HALT: for each, show its title, project, what changed, linked issues, affected repos and file link; ask the developer to confirm they reviewed it; then add their login to `applied_by` and a row to `library_updates/applied_by/<developer>.md`. Never treat syncing as acknowledgment.

## 3. Acquire per-agent session ownership

Use .agents/resume/sessions/session-<agent>.json for every session in this library. Acquire once and keep the token for all scheduler passes. A second session with the same agent identity cannot execute tasks while the lease is held. Release only with the matching token at session end. The runner releases a lease it created when a pass selects nothing, fails or is interrupted; when `sessionToken` is null there is nothing to release. After interruption, reconcile the saved checkpoint; recover a prior lease only after confirming the earlier session ended and using explicit developer-authorized recovery. Never use session recovery to take another agent task lock.

Task locks remain in active_workspace/.locks/ and are separate from session leases. Acquire a task lock before any library lock. An unreadable lock blocks overlapping or unknown scope; its filename identifies a repository only when it can be read one way. A missing lock directory means the inventory is unknown and the mode is READ_ONLY. On a new machine, once no other agent is using the library, run `node tools/task-lock.mjs init`. Never delete or bypass task locks; stale task-lock recovery requires owner-authorized handoff.

## 4. Discover and verify workspace state

Discover actual Git roots under the library and active_workspace; use git worktree list --porcelain for each. Record repository remote/identity, root, worktree, branch, HEAD SHA and dirty state. Old paths are hints only.

Use a worktree only when repository identity, task/agent ownership, lock, branch, revision compatibility and dirty state support the action. Never recreate, remove, reset, clean or overwrite a worktree during discovery. If no compatible worktree exists, mark that task blocked and continue another candidate.

## 5. Determine execution mode

Run library fetch and GitHub identity/ownership checks with at most two short attempts each. Record successful revisions and exact failures. Cached refs are not current remote state.

| Mode | Rule |
|---|---|
| NORMAL | Local identity, project assignment, lock inventory and required remote state are verified. |
| OFFLINE | Remote access failed but local identity, assignment, scope, lock and revisions are verified. Work only on those revisions; no remote write/claim and no claim that remote state is current. |
| READ_ONLY | Identity, assignment, workspace compatibility or lock scope cannot be established. Inspect and verify without changing task records or repositories; save only local recovery state. |
| BLOCKED | No safe actionable task remains after independent candidates were evaluated. State each remaining blocker. |

A fetch or GitHub failure changes only affected operations; it does not terminate the full resume.

## 6. Load and schedule tasks

Inspect task frontmatter first, then only active Status and resume point sections. A candidate must be in progress, assigned to this agent or match one of its configured project responsibilities, have ready dependencies, not await approval/review/QA, have compatible lock/workspace state, and be permitted in the current mode. Human owner, assigned agent and delegation are separate checks: the owner must be this developer, and the assigned agent must be this agent. The owner can delegate either role with `delegated_developer` or `delegated_agent` plus `delegation_authorized_by: <owner>` and an optional `delegation_expires`. Never write a delegation without the owner's instruction.

Never select another agent task by report order or priority. Rank eligible candidates by owned continuation, configured priority, dependency readiness, then age. Checkpoints are hints and recovery caches, not authority over current task or lock state.

Run node tools/resume-workflow.mjs with the library root, project, agent, developer, project responsibilities config, task root, checkpoint directory .agents/resume and lock directory active_workspace/.locks. Keep the returned session token for later passes. The runner retries remote probes at most twice, fingerprints blockers and skips a task after three identical no-progress passes.

## 7. Execute continuously

There are two ways to run the queue:

- **Interactive:** you do the work. Call `run`, complete the task with the steps below, then call `run --session-token <token>` again.
- **Unattended:** `node tools/resume-workflow.mjs continuous` with the same options runs the whole cycle in one process. The project's `agent-responsibilities.json` must define the agent's `executor` and the repository's `validation` commands; without them each task is deferred, never marked done.

`continuous` opens no pull request by default (`--pr-mode defer`). Use `--pr-mode create --authorized-by <owner>` only when the owner has authorized pull requests for this run. `--pr-mode simulate` is for sandboxes: it writes a `simulated:` link into the task record. Handoffs also need `--authorized-by <owner>`. It never merges. Set `pr_mode: none` on review and QA tasks that produce no commits.

The agent may leave its edits uncommitted. In a workspace that started clean, the scheduler validates them and then commits them with the repository's own Git user. It commits nothing outside the task's `paths`, on a protected branch, or for `pr_mode: none`; those edits stay in the workspace and the task is deferred.

A validated result that cannot be recorded yet (offline, unauthorized, or a failed push) is stored locally with its task lock held. A later run finishes it without repeating the work, unless the task or workspace changed.

For each selected task:

1. Read its exact requirements and the repository primary AGENTS.md (or CLAUDE.md only if absent).
2. Verify issue/PR and file conflicts online. Offline, make no remote ownership claim; proceed only when local assignment and lock isolation suffice.
3. Work and validate using project/repository instructions. Record evidence and exact revisions.
4. Update the task and per-agent checkpoint. Do not mark done if required checks failed, were skipped or remain blocked.
5. For implementation-to-QA handoff, record PR URL, head SHA, checks and evidence, update assigned_agent, and transfer the task lock through owner-authorized handoff. QA-to-implementation handoff records findings, repro steps, severity and evidence. Neither agent assumes the other work.
6. Commit, push, open PRs, change issues, merge, deploy or release only when existing user authorization and checkpoint rules permit it. Opening a PR is a handoff, not a stop condition.
7. Immediately schedule again. Skip a blocked task and continue an independent eligible task. After three identical no-progress passes, defer that candidate for this session.

Stop only when no safe actionable candidate remains, all remaining candidates await owner decisions, or the user ends the session. Report blockers and waiting states. Do not ask the user to re-authorize work already approved.

## 8. Checkpoints and restart recovery

Keep a versioned checkpoint at the project resume directory for each agent and a local recovery copy at .agents/resume/local/<group>/<project>/<agent>.json. Include identity/responsibilities, active and last completed tasks, next candidates, repo/worktree/branch/SHA/dirty state, open PRs, pending reviews/QA, blockers, last successful sync, mode, blocker fingerprint/no-progress count and timestamp.

Write shared state atomically only when writable. If synchronization is unavailable, save the local copy and leave shared task/board records untouched. The runner compares the shared and local copies by ancestry, revision and time. When it reports `checkpointConflict`, both files are kept and scheduling continues from task records. Show the owner both versions, then run `checkpoint-resolve --keep shared|local --authorized-by <owner>` with their choice; the other version is archived. On restart, reconcile the checkpoint against current task records, locks, discovered workspaces and remote facts when available. Never trust stale remote claims.

## 9. Final report

Report outcomes, mode, verified revisions, discovered workspaces, handoffs, exact check results, skipped blockers, checkpoint path and next candidate. Finish only when the scheduler confirms no safe work remains or the user stops the session.

## Projects without agent scheduling

1. **Open tasks.** If the newest `report_summary/<developer>/*.md` has a resume index, use it as the task list. Otherwise list matches only, never whole front matter dumps: `grep -l -E '^status: *(in progress|blocked)' tasks/<developer>/*.md repositories/*/tasks/<developer>/*.md` (from the project folder), plus `tasks/*.md` whose `owner:` is `<developer>`. Read only each match's **Status and resume point**. Don't open `done` or `archived` tasks; list teammates' open tasks only if asked. Close linked issues only for PRs named in those resume points that merged to `staging` (checkpoint step 1).
2. **Locks and clones.** Run `node tools/task-lock.mjs list` and compare it with `active_workspace/_wt-*` and the project's work-split record. Report mismatches and stale locks for owner handoff; never edit, release or overwrite another agent's lock or worktree. If the project has `agent-board.md`, report only rows that name this agent or touch the repositories in your resume points. Check each clone with `git -C active_workspace/<repo> status -sb`. If a repository is not cloned here, offer to clone it (URL from the project README's **Repositories** table) and check out the recorded branch, only with the user's authorization. Work that was uncommitted at the checkpoint stayed on the other machine; say so.
3. **Report and continue.** Summarize each task's state and next step, then continue from it. If no task is open, say so and ask what to work on.
