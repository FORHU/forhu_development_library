---
name: resume
description: Resumes work in this development library from the last checkpoint - syncs the library, switches to the project's docs/<developer>-<project>-workspace branch and merges the latest staging into it, reads only the current developer's open tasks' resume points, checks each code clone's branch, and continues from the next step. Use when the user says "continue" or "resume", or runs /resume, at the start of a session.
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
3. **Sync the library** with the [sync-workspace](../sync-workspace/SKILL.md) procedure, steps 1–4:
   fetch, get on `docs/<developer>-<project>-workspace` (or this work's branch in a full copy),
   and merge `origin/staging` into it. On conflicts, stop and report.
4. **Library updates.** List the files directly in `library_updates/` (not `applied/`) whose
   `applied_by` doesn't include the developer's login, and show each one's title and steps
   before any task. Offer to do the steps; once they're done, add the login to that file's
   `applied_by` (never remove anyone). The next checkpoint commits it.
5. **Find open tasks (Metadata-first inspection)** in the developer's own folders, `workspace_knowledge/<group>/<project>/tasks/<github-username>/`
   and each repository folder's `<project>/repositories/<repo-name>/tasks/<github-username>/`
   (the developer is `gh api user --jq .login`):
   - **Inspect metadata first:** Check each task file's YAML front matter first (read lines 1–10 only or inspect `status:`). Filter for states `in progress` or `blocked`.
   - **Skip completed tasks:** Completely skip reading the body or resume points of tasks marked `status: done`. Never load completed task histories unless explicitly requested.
   - **Read active resume point only:** For each open task (`in progress` or `blocked`), read only its top **Status and resume point** section (status, latest progress, blockers, and next concrete action). Load the full task history only when strictly necessary.
   - Also check task files directly in each `tasks/` (shared tasks, and ones written
     before per-developer folders): resume those whose `owner` is the developer, or that list the
     developer in `updated_by` and have no single owner.
   - List teammates' open tasks (other `tasks/<login>/` folders, and the rest directly in `tasks/`) by title and owner without loading them; take
     one over only if the developer asks: move it into the developer's folder only with its
     creator's agreement (`AGENTS.md` step 10), otherwise set its `owner` and leave it in place.
   - For the developer's tasks, close any linked issue whose pull request has been merged into
     `staging` since the last checkpoint, as in the checkpoint skill's step 1.
6. **Check the code clones** listed in each resume point against what it recorded: branch and
     working-tree status (`git -C active_workspace/<repo> status -sb`). Report any difference.
   - Repository not cloned on this machine: offer to clone it (URL from the project
     README's **Repositories** table) and check out the recorded branch, only with the
     user's authorization.
   - Work that was uncommitted at the checkpoint stayed on the other machine; say so.
7. **Report and continue.** Summarize each task's state and the very next step, then continue
   from it. Don't repeat discovery or registration.

If no task is open, say so and ask what to work on.
