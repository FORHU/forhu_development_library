---
name: checkpoint
description: Saves the session so work can resume later in this development library - updates task resume points, commits the developer branch, and pushes it. When a task was verified done, it also opens each touched code repository's PR to staging (never merged) and integrates the library - opens its PR to staging, resolves safe conflicts, verifies CI, auto-merges project copies into staging (or leaves core library PRs for manual review), and syncs local staging. Use when the user says "checkpoint" or "turning point", or runs /checkpoint, and when a task is verified done.
---

# Checkpoint

## Authorization

The user saying "checkpoint" or "turning point", or running `/checkpoint`, authorizes exactly:

- **Library:** commit on the library branch and push that branch. Its pull request to
  `staging` is opened and integrated (step 8, Steps 3–9) only when a task completed (below) or
  the user asks ("checkpoint and merge"). Delivering `staging` to `main` is the developer's,
  done by hand.
- **Code repositories:** nothing, unless the user names them in the request ("checkpoint, and
  commit the API") or a task completed. If unclear, ask.

**Task completion** (a task's state became `done` this session, verified as in
[AGENTS.md](../../../AGENTS.md) step 8) authorizes, without asking the developer:

- In each code repository the task touched, governed by the task/repository/project **PR mode** (`auto` vs. `manual`, configured via [configure-pr](../configure-pr/SKILL.md); defaults to `auto` if not recorded):
  - **`auto`:** commit on its task branch, push it, and open its pull request to `staging` with `Closes #<issue>` (step 4). Never merge it.
  - **`manual`:** run all required verification checks and report that the feature/issue branch is verified and ready, but **never auto-open the code repository PR**. `/checkpoint` strictly preserves the developer's choice of PR timing — whether they created an upfront Draft PR at task start ("PR first, then work") or choose to open the PR on-demand via `/commit-pr-workspace` after the task is finished.
- The full library integration (step 8, Steps 1–10).

If checks failed, were skipped, or are blocked, the task isn't `done`: report it and open no
pull request.
- **Project board and issues:** moving the board status of issues linked in the task records
  worked on this session to the option mapped to the task's state, and closing a linked
  issue whose pull request has been merged into `staging` (step 1). Nothing else on GitHub:
  no new issues, no comments, and no other closing.
- **Merging into staging:**
  - **Project copies (`<name>-library`):** Authorized automatically once safe conflicts are resolved
    and CI verification passes (`gh pr merge <number> --merge`).
  - **Core library copies (`development_library`, `development_library_template`):** PRs targeting `staging`
    are opened for maintainer review and merged manually on GitHub, since core architectural changes govern all projects.
  - **Delivering `staging` to `main`:** Strictly manual on GitHub across all repositories. (A PC-wide hook blocks `gh pr merge` targeting `main` or `master`.)

Never commit to or push a protected branch, `staging` or `main` (a hook also blocks it). Commits and pull requests carry
no AI attribution: no `Co-Authored-By`, no "Generated with" lines.

## Resilient execution modes and continuous scheduling

This section applies only to projects with an `agent-responsibilities.json`.

- Keep a per-agent session lease and task locks while the session is active. Release only the matching session token; release a task lock only after verified completion or authorized handoff. Lock order remains task lock first, then library lock.
- Retry fetch/GitHub probes at most twice; retain exact status and revision evidence. NORMAL permits existing authorized operations; OFFLINE allows isolated work on verified local revisions and local checkpoint writes only; READ_ONLY permits inspection and local recovery state only; BLOCKED means no safe actionable candidate remains.
- A network failure, missing worktree, blocked task or pending review does not stop independent candidates. Discover actual repository roots and registered worktrees; never recreate, reset, delete or overwrite worktrees during discovery.
- Save a versioned per-agent checkpoint and local recovery fallback atomically. Record identity, responsibilities, active/last completed/next tasks, worktree/branch/SHA, PR/review/QA state, blockers, last successful sync, mode and blocker fingerprint.
- After each completed task, PR creation, checkpoint or handoff, continue the resume scheduler. An open PR transitions the task to review/QA; it does not end the session. After three identical no-progress passes, defer that candidate and try another.
- Explicit implementation/QA handoff records the receiving assigned_agent, PR/head SHA, checks/evidence and an owner-authorized task-lock handoff. No remote claim is made offline.
- Existing issue, board, attribution, branch, CI, protected-branch, PR-mode and merge rules remain in force. Offline checkpoints do not mark tasks done or perform remote actions.
- Never overwrite a checkpoint the runner refused to replace (`checkpointRefused`, `checkpointConflict`). The owner resolves it as described in the [resume skill](../resume/SKILL.md).

## Steps

1. **Save task state.** For every task worked on, update the **Status and resume point**
   section of its task record (`workspace_knowledge/<group>/<project>/tasks/<github-username>/<task>.md`, or
   `<project>/repositories/<repo-name>/tasks/<github-username>/<task>.md` for a one-repository task): state, done so far,
   next steps (starting with the very next action), working branches (library branch and pull
   request, each code repository's branch and working-tree status), blockers and open
   questions, last verified date. Create a task record from `templates/task-template.md` for
   ongoing work that has none, in the developer's own `tasks/<github-username>/` folder, with
   `created_by` and `owner` set to the developer, and ensure its corresponding feature deliverable package
   (`deliverables/<developer>/YYYY-MM-DD-<name>/` via `/deliverables`) is scaffolded and linked. Never edit a task in a teammate's folder.

   For each linked issue (the **Issues** line), sync its status on each board it is on with
   the task's state, using the project README's **Status mapping** (`planned`,
   `in progress`, `done`; leave a `blocked` task's issue where it is) and the commands in
   [create-issue](../create-issue/SKILL.md) step 6. Never move an issue backwards from a
   status people set, such as a QA state. Record the new status on the Issues line.

   **Delivered to `staging` means closed:** for each linked issue whose pull request is
   merged into `staging` (`gh pr view <number> --repo <owner>/<repo> --json state,baseRefName` shows `MERGED` into `staging`),
   close it with `gh issue close <number> --repo <owner>/<repo> --reason completed`,
   move it to the option mapped to `done`, and record `closed (merged to staging)` on the
   Issues line. Close nothing whose pull request isn't merged into `staging`.

   **Library updates:** if the developer finished a [library update](../../../library_updates/README.md)'s
   steps this session, add their login to its `applied_by` (never remove anyone). If they
   created an update and every developer in this library's project Team tables is now listed,
   move it to `library_updates/applied/`.
2. **Report summaries**, from `templates/report-summary-template.md`, one per developer
   (`<github-username>` is `gh api user --jq .login`), in two parts: a report for
   non-technical readers, which they copy and paste, so it stands alone (**Summary**, **What Was
   Accomplished**, **Current Status**, **Next Tasks**, **Blockers**, **Overall Status**, in
   everyday words: what people can now do, what's next, what's blocked, and what wasn't tested;
   no branches, commands, paths, or pull request numbers), then **Technical Details** for the
   team: **What we've done today**, **Current tasks**, **Next tasks**, **Completed**, and
   **Blockers**. It is saved as
   `workspace_knowledge/<group>/<project>/report_summary/<github-username>/YYYY-MM-DD.md`:
   the developer's whole day across every repository and the library, with a section per
   repository worked on. Reports live only at the project level, never in repository
   folders.

   One file per developer per day: if the developer's file for today already exists from an
   earlier checkpoint, update it in place. Never edit a teammate's report. Link to task
   records and pull requests instead of copying them.
3. **Project status.** If the project's state changed, update its README's Current status.
4. **Code clones.** For each clone in `active_workspace/` with changes, report its branch and
   uncommitted work. Commit, push, or open a pull request there only if the user named that
   repository or a task touching it completed, following its own rules (branch from and target
   the branch its `AGENTS.md` says, such as `staging`). For a completed task, check its **PR mode** (`auto` vs. `manual`, resolved from the task record $\rightarrow$ repository README $\rightarrow$ project README $\rightarrow$ `auto` default):
   - **`auto`:** run the [commit-pr-workspace](../commit-pr-workspace/SKILL.md) procedure for each repository it touched (checks, commit, push, pull request to `staging` with `Closes #<issue>`, CI, never merged).
   - **`manual`:** run all required verification checks (step 3 of `commit-pr-workspace`), leave the pull request unopened, and record `PR: Pending manual creation (/commit-pr-workspace)` on the task record unless the user explicitly asked to open a PR in this request.
   If verification stops on a failing check, the task isn't `done`. Record the branch, and the pull request link (or manual-PR status), on the task either way.
5. **Review the library diff** (`git status`, `git diff`, including untracked files) for
   secrets, credentials, and sensitive data. If any are found, stop and report.
   - **Deleted, moved, or renamed documents:** `git diff -M --name-status --diff-filter=DR HEAD`
     lists them. For each, read its `created_by` from the last committed version
     (`git show HEAD:<path>`); for an older document without it, use its first commit's
     author (`git log --diff-filter=A --format=%an -- <path>`). If it was created by anyone
     other than the developer, stop: name the file and its creator, and ask whether to
     restore it (`git restore --staged --worktree --source=HEAD -- <path>`) or keep the
     change because its creator agreed. Never commit it without that answer.
6. **Check staging.** `git add -A --dry-run` must list nothing inside an `active_workspace/`
   subdirectory, and no clone may be added as an embedded repository.
7. **Check quality.** Links resolve, no template placeholders remain in finished documents,
   `git diff --check` is clean. If structure or conventions changed, `architecture.md` is
   updated. If a user shortcut changed, `developer_note.md` is updated.
8. **Commit, sync, conflict check, and auto-merge to staging.** A mid-task checkpoint runs
   only Steps 1–2 and Step 10 (the work is saved on the pushed branch; `/resume` pulls it).
   Steps 3–9 run only when a task completed this session or the user asked to integrate:
   - If on a protected branch, first move the work to the developer's library branch: in a project copy,
     `docs/<developer>-<project>-workspace` (`git switch --no-track -c docs/<developer>-<project>-workspace` keeps the
     changes; where `<developer>` is `gh api user --jq .login`); in a full copy, `git switch --no-track -c docs/<short-description>`.
   - Confirm the author with `git config user.name` and `git config user.email`, and the
     GitHub login with `gh api user --jq .login`. Stop and ask if either isn't the user. If
     the login isn't in the project README's **Team** table yet, add it (`AGENTS.md` step 10).
   - Every document created this session has `created_by` set to that login and
     `updated_by: []`; every existing document changed this session has that login in its
     `updated_by` list (added once, at the end, never removing anyone) and `updated` set to
     today.
   - **Step 1: Commit changes:** `git add -A`, then commit with a message summarizing the session.
     In a checkout shared with another agent, instead run one fail-closed command:
     `node tools/task-lock.mjs run --library --agent <agent> --op checkpoint --allow <path>... -- <script>`, where the script
     stages only your own paths (`git add -- <paths>`), runs `node tools/task-lock.mjs verify-staged --agent <agent> --allow <path>...`,
     commits and pushes (Step 2). `run` releases the lock itself; never delete a lock file or chain `claim && ...` across lines.
   - **Step 2: Push developer branch:** `git push -u origin <branch>`. Since each developer has their own branch, push collisions with teammates are eliminated. Never force-push.
   - **Step 3: Create or update pull request targeting `staging`:**
     Check `gh pr list --head <branch> --state open --json number,url`. If none is open:
     `gh pr create --base staging --head <branch> --title "<summary>" --body "<what changed and why>"`.
   - **Step 4: Fetch latest staging:** `git fetch origin staging`.
   - **Step 5: Merge staging into developer branch:** `git merge origin/staging` to detect any recent integration changes.
   - **Step 6: Conflict resolution policy:**
     - *Safe automatic resolution:*
       - Different files modified: merge automatically.
       - Different sections modified in same file: merge automatically.
       - Same file, different non-overlapping lines: merge automatically.
       - Frontmatter author lists (`updated_by: [...]`): combine unique names in order without removing any names.
     - *Stop and ask human (Safety Guardrails):*
       - Conflicting architectural decisions or product specifications: stop immediately and ask.
       - Ambiguous code or documentation changes on same lines: stop immediately and ask.
       - Deleted file vs modified file: stop immediately and ask.
       - Tests or validations fail after resolution: stop immediately and report.
     If safe, resolve, commit the resolution, and push to the developer branch.
   - **Step 7: Verify validation and CI:**
     Run `git diff --check`, link verification, and `gh pr checks <number> --repo <owner>/<repo>`. Check whether `.github/workflows/` exists:
     - If no workflows are configured: record `CI: N/A (no CI configured)`.
     - If workflows exist but `gh pr checks` reports no checks: record `CI: BLOCKED (expected checks missing)`. Do not merge until workflows trigger.
     - If checks run: confirm all pass (`pass`). If any check fails, record `CI: FAILED`, triage (`gh run view --log-failed`), commit/push fixes, and re-verify. Never merge failing PRs.
   - **Step 8: Auto-merge pull request targeting `staging` (Project copies only):**
     - In a project copy (`<name>-library`), once safe conflicts are resolved and CI verification passes (or is `N/A`),
       automatically merge the PR into `staging`: `gh pr merge <number> --merge`. Confirm it merges cleanly (`Merged`).
     - In a core library copy (`development_library` or `development_library_template`), do NOT auto-merge: report the pull
       request link for the maintainer to inspect and merge manually on GitHub.
     (Note: delivery pull requests from `staging` to `main` are never auto-merged; they remain strictly manual on GitHub).
   - **Step 9: Fast-forward local staging:**
     In project copies that auto-merged: `git fetch origin staging && git merge origin/staging --ff-only`.
     In core library copies: local staging is fast-forwarded after the maintainer merges the PR on GitHub.
   - **Step 10: Update task records, lock lifecycle & report:**
     Record the library pull request link, merge status, and resume point in each task.
     - **Mid-task checkpoint:** Keep the task's active lock in `active_workspace/.locks/` so ownership is never prematurely released while work continues.
     - **Completed / verified handoff:** Release only your own lock (`node tools/task-lock.mjs release --task <repo>#<issue> --agent <agent>`) once the task is verified done (or PR opened/merged per workflow). Never release another agent's lock.
9. **Report:** what was saved (including the report summary), board status changes, each
   code pull request opened for a completed task, the library pull request link (or that none
   was opened because no task completed), merge status into `staging`, CI check status on the PR to `staging` (passed, failed, or none configured),
   each check run as passed, failed, skipped (with the reason), or blocked, and where each task resumes.

## Important Safeguards & Enforcement
- **Action vs. behavior:** commits, pushes, and PR creation never merge; only this skill's
  step 8 merges into `staging` (table in [architecture.md](../../../architecture.md) section 15.2).
- **Sole Integration Trigger:** `/checkpoint` is the sole authorized automation that merges into `staging`. Disable external bots or workflows that auto-merge PRs independently.
- **Never force-push:** (`git push --force` or `--force-with-lease`).
- **Never discard another developer's commits.**
- **Always fetch the latest staging** before opening or updating a PR.
- **Merge the latest staging into the developer branch** before merging to staging.
- **Run validation after conflict resolution.**
- **Verify PR mergeability and CI again** before merging.
- **Human approval required:** If a conflict changes product behavior or architecture, require human approval.
