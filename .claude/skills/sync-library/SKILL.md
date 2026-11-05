---
name: sync-library
description: The one library sync procedure (also used by /resume) - fetches origin, gets on the developer's docs/<developer>-<project>-workspace branch (or fast-forwards staging in a full copy), merges origin/staging into it with a safe conflict check, and optionally syncs code clones in active_workspace/. Use when the user runs /sync-library, or asks to pull, sync, or update from staging.
---

# Sync Library

Synchronizes the local library copy with the latest changes merged into `origin/staging` by teammates or other copies.

## Steps

The one sync procedure: `/resume` runs steps 1–4 too. Never discard, reset, stash, or commit
existing work, and never pull into or commit on a protected branch (`staging`, `main`).

1. **Working tree.** Run `git status` and note the current branch. If there are uncommitted
   changes, report them before pulling anything.
2. **Fetch.** `git fetch origin`. Everything below uses the remote-tracking `origin/staging`,
   the integration branch every library pull request targets.
3. **Get on the right branch.**
   - On a protected branch with uncommitted changes: don't switch or pull. Report the changes
     and ask whether to move them to the library branch first
     (`git switch --no-track -c docs/<developer>-<project>-workspace` keeps them in a project copy;
     `docs/<short-description>` in a full copy).
   - **Project copy (`<project>-library`):** it works on one long-lived branch,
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

5. **Code Clones (Optional Sync):**
   Check each code repository in `active_workspace/`. If the user asks to sync code repositories as well (or if asked "sync-library all"):
   - For each clone in `active_workspace/<repo-name>/`, run:
     ```bash
     git -C active_workspace/<repo-name> fetch origin
     ```
   - If the code clone is on its integration branch (e.g. `staging`), fast-forward it:
     ```bash
     git -C active_workspace/<repo-name> merge --ff-only origin/staging
     ```

6. **Mandatory Developer Awareness & Library Update Detection:**
   Check whether newly fetched/merged changes introduce or modify files in `library_updates/`, project specifications (`requirements/`), or task plans.
   - Inspect active updates in `library_updates/` against the developer's acknowledgment records in `library_updates/applied_by/<developer>.md` and `applied_by` front matter (`<developer>` is `gh api user --jq .login`).
   - If unacknowledged updates exist, **NEVER SILENTLY SKIP**. Display the standardized notification banner:
     ```
     ================================================================================
     📢 NEW PROJECT UPDATE — <PROJECT NAME> <UPDATE TITLE>
     ================================================================================
     A new approved development initiative has been published.

     - Project: <Affected project>
     - What changed: <Key architectural/functional changes>
     - Canonical specification: <file-path-link>
     - Relevant development tasks:
       - API: <Issue numbers / links>
       - Web: <Issue numbers / links>
       - Mobile: <Issue numbers / links>
     - Affected Repositories: <List of repos>
     - Dependencies: <Immediate vs waiting on backend/contracts>
     - Required action:
       1. Review the updated specification.
       2. Review the relevant GitHub issues.
       3. Understand dependencies and implementation requirements.
       4. Confirm your assigned work or coordinate with the project owner.
       5. Begin implementation when dependencies permit.
     ================================================================================
     ```
   - Remind the developer that synchronization does not constitute acknowledgment; explicit confirmation is required to record acknowledgment.

7. **Report Readiness:**
   Output the sync status banner:
   ```
   ================================================================================
   ✅ SYNC COMPLETE: UP TO DATE WITH STAGING
   ================================================================================
   - Library Branch: <current-branch>
   - Upstream Target: origin/staging (commit <short-hash>)
   - New Updates Applied: <number of commits or "Already up to date">
   - Pending Acknowledgment: <None / "X unacknowledged update(s)">
   ================================================================================
   ```