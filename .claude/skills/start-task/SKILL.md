---
name: start-task
description: Starts a code task in this development library's project repositories - confirms which registered repositories it touches, reads their rules, runs the pre-edit checks, creates one task branch with the same name in each from the base branch its rules name (usually staging), and creates the task record. Use when the user starts a new feature, fix, refactor, or other code change, says "start task", or runs /start-task, before any code is edited.
---

# Start a task

Usage: `/start-task <type>/<short-description>` (for example `/start-task feat/booking-calendar`),
or a description of the work. Nothing is committed, pushed, stashed, or reset here.

## Steps

1. **Scope.** This copy's project comes from its folder name (`<project>-library`). From the
   project README's **Repositories** table, confirm with the user which repositories the task
   touches; register an unknown one first (`AGENTS.md` step 1). For each, read its library
   `<project>/<repo-name>/README.md` and its own instruction files (`AGENTS.md`, `CLAUDE.md`,
   `.github/copilot-instructions.md`).
2. **Branch name.** One name for every repository the task touches, so the work lines up
   across them: `<type>/<short-description>` in lowercase kebab-case, with the type its rules
   allow (`feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `chore`, ...). Ask if unclear.
3. **Pre-edit checks**, in each repository (`git -C active_workspace/<repo-name> ...`):
   - `status -sb`: note the branch and any uncommitted changes. Changes that don't belong to
     this task stay where they are: never stash, reset, discard, or carry them onto the new
     branch. If they would be carried along, or their owner is unclear, stop and ask.
   - `fetch origin`. The base branch is the one its rules name for task branches (usually
     `staging`); if they name none, ask.
   - The branch may already exist: `branch --list <branch>` and
     `ls-remote --heads origin <branch>`. If it does, inspect its history and ask whether to
     continue it; never reset or overwrite it.
4. **Create the branch** in each repository from the latest base, without tracking it, so a
   bare `git push` can never target a protected branch:
   `git -C active_workspace/<repo-name> switch --no-track -c <branch> origin/<base>`.
   It gets its own upstream on its first push (`git push -u origin <branch>`), which happens
   only when the user asks.
5. **Task record** (for substantial, multi-step, or ongoing work; `AGENTS.md` step 8): from
   `templates/task-template.md`, at the project level (`<project>/tasks/<task>.md`) when it
   touches two or more repositories, or in the repository's folder
   (`<project>/<repo-name>/tasks/<task>.md`) when it touches one. Fill the objective, the
   affected repositories, and the **Status and resume point**: state `in progress`, the next
   step, and each repository's branch. The library side stays on `docs/<project>-workspace`.
6. **Report** each repository's base, branch, and starting state, and where the task record
   is. Then begin the work, following each repository's own rules and checks.
