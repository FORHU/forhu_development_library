---
name: commit-merge-library
description: Commits library documentation changes, pushes the library workspace branch, creates a PR targeting staging, and automatically merges it into staging. Use when the user runs /commit-merge-library or wants to commit and instantly auto-merge library documentation changes into staging without waiting for a manual PR review.
---

# Commit and Merge Library

Usage:
- `/commit-merge-library`
- `/commit-merge-library "<commit-message>"`

## Strict Rules
- **Library documentation only:** Operates exclusively on the library repository (`workspace_knowledge/`, `report_summary/`, `tasks/`, etc.). NEVER touches code repositories inside `active_workspace/`.
- **Never push directly to protected branches:** Commits to the project workspace branch (`docs/<project>-workspace` or `docs/<desc>`), pushes it, opens a pull request targeting `staging`, and executes auto-merge via `gh pr merge`.
- **Human Author Only:** Commits and PRs carry NO AI co-author, no `Co-Authored-By`, and no "Generated with" lines.

## Steps

1. **Safety & Diff Review:**
   - Review library status and diff (`git status -sb`, `git diff`).
   - Scan for secrets, credentials, or sensitive tokens. Stop immediately if any are found.
   - Verify `git add -A --dry-run` contains NO files inside `active_workspace/` subdirectories.

2. **Branch Check:**
   - In a project copy (`<project>-library`), ensure the active branch is `docs/<project>-workspace`. If on a protected branch (`staging`, `main`), switch to `docs/<project>-workspace` without tracking (`git switch --no-track -c docs/<project>-workspace origin/staging`).
   - In a full copy, use the active `docs/<desc>` branch.

3. **Author Attribution:**
   - Confirm user credentials: `git config user.name`, `git config user.email`, and `gh api user --jq .login`.
   - Update front matter (`created_by` / `updated_by`) for modified or created documents.

4. **Commit:**
   - Stage library changes:
     ```bash
     git add -A
     ```
   - Commit with provided message or a clear summary:
     ```bash
     git commit -m "<message or docs(project): update workspace knowledge>"
     ```

5. **Sync with Remote:**
   - Fetch latest origin:
     ```bash
     git fetch origin
     ```
   - Pull remote branch changes if it exists:
     ```bash
     git pull origin <branch>
     ```
   - Merge origin/staging to detect recent integration changes:
     ```bash
     git pull origin staging
     ```

6. **Push:**
   - Push to origin:
     ```bash
     git push -u origin <branch>
     ```

7. **Create PR & Auto-Merge to Staging:**
   - Check if an open PR exists:
     ```bash
     gh pr list --head <branch> --base staging --state open --json number,url
     ```
   - If none exists, create the pull request targeting `staging`:
     ```bash
     gh pr create --base staging --head <branch> --title "docs: library update" --body "Automated library documentation update via commit-merge-library."
     ```
   - **Auto-merge into staging:**
     ```bash
     gh pr merge <number> --merge
     ```
   - In project copies, fast-forward local staging to stay in sync:
     ```bash
     git fetch origin staging && git merge origin/staging --ff-only
     ```

8. **Report:**
   - Report the merged PR URL, commit message, and confirm documentation is live on `staging`.
