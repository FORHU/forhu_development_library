---
name: resume
description: Resumes work from the last checkpoint - syncs the library branch with staging, gates on unacknowledged library updates, reads only the current developer's open tasks' resume points, checks their code clones, and continues. Use when the user says "continue" or "resume", or runs /resume.
model: sonnet
---

# Resume

Never discard, reset, stash, or commit existing work while resuming.

Follow **Progressive Context Loading** throughout: load only the minimal recovery context required to resume.

## Steps

1. **Scope.** The library root's folder name, minus `-library`, is this copy's project (for
   example `storefront-library` serves `workspace_knowledge/acme/storefront/`). A full copy
   (`development_library` or `<owner>_development_library`) has no fixed project: ask which
   one. Only that project's tasks are resumed. In a project copy, `git sparse-checkout list` should limit
   `workspace_knowledge/` to that project's folder; if it doesn't, offer to set it up as in
   step 4 of the add-project skill.
   - **Developer:** `gh api user --jq .login` is the current developer. If it isn't in the
     project README's **Team** table, they are new: run the new-developer checks in
     `AGENTS.md` step 10 and add them before resuming anything, after step 3's sync, so the
     row is written on the project branch, never on `staging`.
2. **Working tree.** Run `git status` and note the current branch; report uncommitted changes
   before pulling anything.
3. **Sync the library** (don't load another skill): `git fetch origin`; switch to
   `docs/<developer>-<project>-workspace` (or this work's branch in a full copy), creating it with
   `git switch --no-track -c <branch> origin/staging` only if it exists nowhere; ask before pulling
   if tracked files are modified; `git pull --ff-only`; `git merge --no-edit origin/staging`.
   Conflict only in an `updated_by:` list: keep every name. Any other conflict: stop and report.
   In a checkout shared with another agent, run these steps as one fail-closed command:
   `node tools/task-lock.mjs run --library --agent <agent> --op "resume sync" -- <sync script>`.
   On `LOCK_NOT_ACQUIRED`, wait and retry; never break the lock or delete its file.
4. **Library update gate.** Find `library_updates/*.md` (not `applied/`) whose `applied_by` lacks
   `<developer>`. None: go on silently. Otherwise HALT before step 5: for each, show its title,
   project, what changed, linked issues, affected repos and file link; ask the developer to confirm
   they reviewed it; then add their login to `applied_by` and a row to
   `library_updates/applied_by/<developer>.md`. Never treat syncing as acknowledgment.
5. **Open tasks.** If the newest `report_summary/<developer>/*.md` has a resume index, use it as the
   task list. Otherwise list matches only, never whole front matter dumps:
   `grep -l -E '^status: *(in progress|blocked)' tasks/<developer>/*.md repositories/*/tasks/<developer>/*.md`
   (from the project folder), plus `tasks/*.md` whose `owner:` is `<developer>`. Read only each
   match's **Status and resume point**. Don't open `done`/`archived` tasks or teammates' tasks;
   list teammates' open tasks only if asked. Close linked issues only for PRs named in those
   resume points that merged to `staging` (checkpoint step 1).
6. **Check active locks and code clones** listed in each resume point against what it recorded:
   - Run `node tools/task-lock.mjs list` and verify active ownership against `active_workspace/_wt-*` and the project work-split record. Never edit, release, or overwrite another agent's lock or worktree; report any mismatch or stale lock for explicit owner handoff.
   - If the project has `agent-board.md`, report only its rows that name this agent or touch the repositories in your
     resume points: claims, dependencies, contract requests, blockers and handoffs. Skip unrelated rows.
   - Check each clone's branch and working-tree status (`git -C active_workspace/<repo> status -sb`). Report any difference.
   - Repository not cloned on this machine: offer to clone it (URL from the project
     README's **Repositories** table) and check out the recorded branch, only with the
     user's authorization.
   - Work that was uncommitted at the checkpoint stayed on the other machine; say so.
7. **Report and continue.** Summarize each task's state and the very next step, then continue
   from it. Don't repeat discovery or registration.

If no task is open, say so and ask what to work on.
