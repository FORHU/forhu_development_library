# Agent instructions

Markdown library holding clones in `active_workspace/`. Start sessions from library root; run clone commands with `git -C active_workspace/<repo> ...`.

Derived from `development_library_template`. Shared files change only in template via PR to `staging`, then merged to `main`. Never edit shared files in a library copy.

`<project>-library` isolates `workspace_knowledge/` via sparse-checkout. Never disable it or edit other projects. In a full library, confirm project scope first.

## Working on a task

1. **Registry:** Check project `README.md` Repositories table. Follow links for registered repos; inspect unknown repos first. Run [`/add-project`](.claude/skills/add-project/SKILL.md) for new projects.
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
   - *Branches:* Use [`/start-task`](.claude/skills/start-task/SKILL.md) from base (e.g. `staging`). Never edit protected branches. No skills in clones.
   - *Issues:* Run [`/create-issue`](.claude/skills/create-issue/SKILL.md) on request. Link PRs (`Closes #<num>`). Merge to `staging` closes issue and marks done.
   - *Review:* Surgical edits only. Run [`/code-reviewer`](.claude/skills/code-reviewer/SKILL.md) before checkpoints. Report checks accurately (passed/failed/skipped/blocked).

## Keeping documentation current

6. **Canonical docs:** Search first; update canonical files rather than duplicating.
7. **Layout:** Specs/tasks/reports in `workspace_knowledge/<group>/<project>/` (multi-repo at project root, single-repo in `repositories/<repo>/`); reusable knowledge in `knowledge/`. No docs in clones.
8. **Tasks:** Track substantial work with `templates/task-template.md`. Mark `done` only when verified.
9. **Knowledge:** Record verified facts in project docs; mark unverified as `Pending`.
10. **Attribution:** No secrets. Track author in front matter (`created_by`, `updated_by`). Add new devs to **Team** table. Never delete others' docs (mark `deprecated`).

## Git and checkpoints

11. **Safety:**
    - Never commit, push, or open PR without authorization. Checkpoint requires user request.
    - **Never merge PRs:** Merging is strictly manual on GitHub.
    - **Never delete branches:** Preserve for audit/recovery.
    - **Protected branches:** `staging`, `main`, `master`. Never push/commit to them (see [hooks](knowledge/antigravity/hooks.md)).
    - **Staging-first:** Task PRs target `staging`. Delivery to `main` is manual.
    - **CI gate:** Run `gh pr checks <number>` on `staging` PRs before reporting ready.
    - **Branches:** Project copies use `docs/<project>-workspace` (`--no-track` from `origin/staging`). Full copies use `docs/<short-description>`.
    - **Shortcuts** (`developer_note.md`): `commit library` commits library branch; `commit project [repo]` commits repo task branch.
12. **Checkpoints:** Run [`/checkpoint`](.claude/skills/checkpoint/SKILL.md) to update resume points, daily report, commit, push, and open PR to `staging`.
13. **Resuming:** Run [`/resume`](.claude/skills/resume/SKILL.md) to fetch, sync `staging`, inspect resume points, and continue.
14. **Human authorship:** Commits and PRs show only the human user as author. No AI attribution or co-author trailers.

## Reference

See [architecture.md](architecture.md) for library architecture and maintenance procedures.
