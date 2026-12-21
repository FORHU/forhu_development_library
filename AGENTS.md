# Agent instructions

Holds clones in `active_workspace/`. Run clone commands with `git -C active_workspace/<repo> ...`.

Shared files (rules, skills, templates) change first in the maintainer's `development_library`, whoever makes the change and from whichever clone: a PR to its `staging` (or, without access, a request to the maintainer). It is then ported to the template (PR to `staging`, then `main`), and other libraries merge `template/main`. Never commit shared-file edits in a project copy or another library.

`<project>-library` isolates `workspace_knowledge/` via sparse-checkout. In a full library, confirm scope first.

## Working on a task

1. **Registry:** Check project `README.md` Repositories table. Use [`/add-project`](.claude/skills/add-project/SKILL.md) for new projects.
2. **Cloning:** Clone to `active_workspace/<repo>/` only with user consent. Never overwrite.
3. **Progressive loading standard:** Spend tokens executing tasks, not rereading instructions.
   - *Rule 1 (Minimal Global):* Load only essential global rules initially (`AGENTS.md`, 500–1,000 tokens).
   - *Rule 2 (Scope First):* Identify the active task and affected repositories before reading additional documentation.
   - *Rule 3 (Repo Instructions):* Prefer `AGENTS.md` in code repositories; use `CLAUDE.md` only if `AGENTS.md` is absent. Never load both.
   - *Rule 4 (Targeted Routing):* Read project/repo README and architecture only when necessary for repository mapping, setup, or test commands (300–800 tokens).
   - *Rule 5 (Task Context):* Load only active requirements, ADRs, and references directly relevant to the current task (Layer 3).
   - *Rule 6 (Status Before History):* Inspect task front matter `status:` first. Read top **Status and resume point** only for active tasks (`in progress`, `blocked`). Never load completed task histories (`status: done`) unless explicitly requested.
   - *Rule 7 (Issue Summaries):* Summarize external issue discussions, objectives, and acceptance criteria instead of loading unnecessary histories or raw output.
   - *Rule 8 (Never Reread):* Never reread information or instructions already available in the current session context.
   - *Rule 9 (On-Demand Expansion):* Load additional documentation progressively when a concrete technical need arises.
   - *Unrelated docs:* 0 tokens. Never read `developer_note.md` for task context. Do not remove essential safety, development, or quality requirements to reduce token consumption.
4. **Context:** Load no unrelated projects, templates, or knowledge by default.
5. **Code repos:** Read primary repo instructions before editing: prefer `AGENTS.md` if present; fallback to `CLAUDE.md` only if `AGENTS.md` is absent. Never read both. Read repo README only if instructions lack build/test scripts.
   - *Precedence:* Repo rules govern code/tests; this file governs Git/safety (stricter rule wins).
   - *Branches:* Use [`/start-task`](.claude/skills/start-task/SKILL.md) from base. Never edit protected branches. No skills in clones.
   - *Claim-Before-Code (multi-agent coordination):* Before creating a worktree/branch or editing code, every agent (Claude Code, Codex, Antigravity) must check GitHub issues/PRs, `active_workspace/_wt-*`, and `active_workspace/.locks/`, then acquire an OS-atomic local lock via `node tools/task-lock.mjs claim --task <repo>#<id> --agent <agent> --branch <branch> --worktree <path>` (canonical `<library-root>/active_workspace/.locks/`, even from nested worktrees) and post remote GitHub visibility (`In progress` / `[claim]` comment when online; document offline limitation if unreachable). **Local locks are not cross-computer distributed locks.** Never auto-delete another agent's lock merely because it looks old; stale recovery requires explicit owner-authorized `handoff`. Mid-task `/checkpoint` keeps the lock; release only on verified completion/PR handoff. Use per-agent scratch files where possible to avoid shared Markdown conflicts.
   - *Library lock (shared checkout):* When more than one agent works in the same library checkout, hold the library lock for every library Git write (pull, merge, switch, commit, push) and for each read-modify-write of a shared file (coordination board, work-split record, daily report). Do it fail-closed, as one command: `node tools/task-lock.mjs run --library --agent <agent> --op "<what>" --allow <path>... -- <script>`. The script re-reads, edits, runs `git add -- <own paths>` and `verify-staged`, then commits and pushes. `run` runs nothing unless the claim succeeds, refuses if an allowed path already has uncommitted changes (someone else's work in progress), and releases only its own lock through the owner check. Never chain `claim && ...` across shell lines, never delete a lock file by hand (release only through the tool), and recover a lock only through `handoff --authorized-by <owner>`. Lock order: task locks first, then the library lock, never the reverse (the tool refuses). Never stage or commit another agent's or developer's changes (`git add -A` and `git commit -a` are off-limits there). A stale library lock is escalated to the owner, never broken. Before editing, conflict checks cover every open PR (humans included), unpublished branches and the project's coordination board. Neither agent merges, deploys, closes issues or approves architecture without the owner. Project-specific ownership, ports and environments live in the project's `agent-board.md` (`workspace_knowledge/<group>/<project>/`) when it exists.
   - *Issues:* Run [`/create-issue`](.claude/skills/create-issue/SKILL.md) on request. Link PRs (`Closes #<num>`). Merge to `staging` closes issue and marks done.
   - *Review:* Surgical edits only. Run [`/code-reviewer`](.claude/skills/code-reviewer/SKILL.md) before checkpoints. Report checks accurately (pass/fail/skip/blocked).
   - *Cross-repo contracts:* Verify another repository's behavior from a freshly fetched, named ref (normally `origin/staging`), never from whatever is checked out locally. State the repository, branch and commit; if the remote is unreachable, mark the finding unverified. See [`guidelines/contract-verification.md`](guidelines/contract-verification.md).
   - *UI/UX design:* For new user-facing features, UX audits, or major interface changes, load [`guidelines/ui-ux-design-guidelines.md`](guidelines/ui-ux-design-guidelines.md) on demand (use proportionate planning for small fixes).

## Keeping documentation current

6. **Canonical docs:** Search first; update canonical files rather than duplicating.
7. **Layout:** Specs/tasks/reports/deliverables/UX research in `workspace_knowledge/<group>/<project>/` (multi-repo at project root, single-repo in `repositories/<repo>/`); reusable technical knowledge in `knowledge/`; cross-project standards in `guidelines/`. No docs in clones.
   - *Feature plans:* Use [`/deliverables`](.claude/skills/deliverables/SKILL.md) to scaffold `deliverables/<github-username>/YYYY-MM-DD-<name>/` (`architecture.md` + `deliverables.md` + `diagrams.md`), keeping project `architecture.md` high-level.
   - *Per developer:* Tasks in `tasks/<github-username>/<task>.md`; reports in `report_summary/<github-username>/YYYY-MM-DD.md` (project level only); deliverables in `deliverables/<github-username>/YYYY-MM-DD-<name>/`. `requirements/`, `decisions/`, and READMEs stay shared. Never write in a teammate's folder.
7b. **Library updates:** A shared change that needs a manual step from each developer also adds `library_updates/YYYY-MM-DD-<title>.md` ([format](library_updates/README.md)). `/resume` shows yours; applying one adds your login to its `applied_by`.
8. **Tasks:** Track substantial work with `templates/task-template.md`. Starting a task automatically scaffolds its feature deliverable package via [`/deliverables`](.claude/skills/deliverables/SKILL.md) (`architecture.md` + `deliverables.md` + `diagrams.md`). Mark `done` only when verified.
9. **Knowledge:** Record verified facts in project docs; mark unverified as `Pending`.
10. **Attribution:** No secrets. Track author in front matter (`created_by`, `updated_by`). Add new devs to **Team** table. Never delete others' docs (mark `deprecated`).

## Git and checkpoints

11. **Safety:**
    - Never commit, push, or open PR without authorization. Checkpoint requires user request.
    - **Task done & PR mode (`auto` vs. `manual`):** Use [`/configure-pr`](.claude/skills/configure-pr/SKILL.md) (or `/add-project` setup) to set PR mode per project, repo, or feature/issue task (`auto` default). When a task is verified `done` (step 8): if `auto`, commit, push, and open the PR to `staging` (`Closes #<num>`) in each code repo it touched without asking (never merging); if `manual`, verify checks and wait for `/commit-pr-workspace` (or explicit PR request); then run library integration ([`/checkpoint`](.claude/skills/checkpoint/SKILL.md) step 8). Not verified (failing/skipped checks) → report and stop.
    - **Integration trigger:** PRs indicate readiness. A mid-task checkpoint commits and pushes the library branch only (no PR). At task completion (or on explicit request), `/checkpoint` opens the library PR, resolves safe conflicts, verifies CI, and auto-merges project copies to `staging`. Code PRs, core library PRs, and `main` delivery are merged manually.
    - **Never delete branches:** Preserve for audit/recovery.
    - **Protected branches:** `staging`, `main`, `master`. Never push/commit to them (see [hooks](knowledge/antigravity/hooks.md)).
    - **Staging-first:** Task PRs target `staging`.
    - **CI gate:** Run `gh pr checks <num>` on `staging` PRs. If `.github/workflows/` is missing, log `N/A (no CI)`. If workflows exist with no checks, treat as `BLOCKED (missing checks)`. Active checks must pass.
    - **Branches:** Project copies use `docs/<dev>-<project>-workspace` (`--no-track`). Full copies use `docs/<desc>`.
    - **Shortcuts** (`developer_note.md`): `commit library`; `commit project [repo]`; `/commit-pr-workspace [repo]` (commit, push, and open PR without merging); `/commit-merge-library` (checkpoint with full integration now, before the task is done); `/configure-pr` (set `auto` or `manual` PR mode per project, repo, or feature/issue); `/deliverables [name]` (scaffold feature architecture, step-by-step deliverables, and plain-language diagrams).
12. **Checkpoints:** Run [`/checkpoint`](.claude/skills/checkpoint/SKILL.md) to save resume points, commit, and push. When a task completed, it also opens the PRs, resolves safe conflicts, verifies CI, auto-merges project copies (or leaves the PR for core review), and syncs.
13. **Resuming:** Run [`/resume`](.claude/skills/resume/SKILL.md) to fetch, sync `staging`, and check library updates. In projects with an `agent-responsibilities.json` it then schedules continuously: it discovers actual worktrees, uses NORMAL/OFFLINE/READ_ONLY/BLOCKED modes, saves per-agent checkpoints, and continues past independent blockers. A report pointer is never sole task-selection authority.
14. **Human author:** Commits/PRs show human user as author. No AI attribution or co-author trailers.

## Reference

See [architecture.md](architecture.md) for library architecture and maintenance procedures.
