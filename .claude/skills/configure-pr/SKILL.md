---
name: configure-pr
description: Configures pull request creation mode (auto vs. manual, ready vs. draft) via an interactive Q&A form — either as the project/repository default (used during /add-project setup) or as a per-feature/per-issue override on an active task record. Use when the user runs /configure-pr, asks to change how PRs are created or managed, or wants to toggle auto PR vs. manual PR for a project, repository, or feature/issue.
---

# Configure Pull Request Management (`/configure-pr`)

Usage:
- `/configure-pr` — launches the interactive Q&A form to configure PR management for the current feature/issue task, a specific repository, or the whole project.
- `/configure-pr <auto|manual> [scope]` — directly sets the PR mode for the specified scope (`task`, `<repo-name>`, or `project`).

Every feature or issue always uses its own isolated task branch (`<type>/<short-description>` from `staging`) and links to its GitHub issue (`Closes #<issue>`). This skill controls **when and how** that feature/issue's pull request is created.

---

## PR Creation Modes

| Mode | Behavior when a feature/issue task is verified `done` | How the PR is opened |
|---|---|---|
| **`auto`** *(Default)* | Automatically commits, pushes the task branch, and opens the pull request to `staging` (`Closes #<issue>`) at `/checkpoint` without asking. | Automatically on task completion (or anytime via `/commit-pr-workspace`). |
| **`manual`** | Runs all required verification checks and marks the task ready, but **never opens a code PR automatically**. | Only when the developer explicitly runs `/commit-pr-workspace [repo]` or says **"open a PR"**. |

Both modes never auto-merge code repository pull requests (`gh pr merge` on code repos remains strictly manual on GitHub after review).

### Precedence (Most Specific Wins)

1. **Task / Issue level** (`- **PR mode:** auto | manual` in `tasks/<github-username>/<task>.md`) — overrides repository and project defaults for that specific feature or issue.
2. **Repository level** (`- **PR mode:** auto | manual` in `repositories/<repo-name>/README.md` under `## Branch and pull request rules`) — overrides the project default for that repository.
3. **Project level** (`- **PR mode:** auto | manual` in `<project>/README.md` under `## Constraints and conventions`) — default for all repositories and tasks in the project.
4. **System fallback:** `auto` if not yet recorded anywhere.

---

## Steps

### 1. Inspect Current Configuration

1. Identify the active project (`workspace_knowledge/<group>/<project>/`).
2. Read the current PR mode settings from:
   - Project `README.md` (`## Constraints and conventions`)
   - Registered repository `README.md` files (`## Branch and pull request rules`)
   - The developer's active (`in progress` or `blocked`) task records in `tasks/<github-username>/` (`## Status and resume point`)
3. Display a concise summary of the current PR configuration across the project, repositories, and open feature/issue tasks.

### 2. Run the Interactive Q&A Form

Unless the user already provided the answers in their prompt, ask the following questions (using structured multiple-choice questions when available, or numbered options in plain text):

1. **Q1 — Scope:** *Where should this PR management setting apply?*
   - **Current feature / issue task** (applies only to the selected active task/issue in `tasks/<github-username>/<task>.md`)
   - **Project default** (applies to all repositories and future tasks in `<project>/README.md`)
   - **Specific repository** (applies to a chosen repository in `repositories/<repo-name>/README.md`)
2. **Q2 — PR Creation Mode:** *How should pull requests be created when a feature/issue is finished?*
   - **`auto` (Recommended):** Automatically commit, push the feature branch, and open the PR targeting `staging` (`Closes #<issue>`) as soon as the task is verified `done` at `/checkpoint`.
   - **`manual`:** Do not open a PR automatically when the task is `done`; keep changes on the feature branch until I explicitly run `/commit-pr-workspace` or ask to open the PR.
3. **Q3 — PR Review State:** *Should newly opened pull requests be created as Ready for review or as Draft?*
   - **`ready` (Recommended):** Open pull requests ready for review (`gh pr create`).
   - **`draft`:** Open pull requests in draft state (`gh pr create --draft`) until marked ready on GitHub.

### 3. Record the Setting

Update the target Markdown file(s) and set `updated` to today (adding the developer's GitHub login to `updated_by` if not the creator):

- **If Scope = Project default (`workspace_knowledge/<group>/<project>/README.md`):**
  Under `## Constraints and conventions`, add or update:
  ```markdown
  - **PR mode:** `auto` | `manual` (visibility: `ready` | `draft`) — controls whether verified `done` tasks automatically open code PRs to `staging` at `/checkpoint` (`auto`) or wait for an explicit `/commit-pr-workspace` request (`manual`). Overridable per repository or per feature/issue task via `/configure-pr`.
  ```
- **If Scope = Specific repository (`workspace_knowledge/<group>/<project>/repositories/<repo-name>/README.md`):**
  Under `## Branch and pull request rules`, add or update:
  ```markdown
  - **PR mode:** `auto` | `manual` (visibility: `ready` | `draft`)
  ```
- **If Scope = Current feature / issue task (`.../tasks/<github-username>/<task>.md`):**
  Under `## Status and resume point`, add or update:
  ```markdown
  - **PR mode:** `auto` | `manual` (visibility: `ready` | `draft`)
  ```

### 4. Report Confirmation

Output a clear confirmation summary showing:
- Scope updated (Task/Issue `#<number>`, Repository `<repo>`, or Project `<project>`)
- Active **PR mode** (`auto` vs. `manual`) and **visibility** (`ready` vs. `draft`)
- Exactly what will happen when the feature/issue reaches `/checkpoint` (`done`).
Nothing is committed or pushed by this skill; changes are saved on the library workspace branch for the next `/checkpoint`.

