---
name: resume
description: Resumes work in this development library from the last checkpoint - syncs the library, switches to the project's docs/<developer>-<project>-workspace branch and merges the latest staging into it, reads only the current developer's open tasks' resume points, checks each code clone's branch, and continues from the next step. Use when the user says "continue" or "resume", or runs /resume, at the start of a session.
---

# Resume

Never discard, reset, stash, or commit existing work while resuming.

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
2. **Working tree.** Run `git status` and note the current branch. If there are uncommitted
   changes, report them before pulling anything.
3. **Sync the library.**
   - `git fetch origin`. Everything below uses the remote-tracking `origin/staging`, the
     integration branch every library pull request targets; never pull into or commit on a
     protected branch (`staging`, `main`).
   - On a protected branch with uncommitted changes: don't switch or pull. Report the changes
     and ask whether to move them to the library branch first
     (`git switch --no-track -c docs/<developer>-<project>-workspace` keeps them in a project copy;
     `docs/<short-description>` in a full copy).
   - **Switch to the project branch.** A project copy works on one long-lived branch,
     `docs/<developer>-<project>-workspace`. If it exists locally or on `origin`
     (`git ls-remote --heads origin docs/<developer>-<project>-workspace`), `git switch` to it and
     `git pull` (ask first if the working tree isn't clean); resume points from an unmerged
     checkpoint exist only there. If it doesn't exist anywhere yet, create it when library
     changes are first needed: `git switch --no-track -c docs/<developer>-<project>-workspace origin/staging`.
     In a full copy, check `gh pr list --state open --json number,title,headRefName,url` for
     this work's unmerged checkpoint branch, switch to it, and if several match, ask which.
   - Merge the latest staging into the project branch (`git merge origin/staging`) so it
     includes what was merged from other copies. On conflicts, stop and report.
4. **Find open tasks** in the developer's own folders, `workspace_knowledge/<group>/<project>/tasks/<github-username>/`
   and each repository folder's `<project>/repositories/<repo-name>/tasks/<github-username>/`
   (the developer is `gh api user --jq .login`): files whose State is `in progress` or
   `blocked`. Also check task files directly in each `tasks/` (shared tasks, and ones written
   before per-developer folders): resume those whose `owner` is the developer, or that list the
   developer in `updated_by` and have no single owner. Read only each one's top **Status and resume point** section. List teammates'
   open tasks (other `tasks/<login>/` folders, and the rest directly in `tasks/`) by title and owner without loading them; take
   one over only if the developer asks: move it into the developer's folder only with its
   creator's agreement (`AGENTS.md` step 10), otherwise set its `owner` and leave it in place.
   For the developer's tasks, close any linked issue whose pull request has been merged into
   `staging` since the last checkpoint, as in the checkpoint skill's step 1.
5. **Check the code clones** listed in each resume point against what it recorded: branch and
   working-tree status (`git -C active_workspace/<repo> status -sb`). Report any difference.
   - Repository not cloned on this machine: offer to clone it (URL from the project
     README's **Repositories** table) and check out the recorded branch, only with the
     user's authorization.
   - Work that was uncommitted at the checkpoint stayed on the other machine; say so.
6. **Report and continue.** Summarize each task's state and the very next step, then continue
   from it. Don't repeat discovery or registration.

If no task is open, say so and ask what to work on.
