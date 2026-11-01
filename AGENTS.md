# Agent instructions

Holds clones in `active_workspace/`. Run clone commands with `git -C active_workspace/<repo> ...`.

Shared files (rules, skills, templates) change first in the maintainer's `development_library`, whoever makes the change and from whichever clone: a PR to its `staging` (or, without access, a request to the maintainer). It is then ported to the template (PR to `staging`, then `main`), and other libraries merge `template/main`. Never commit shared-file edits in a project copy or another library.

`<project>-library` isolates `workspace_knowledge/` via sparse-checkout. In a full library, confirm scope first.

## Working on a task

1. **Registry:** Check project `README.md` Repositories table. Use [`/add-project`](.claude/skills/add-project/SKILL.md) for new projects.
2. **Cloning:** Clone to `active_workspace/<repo>/` only with user consent. Never overwrite.
3. **Progressive loading:**
   - *Layer 1 (Global):* This file (500–1,000 tokens).
   - *Layer 2 (Routing):* Project/repo READMEs (300–800 tokens).
   - *Layer 3 (Task):* Active requirements/ADRs only.
   - *Layer 4 (Recovery):* Top **Status and resume point** on resume (300–800 tokens).
   - *Unrelated docs:* 0 tokens.
4. **Context:** Load no unrelated projects, templates, or knowledge by default. Never read `developer_note.md` for task context.
5. **Code repos:** Read repo instructions (`AGENTS.md`, `CLAUDE.md`) before editing.
   - *Precedence:* Repo rules govern code/tests; this file governs Git/safety (stricter rule wins).
   - *Branches:* Use [`/start-task`](.claude/skills/start-task/SKILL.md) from base. Never edit protected branches. No skills in clones.
   - *Issues:* Run [`/create-issue`](.claude/skills/create-issue/SKILL.md) on request. Link PRs (`Closes #<num>`). Merge to `staging` closes issue and marks done.
   - *Review:* Surgical edits only. Run [`/code-reviewer`](.claude/skills/code-reviewer/SKILL.md) before checkpoints. Report checks accurately (pass/fail/skip/blocked).

## Keeping documentation current

6. **Canonical docs:** Search first; update canonical files rather than duplicating.
7. **Layout:** Specs/tasks/reports in `workspace_knowledge/<group>/<project>/` (multi-repo at project root, single-repo in `repositories/<repo>/`); reusable knowledge in `knowledge/`. No docs in clones.
   - *Per developer:* Tasks in `tasks/<github-username>/<task>.md`; reports in `report_summary/<github-username>/YYYY-MM-DD.md` (project level only). `requirements/`, `decisions/`, and READMEs stay shared. Never write in a teammate's folder.
7b. **Library updates:** A shared change that needs a manual step from each developer also adds `library_updates/YYYY-MM-DD-<title>.md` ([format](library_updates/README.md)). `/resume` shows yours; applying one adds your login to its `applied_by`.
8. **Tasks:** Track substantial work with `templates/task-template.md`. Mark `done` only when verified.
9. **Knowledge:** Record verified facts in project docs; mark unverified as `Pending`.
10. **Attribution:** No secrets. Track author in front matter (`created_by`, `updated_by`). Add new devs to **Team** table. Never delete others' docs (mark `deprecated`).

## Git and checkpoints

11. **Safety:**
    - Never commit, push, or open PR without authorization. Checkpoint requires user request.
    - **Task done = PR authorized:** When a task is verified `done` (step 8), don't ask: commit, push, and open the PR to `staging` (`Closes #<num>`) in each code repo it touched, never merging, then run the library integration ([`/checkpoint`](.claude/skills/checkpoint/SKILL.md) step 8). Not verified (failing/skipped checks) → report and stop.
    - **Integration trigger:** PRs indicate readiness. A mid-task checkpoint commits and pushes the library branch only (no PR). At task completion (or on explicit request), `/checkpoint` opens the library PR, resolves safe conflicts, verifies CI, and auto-merges project copies to `staging`. Code PRs, core library PRs, and `main` delivery are merged manually.
    - **Never delete branches:** Preserve for audit/recovery.
    - **Protected branches:** `staging`, `main`, `master`. Never push/commit to them (see [hooks](knowledge/antigravity/hooks.md)).
    - **Staging-first:** Task PRs target `staging`.
    - **CI gate:** Run `gh pr checks <num>` on `staging` PRs. If `.github/workflows/` is missing, log `N/A (no CI)`. If workflows exist with no checks, treat as `BLOCKED (missing checks)`. Active checks must pass.
    - **Branches:** Project copies use `docs/<dev>-<project>-workspace` (`--no-track`). Full copies use `docs/<desc>`.
    - **Shortcuts** (`developer_note.md`): `commit library`; `commit project [repo]`; `/commit-pr-workspace [repo]` (commit, push, and open PR without merging); `/commit-merge-library` (checkpoint with full integration now, before the task is done).
12. **Checkpoints:** Run [`/checkpoint`](.claude/skills/checkpoint/SKILL.md) to save resume points, commit, and push. When a task completed, it also opens the PRs, resolves safe conflicts, verifies CI, auto-merges project copies (or leaves the PR for core review), and syncs.
13. **Resuming:** Run [`/resume`](.claude/skills/resume/SKILL.md) to fetch, sync `staging`, inspect resume points, and continue.
14. **Human author:** Commits/PRs show human user as author. No AI attribution or co-author trailers.

## Reference

See [architecture.md](architecture.md) for library architecture and maintenance procedures.