---
name: sync-workspace
description: Synchronizes the complete workspace — fetches origin, gets on the developer's docs/<developer>-<project>-workspace branch (or fast-forwards staging in a full copy), merges origin/staging into it with a safe conflict check, and pulls/fast-forwards code repositories in active_workspace/. Use when the user runs /sync-workspace (or /sync-library), or asks to pull, sync, or update the workspace from staging.
---

# Sync Workspace

Synchronizes the development library and all cloned code repositories in `active_workspace/` with the latest changes merged into their integration branches (`staging` / `main`).

## Steps

Never discard, reset, stash, or commit existing work without user consent, and never pull into or commit on a protected branch (`staging`, `main`).

### Part 1: Library Synchronization

`/resume` also runs steps 1–4 of this procedure.

1. **Working tree.** Run `git status` and note the current branch. If there are uncommitted
   changes, report them before pulling anything.
2. **Fetch.** `git fetch origin`. Everything below uses the remote-tracking `origin/staging`,
   the integration branch every library pull request targets.
3. **Get on the right branch.**
   - On a protected branch with uncommitted changes: don't switch or pull. Report the changes
     and ask whether to move them to the library branch first
     (`git switch --no-track -c docs/<developer>-<project>-workspace` keeps them in a project copy;
     `docs/<short-description>` in a full copy).
   - **Project copy (`<project>-library`):** works on one long-lived branch,
     `docs/<developer>-<project>-workspace` (`<developer>` is `gh api user --jq .login`). If it
     exists locally or on `origin` (`git ls-remote --heads origin docs/<developer>-<project>-workspace`),
     `git switch` to it and `git pull` (ask first if the working tree isn't clean); resume points
     from an unmerged checkpoint exist only there. If it doesn't exist anywhere yet, create it when
     library changes are first needed: `git switch --no-track -c docs/<developer>-<project>-workspace origin/staging`.
   - **Full copy (`development_library`, `<owner>_development_library`):** on `staging` with a clean
     tree, fast-forward it (`git merge --ff-only origin/staging`) and stop here. For ongoing work,
     check `gh pr list --state open --json number,title,headRefName,url` for its unmerged branch,
     switch to it, and if several match, ask which.
4. **Merge staging** into that branch (`git merge origin/staging`) so it includes what was merged
   from other copies.
   - Clean: note the updated files and new commits.
   - Conflict only in an `updated_by: [...]` list: keep every unique name from both sides, in order.
   - Any other conflict: stop, show the conflicting lines, and report. Never silently overwrite.

### Part 2: Active Workspaces Synchronization (Code Clones)

Automatically sync each code repository cloned in `active_workspace/`:

5. **Discover code clones.** List each directory in `active_workspace/<repo-name>/` that contains a `.git` folder.
   If `active_workspace/` is empty or has no clones, note this and proceed to Step 7.

6. **Sync each clone (`git -C active_workspace/<repo-name> ...`):**
   For each repository:
   - **Check working tree:** Run `status -sb`.
     - If uncommitted changes exist: **Do not pull or merge** into this branch. Report the dirty files and skip syncing this repository to prevent accidental loss or merge conflicts.
   - **Fetch remotes:**
     ```bash
     git -C active_workspace/<repo-name> fetch origin
     ```
   - **Determine base branch:** Determine the integration base branch from repository rules (usually `staging`, or `main`/`master` if no staging branch exists).
   - **If on the base branch (e.g. `staging`):**
     Fast-forward to latest remote state:
     ```bash
     git -C active_workspace/<repo-name> merge --ff-only origin/<base>
     ```
     Report updated commit hash or "Already up to date".
   - **If on a task branch (e.g. `feat/<name>`, `fix/<name>`):**
     Check whether `origin/<base>` has new commits ahead:
     ```bash
     git -C active_workspace/<repo-name> log --oneline HEAD..origin/<base>
     ```
     - If new commits exist on `origin/<base>`:
       - If the working tree is clean: merge `origin/<base>` into the task branch (`git -C active_workspace/<repo-name> merge origin/<base>`) so the task stays aligned with the latest integration changes. If safe, report new commits merged; if conflicts arise, report them immediately.
       - If uncommitted work is present: report the available upstream commits and notify the developer to merge after committing or checkpointing.

### Part 3: Report Readiness

7. **Output the Unified Workspace Status Banner:**
   ```
   ================================================================================
   ✅ WORKSPACE SYNC COMPLETE
   ================================================================================
   - Library:
     • Branch: <current-branch>
     • Upstream Target: origin/staging (commit <short-hash>)
     • Updates: <number of commits or "Already up to date">
   - Active Workspaces:
     • <repo-1>: <branch> (<status: up to date / fast-forwarded / merged upstream / skipped (dirty)>)
     • <repo-2>: ...
   ================================================================================
   ```
