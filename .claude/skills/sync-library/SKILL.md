---
name: sync-library
description: Synchronizes this library copy with origin/staging - fetches origin, merges origin/staging into the project's docs/<developer>-<project>-workspace branch (or fast-forwards staging in a full copy), detects any conflicts, and optionally syncs active code clones in active_workspace/. Use when the user runs /sync-library, or asks to pull, sync, or update from staging.
---

# Sync Library

Synchronizes the local library copy with the latest changes merged into `origin/staging` by teammates or other copies.

## Steps

1. **Verify working tree.**
   Run `git status`. If there are uncommitted changes on the library branch, report them and ask whether to commit them first via `/checkpoint` or continue. Never discard, stash, or reset existing changes.

2. **Fetch latest changes.**
   Run:
   ```bash
   git fetch origin
   ```

3. **Merge `origin/staging` into the working branch:**
   - **In a project copy (`<project>-library`):**
     Ensure you are on `docs/<developer>-<project>-workspace`:
     ```bash
     git merge origin/staging
     ```
   - **In a full copy (`development_library`):**
     If on `staging`, fast-forward:
     ```bash
     git merge --ff-only origin/staging
     ```
     If on a descriptive feature/doc branch (`docs/<name>`), merge `origin/staging` into it.

4. **Conflict Check:**
   - If clean: note the updated files and new commits.
   - If there is a merge conflict:
     - If the conflict is only in an `updated_by: []` list: resolve it by preserving all unique names from both sides in order.
     - On any other document conflict: stop immediately, show the conflict diff, and report it to the user. Never silently overwrite.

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

6. **Report Readiness:**
   Output the sync status banner:
   ```
   ================================================================================
   âœ… SYNC COMPLETE: UP TO DATE WITH STAGING
   ================================================================================
   - Library Branch: <current-branch>
   - Upstream Target: origin/staging (commit <short-hash>)
   - New Updates Applied: <number of commits or "Already up to date">
   ================================================================================
   ```