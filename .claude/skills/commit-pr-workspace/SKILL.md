---
name: commit-pr-workspace
description: Commits changes in active_workspace code repositories, pushes task branches to origin, and opens pull requests targeting staging WITHOUT merging. Use when the user runs /commit-pr-workspace, says "commit project and open a PR", or wants to submit code for review without auto-merging.
---

# Commit and Open PR for Workspace (No Merge)

Usage:
- `/commit-pr-workspace` (commits and opens PRs for all modified code repos in `active_workspace/`)
- `/commit-pr-workspace <repo-name>` (limits to a specific repository)

Can be invoked at two distinct points in the task lifecycle:
1. **Upfront at task start ("PR first, then work"):** Pushes the initial branch and opens a Draft PR on `staging` for early visibility, code discussions, and CI verification while development proceeds.
2. **On-demand mid-task or upon completion:** Submits the code changes for review without waiting for or coupling to a `/checkpoint`.

## Strict Rules
- **NEVER merge:** The pull request is opened and verified, but NEVER merged (`gh pr merge` is forbidden). Merging is strictly manual on GitHub by the lead or maintainer.
- **NEVER commit or push to protected branches:** If any repository is on `staging`, `main`, or `master`, STOP immediately and ask to move work to a task branch created with `/start-task`.
- **Human Author Only:** Commits and PRs carry NO AI co-author, no `Co-Authored-By`, and no "Generated with" lines.
- **Code Repos Only:** This skill operates only on code clones inside `active_workspace/`. It never commits library documentation (use `/checkpoint` for library docs).

## Steps

1. **Identify Repositories:**
   - Inspect `active_workspace/` for subdirectories with uncommitted changes or commits ahead of origin:
     `git -C active_workspace/<repo> status -sb`
   - If a repository was named in the command (e.g. `/commit-pr api`), operate only on that one.
   - If no repository has changes, report that all code workspaces are clean and stop.

2. **Branch & Safety Validation:**
   For each target repository:
   - Check the current branch: `git -C active_workspace/<repo> branch --show-current`.
   - If the branch is `main`, `master`, or `staging`: **ABORT**. Report that code must be on a task branch created via `/start-task` (e.g. `feat/...`, `fix/...`).
   - Verify `git -C active_workspace/<repo> remote get-url origin` matches the registered repository URL in the project README.
   - Scan diff (`git -C active_workspace/<repo> diff`) for hardcoded secrets, `.env` files, credentials, or debug code. Stop if sensitive data is found.

3. **Validation & Checks:**
   - Read the repository's own instruction files (`AGENTS.md`, `CLAUDE.md`, or package scripts) for required lint, build, or test commands.
   - Run the required checks.
   - If any check fails, STOP and report the failure with triage details. Never push broken code or failing tests.

4. **Commit:**
   - Determine or prompt for a clear conventional commit message (`feat: ...`, `fix: ...`, `chore: ...`).
   - Stage and commit all changes in the code repository:
     ```bash
     git -C active_workspace/<repo> add -A
     git -C active_workspace/<repo> commit -m "<type>: <description>"
     ```

5. **Push:**
   - Push the task branch to origin with upstream tracking:
     ```bash
     git -C active_workspace/<repo> push -u origin <task-branch>
     ```

6. **Open Pull Request (Target: staging, NO Merge):**
   - Check if an open pull request already exists for this branch:
     ```bash
     gh pr list --repo <owner>/<repo> --head <task-branch> --state open --json number,url
     ```
   - If none exists, identify the linked GitHub issue from the active task record in `workspace_knowledge/<group>/<project>/tasks/<github-username>/<task>.md` (or `<project>/repositories/<repo-name>/tasks/<github-username>/<task>.md`) (or prompt for one).
   - Check the visibility setting from the task record, repository README, or project README (configured via [configure-pr](../configure-pr/SKILL.md): `ready` by default, or `draft` to pass `--draft`).
   - Create the pull request targeting `staging`:
     ```bash
     gh pr create --repo <owner>/<repo> --base staging --head <task-branch> --title "<title>" --body "<summary>\n\nCloses #<issue-number>"
     ```
     (Add `--draft` if configured as `draft`.)
   - **CRITICAL - DO NOT MERGE:** Do NOT execute `gh pr merge`. Do NOT pass `--auto`. Leave the pull request open for senior developer / maintainer review.

7. **Verify CI:**
   - Check pull request checks:
     ```bash
     gh pr checks <number> --repo <owner>/<repo>
     ```
   - Record CI status: `pass`, `failed`, `in progress`, `N/A (no CI configured)` when the repository has no `.github/workflows/`, or `BLOCKED (expected checks missing)` when workflows exist but no checks are reported.

8. **Update Task & Report:**
   - In the active task record (`workspace_knowledge/<group>/<project>/tasks/<github-username>/<task>.md` (or `<project>/repositories/<repo-name>/tasks/<github-username>/<task>.md`)), update the **Status and resume point** with:
     - The code repository branch name
     - The pull request URL
     - The pull request status: `Open (Awaiting review)`
     - CI checks outcome
   - Report clearly to the user:
     - Repository: `<repo-name>`
     - Task branch: `<task-branch>`
     - Pull Request URL
     - CI status
     - Status: **PR created and awaiting manual review (No merge performed)**.
