---
name: checkpoint
description: Saves the session so work can resume later in this development library - updates task resume points, reviews the library diff, commits the library branch, pushes it, and opens or updates its pull request to main. Use when the user says "checkpoint" or "turning point", or runs /checkpoint, usually when stopping for now.
---

# Checkpoint

## Authorization

The user saying "checkpoint" or "turning point", or running `/checkpoint`, authorizes exactly:

- **Library:** commit on the library branch, push that branch, open or update its pull request
  to `main`.
- **Code repositories:** nothing, unless the user names them in the request ("checkpoint, and
  commit the API"). If unclear, ask.
- **Merging:** never, not even if the user asks in the same request. Open or update the pull
  request and report its link; the user merges it manually on GitHub. (A PC-wide hook also
  blocks `gh pr merge`.)

Never commit to or push `main` (a PC-wide hook also blocks it). Commits and pull requests carry
no AI attribution: no `Co-Authored-By`, no "Generated with" lines.

## Steps

1. **Save task state.** For every task worked on, update the **Status and resume point**
   section of its task record (`workspace_knowledge/<group>/<project>/tasks/<task>.md`, or
   `<project>/<repo-name>/tasks/<task>.md` for a one-repository task): state, done so far,
   next steps (starting with the very next action), working branches (library branch and pull
   request, each code repository's branch and working-tree status), blockers and open
   questions, last verified date. Create a task record from `templates/task-template.md` for
   ongoing work that has none.
2. **Project status.** If the project's state changed, update its README's Current status.
3. **Code clones.** For each clone in `active_workspace/` with changes, report its branch and
   uncommitted work. Commit, push, or open a pull request there only if the user named that
   repository, following its own rules (branch from and target the branch its `AGENTS.md`
   says, such as `staging`). Record the branch either way.
4. **Review the library diff** (`git status`, `git diff`, including untracked files) for
   secrets, credentials, and sensitive data. If any are found, stop and report.
5. **Check staging.** `git add -A --dry-run` must list nothing inside an `active_workspace/`
   subdirectory, and no clone may be added as an embedded repository.
6. **Check quality.** Links resolve, no template placeholders remain in finished documents,
   `git diff --check` is clean. If structure or conventions changed, `architecture.md` is
   updated. If a user shortcut changed, `developer_note.md` is updated.
7. **Commit, sync, push, pull request:**
   - If on `main`, first move the work to the library branch: in a project copy,
     `docs/<project>-workspace` (`git switch -c docs/<project>-workspace` keeps the changes; if
     that branch already exists, stop and ask); in a full copy,
     `git switch -c docs/<short-description>`.
   - Confirm the author with `git config user.name` and `git config user.email`. Stop and ask
     if it isn't the user.
   - `git add -A`, then commit with a message that summarizes the session.
   - Merge the latest `main`: `git pull origin main` (merge, not rebase, so a pushed branch
     never needs a force push). On conflicts, stop and report.
   - `git push -u origin <branch>`.
   - `gh pr view --json url,state` shows whether the branch has a pull request; a long-lived
     project branch keeps its merged ones, so only an open one counts. If none is open:
     `gh pr create --base main --title "<summary>" --body "<what changed and why>"`.
   - Record the pull request link in each task's resume point. If that changed a file, commit
     and push again.
8. **Report:** what was saved, the library pull request link, checks run and their results,
   anything skipped or failed, and where each task resumes.
