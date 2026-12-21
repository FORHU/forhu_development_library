---
name: start-task
description: Starts a code task in this development library's project repositories - confirms which registered repositories it touches, links or (on request) creates its GitHub issue on the project's board, reads their rules, runs the pre-edit checks, creates one task branch with the same name in each from the base branch its rules name (usually staging), scaffolds the feature deliverables package (architecture, execution plan, diagrams) per developer via /deliverables, and creates the task record. Use when the user starts a new feature, fix, refactor, or other code change, says "start task", or runs /start-task, before any code is edited.
---

# Start a task

Usage: `/start-task <type>/<short-description>` (for example `/start-task feat/booking-calendar`),
or a description of the work. Nothing is committed, pushed, stashed, or reset here, and
nothing changes on GitHub unless the user says yes in step 2.

Follow **Progressive Context Loading** throughout: load only what is strictly necessary to begin the task.

## Steps

1. **Scope and primary instructions.** This copy's project comes from its folder name (`<project>-library`). From the
   project README's **Repositories** table, confirm with the user which repositories the task
   touches; register an unknown one first (`AGENTS.md` step 1). For each touched repository:
   - **Primary instruction file only:** Read only its primary instruction file: prefer `AGENTS.md` if present; fallback to `CLAUDE.md` only if `AGENTS.md` is absent. **Never load both.**
   - **Defer README loading:** Read the repository's library README (`<project>/repositories/<repo-name>/README.md`) only if `AGENTS.md` lacks build, test, or routing instructions.
   - **Developer verification:** The developer is `gh api user --jq .login`; if they
     aren't in the project README's **Team** table yet, add them first (`AGENTS.md` step 10).

1b. **Mandatory Developer Awareness & Library Update Gate.**
   - Inspect active updates in `library_updates/` against the developer's acknowledgment records in `library_updates/applied_by/<developer>.md` and the update file's `applied_by` front matter (`<developer>` is `gh api user --jq .login`).
   - Check whether there are unacknowledged updates affecting this project or the touched repositories.
   - If unacknowledged updates exist:
     - **HALT** task initialization. Do NOT create branches or edit code.
     - Display the standardized notification banner:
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
     - Explain the specific impact of the update on the requested task (e.g. schema changes, financial ledger constraints, consolidated provider models, or fee calculations).
     - Require explicit acknowledgment before allowing the developer to proceed with `/start-task`.

2. **Issue (Mandatory Gate).** Every task must be linked to a GitHub issue on the project's board before work begins. Check the project README's **Issue tracking** section.
   - **Existing issue:** If the user provided an issue number, view and confirm it: `gh issue view <number> --repo <owner>/<repo>`. **Summarize** the issue's title, core objective, requirements, and acceptance criteria; avoid dumping full raw JSON or lengthy discussion comment threads into context.
   - **Search:** If no number was provided, search open issues: `gh issue list --repo <owner>/<repo> --search "<keywords>"`. If a match is found, show a concise one-line summary and ask to link.
   - **New issue:** If no matching issue exists, draft and create one following the [create-issue skill](../create-issue/SKILL.md), showing title, body, checklist, and board status for confirmation.
   - **Strict requirement:** Never create a task branch or edit code without an issue confirmed and linked. Move the linked issue to the board option mapped to `in progress`.
2b. **Claim-Before-Code Atomic Lock & Collision Gate (Mandatory before worktree/branch creation).**
   - Check existing ownership across all three signals: `node tools/task-lock.mjs list`, existing local worktrees (`active_workspace/_wt-*`), and open GitHub PRs from every author, human developers included, with their files (`gh pr list --repo <owner>/<repo> --state open --json number,author,headRefName,files`). Also check unpublished local branches in the clones (`git -C <clone> for-each-ref refs/heads`) and, when present, the project's `agent-board.md` and teammates' open tasks for that repository. If any conflicting worktree, lock, PR or active work touches the same files, **STOP** and report the conflict before proceeding. Never overwrite, supersede or close another developer's work without the owner's approval.
   - Record the claim in `agent-board.md` (when present) under the library lock, after the task lock is acquired.
   - Acquire an OS-atomic local lock using a repository-qualified task ID (`<repo>#<issue>`):
     `node tools/task-lock.mjs claim --task <repo>#<issue> --agent <agent> --owner <github-username> --branch <branch> --worktree <worktree-path> --github-synced <true|false>`
     The tool resolves the canonical `<library-root>/active_workspace/.locks/` directory even when invoked from inside a nested worktree. If exit code is `2` (`COLLISION`), stop immediately and report the current holder.
   - **Remote visibility:** When GitHub is reachable, move the issue to `In progress` and leave a `[claim] <agent> starting on <branch>` note (or record ownership in the project work-split file). If offline/GitHub is unreachable, pass `--github-synced false`, document the limitation in the task record, and do not assume remote mutual exclusion. **Local locks are not cross-computer distributed locks.**
   - **Stale-lock rule:** Never auto-delete another agent's lock merely because it appears old. Transfer or recover a lock only via explicit owner-authorized handoff (`node tools/task-lock.mjs handoff --task <repo>#<issue> --from <old> --to <new> --authorized-by <owner> --branch <branch> --worktree <path>`).
3. **Branch name.** One name for every repository the task touches, so the work lines up
   across them: `<type>/<short-description>` in lowercase kebab-case, with the type its rules
   allow (`feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `chore`, ...). Ask if unclear.
4. **Pre-edit checks**, in each repository (`git -C active_workspace/<repo-name> ...`):
   - `status -sb`: note the branch and any uncommitted changes. Changes that don't belong to
     this task stay where they are: never stash, reset, discard, or carry them onto the new
     branch. If they would be carried along, or their owner is unclear, stop and ask.
   - `fetch origin`. The base branch is the one its rules name for task branches (usually
     `staging`); if they name none, ask.
   - The branch may already exist: `branch --list <branch>` and
     `ls-remote --heads origin <branch>`. If it does, inspect its history and ask whether to
     continue it; never reset or overwrite it.
5. **Create the branch** in each repository from the latest base, without tracking it, so a
   bare `git push` can never target a protected branch:
   `git -C active_workspace/<repo-name> switch --no-track -c <branch> origin/<base>`.
   It gets its own upstream on its first push (`git push -u origin <branch>`), which happens
   only when the user asks.
6. **Deliverables package & Task record** (Mandatory; `AGENTS.md` step 8):
   - **Deliverables package:** Every task must scaffold its dedicated feature deliverable directory under `deliverables/<github-username>/YYYY-MM-DD-<task-name>/` via the [deliverables skill](../deliverables/SKILL.md):
     - Scaffolds `architecture.md` (technical design & collision analysis), `deliverables.md` (step-by-step phased execution plan), and `diagrams.md` (visual diagrams & plain-language guide for non-technical stakeholders).
   - **Task record:** From `templates/task-template.md`, in the developer's own folder: at the project level (`<project>/tasks/<github-username>/<task>.md`) when it touches two or more repositories, or in the repository's folder (`<project>/repositories/<repo-name>/tasks/<github-username>/<task>.md`) when it touches one. Set `created_by` and `owner` to the developer's GitHub login (`gh api user --jq .login`), with `updated_by: []`.
     - Fill the objective, the affected repositories, and link the deliverables package under **Deliverables & Architecture Reference**.
     - Initialize the **Status and resume point**: state `in progress`, assigned_agent and responsibility from project configuration, priority and dependencies, the next step, each repository's branch/worktree/verified SHA, the linked issue, and the **PR mode** (`auto` or `manual`, inherited from the repository/project `README.md` or overridden for this specific feature/issue via [configure-pr](../configure-pr/SKILL.md); defaults to `auto` if not recorded). The library side stays on `docs/<developer>-<project>-workspace`.
     - **Progressive context:** Load only requirements or ADRs directly relevant to this task; do not load historical or unrelated documents.
7. **Report** each repository's base, branch, starting state, and PR mode (`auto` vs. `manual`), the linked issue and its board status, where the deliverables package is (`deliverables/<github-username>/YYYY-MM-DD-<name>/`), and where the task record is.
   - **Upfront Draft PR ("PR first, then work"):** If the developer prefers to open a Draft PR immediately for early team visibility and CI, offer to run `/commit-pr-workspace` right now to push the initial branch and open the Draft PR on `staging`. Otherwise, proceed with development on the local task branch. Then begin the work, following each repository's own rules and checks.
