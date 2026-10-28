---
name: resume
description: Resumes work in this development library from the last checkpoint - syncs the library, finds an unmerged checkpoint branch, reads only the open tasks' resume points, checks each code clone's branch, and continues from the next step. Use when the user says "continue" or "resume", or runs /resume, at the start of a session.
---

# Resume

Never discard, reset, stash, or commit existing work while resuming.

## Steps

1. **Scope.** The library root's folder name, minus `-library`, is this copy's project (for
   example `storefront-library` serves `workspace_knowledge/acme/storefront/`). A full copy
   (`development_library` or `<owner>_development_library`) has no fixed project: ask which
   one. Only that project's tasks
   are resumed. In a project copy, `git sparse-checkout list` should limit
   `workspace_knowledge/` to that project's folder; if it doesn't, offer to set it up as in
   step 4 of the add-project skill.
2. **Working tree.** Run `git status` and note the current branch. If there are uncommitted
   changes, report them before pulling anything.
3. **Sync the library.**
   - `git fetch origin`.
   - Bring `main` up to date:
     - On `main` with a clean tree: `git pull`.
     - On `main` with uncommitted changes: don't pull. Report the changes and ask whether to
       move them to a branch first (`git switch -c docs/<short-description>` keeps them).
     - On another branch: `git fetch origin main:main` (fast-forward only; it refuses rather
       than overwrite anything).
   - Check for unmerged checkpoints: `gh pr list --state open --json number,title,headRefName,url`.
     A checkpoint whose pull request isn't merged has its resume points only on its branch.
     If one belongs to this project, `git switch <branch>` and `git pull` (ask first if the
     working tree isn't clean). If several do, ask which.
4. **Find open tasks** in `workspace_knowledge/<group>/<project>/tasks/`: files whose State is
   `in progress` or `blocked`. Read only each one's top **Status and resume point** section.
5. **Check the code clones** listed in each resume point against what it recorded: branch and
   working-tree status (`git -C active_workspace/<repo> status -sb`). Report any difference.
   - Repository not cloned on this machine: offer to clone it (URL from
     the project README's **Repositories** table) and check out the recorded branch, only with the user's
     authorization.
   - Work that was uncommitted at the checkpoint stayed on the other machine; say so.
6. **Report and continue.** Summarize each task's state and the very next step, then continue
   from it. Don't repeat discovery or registration.

If no task is open, say so and ask what to work on.
