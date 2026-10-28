# Agent instructions

This is a Markdown documentation library that also holds local clones of code repositories in `active_workspace/`. Use this file for routine work.

Start agent sessions from the library root, not from inside a clone. Paths here are relative to the library root, and work in a clone is done from there (for example, `git -C active_workspace/<repo-name> ...`).

Each library is a private repository that belongs to one developer (on their own GitHub account) or to one team (on an organization's account, for that team's projects), created from the shared **template repository** (`development_library_template`), which holds only the shared rules, skills, templates, hook, and settings, and no project data. Shared files are changed in a clone of the template through a branch and pull request, then pulled into each library (`git pull template main`); don't change them only in a library, or the libraries drift apart. Never copy one library's project documents into another library or into the template, except when the user moves a project between libraries.

The library is cloned once per project into a folder named `<project>-library`. All copies share one remote and history. A project copy clones only its own project's repositories, and Git sparse checkout limits `workspace_knowledge/` to its own group index and project folder, so other projects' documents stay in Git but never appear in the copy. Never disable the sparse checkout, and never delete or edit another project's documentation from a copy.

**Project scope of this copy:** the library root's folder name, minus `-library`, identifies its project. If it matches a project folder in `workspace_knowledge/<group>/` (for example, a copy named `storefront-library` serves `workspace_knowledge/acme/storefront/`), work only on that project and its registered repositories. A **full copy** has no fixed project, so ask which project a task is for: it is named `development_library` (a developer's own library) or `<owner>_development_library` (a team library, for example `acme_development_library`). Confirm the scope at the start of a session: the clones in `active_workspace/` should all be registered to that project. If the folder name matches no project, or a clone belongs to another project, stop and ask before working.

## Working on a task

1. Check the **Repositories** table in `workspace_knowledge/<group>/<project>/README.md`. It is the project's repository registry: one row per repository with its name, URL, role, and dependencies. Each project keeps its own, so a copy sees only its own project's repositories.
   - **Registered:** Follow its documentation links; don't repeat discovery.
   - **Unknown:** Before registering it, inspect the repository, from its clone if present or otherwise on its Git host (for example, with `gh`): its existing instructions (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`), package metadata (such as `package.json` or `pubspec.yaml`), its Git remote (`git remote -v`), and its top-level structure. From these, verify its name, project, role, remote URL, and documentation path, and confirm it belongs to this copy's project. Then register it. Never invent these details or record absolute local paths.
   - **New project** (no folder in `workspace_knowledge/` yet): follow [.claude/skills/add-project/SKILL.md](.claude/skills/add-project/SKILL.md) (`/add-project <name>` in Claude Code). Always ask the developer which group it belongs to; never guess it from the repository's owner, folder location, or name.
2. If the repository isn't cloned, verify its URL and clone it to `active_workspace/<repo-name>/` only with user authorization. If the destination already exists, inspect it to determine whether it's the intended repository. Never overwrite or delete an existing directory without explicit authorization.
3. Read `workspace_knowledge/<group>/<project>/README.md`, then only the relevant task, requirement, decision, or implementation documents.
4. Load no unrelated projects, templates, or shared knowledge by default. Don't read `developer_note.md` for task context; it is the user's list of shortcut keywords. Update it only when a keyword or shortcut the user can say (or a slash command) is added or changed, so the list stays current.
5. Before working in a code repository, read its own instruction files (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, and the files they point to). They aren't loaded automatically: Claude Code reads `CLAUDE.md` but not `AGENTS.md`. Each repository's instructions govern its language, architecture, coding conventions, test, build, and validation commands, and its branch and pull request rules; this file governs only the shared workflow, documentation, and Git permissions. Never assume a toolchain or command (such as `pnpm`, `flutter`, or `pytest`); use what the repository defines. If it has no instructions, follow its existing code and configuration and don't introduce new conventions. **When the two conflict:** the repository's rules win on how its code is written, tested, branched, and reviewed (such as its pull request target); this file wins on permissions and safety (when to commit, push, or open pull requests, never merging, and never pushing to `main`), so the stricter rule applies. If a repository rule requires something this file forbids, such as adding documentation to the repository, ask the user. Inspect the actual code before making claims, and never claim tests, builds, or checks passed unless you ran them and observed success.

## Keeping documentation current

6. Search for existing documentation before creating files. Update canonical documents rather than duplicating information.
7. Store information in the appropriate location:
   - Project knowledge, requirements, decisions, features, implementation details, QA results, and limitations → `workspace_knowledge/<group>/<project>/`
   - Detailed requirements → `workspace_knowledge/<group>/<project>/requirements/<area>.md`, using `templates/requirement-template.md`
   - Substantial task records → `workspace_knowledge/<group>/<project>/tasks/<task>.md`, using `templates/task-template.md`
   - Genuinely reusable technical knowledge → `knowledge/`
   - Real project names and details go only in that project's `workspace_knowledge/<group>/<project>/` folder and the group indexes. Shared files (`AGENTS.md`, `architecture.md`, `README.md`, `developer_note.md`, skills, templates, `active_workspace/README.md`) use placeholders such as `<project>` or the fictional example `acme/storefront`, because every project copy shares them.
   - Never create Markdown or other documentation files in a code repository (no notes, task files, CLAUDE.md, or AGENTS.md) unless the user explicitly asks. All new documentation goes in this library. Existing documentation in a repository is edited only when the task requires it.
8. Create task records for substantial, multi-step, or ongoing work—not trivial changes. Keep status current: `planned`, `in progress`, `blocked`, or `done`. Mark a task `done` only when its acceptance criteria are met and the required checks were run.
9. Update permanent project documentation when meaningful facts change. Important knowledge must not exist only in task records, temporary notes, or chat history. Preserve verified, reusable discoveries from development work in the appropriate project documentation or shared knowledge file. Do not save every observation; save information that will prevent future rediscovery, errors, or repeated investigation. Mark unverified information as `Pending` and distinguish facts from assumptions and open questions.
10. Never store secrets, credentials, or sensitive production data in the library.

## Git and checkpoints

11. Git rules for the library and the code clones:
    - A **checkpoint** (or **turning point**) happens only when the user explicitly asks for one, usually when stopping for now to continue the current tasks later. Pausing alone does not authorize any Git operation.
    - Never commit, push, or open a pull request unless the user explicitly asks, at a checkpoint or otherwise. Authorization covers only the repositories and operations named. Clarify ambiguous scope before proceeding.
    - **Never merge a pull request**, in the library or any code repository, even if asked to merge as part of another request. Open the pull request, report its link, and leave merging to the user, who merges manually on GitHub.
    - **Never delete a branch**, local or remote, in the library or any code repository, even after its pull request is merged. Branches are kept for audit, rollback, and recovery. If the user wants one gone, they delete it themselves.
    - **Library changes go through a branch and a pull request, never directly to `main`.** Before changing library documents (adding a project, registering a repository, or updating documentation), pull `main` and create a descriptive branch, such as `docs/add-<project>`, or switch to this work's existing branch. Creating a local branch needs no authorization; committing does. Never bypass branch protection, reviews, or checks.
    - Keep the library and cloned code repositories as separate Git repositories with independent histories. Each code repository follows its own branch, commit, and pull request rules (for example, a repository whose rules say pull requests target `staging`); the library's `main` and a code repository's branches are unrelated.
    - If the branch, working tree, Git identity, or remote state is unclear, stop and resolve it before proceeding.
    - **Shortcut keywords** (listed for the user in `developer_note.md`). Each commits only; pushing or opening a pull request needs the user to say so too (for example, "commit project and open a PR"):
      - **commit library:** commit the library's changes on its library branch. If on `main`, first move them to a `docs/<short-description>` branch.
      - **commit project:** commit the changes in this copy's project repositories in `active_workspace/`, one commit per repository, each on a task branch that follows that repository's rules (for example, a `feat/` or `fix/` branch from `staging` when that is the repository's rule; never on protected branches such as `main` or `staging`). If a repository has changes on a protected branch, move them to a task branch first and ask for its name if unclear. "commit project <repo>" limits it to that repository. Commit messages follow each repository's own conventions.

12. **At a checkpoint**, follow [.claude/skills/checkpoint/SKILL.md](.claude/skills/checkpoint/SKILL.md) (`/checkpoint` in Claude Code). In short: save every task's resume point, review the library diff for secrets, commit on the library branch, merge the latest `main` into it, push it, and open or update its pull request to `main`. A checkpoint authorizes exactly that for the library; code repositories only if the user names them. Agents never merge; the user merges the pull request on GitHub.

13. **When the user asks to continue or resume**, follow [.claude/skills/resume/SKILL.md](.claude/skills/resume/SKILL.md) (`/resume` in Claude Code). In short: report uncommitted work, sync `main`, switch to this project's unmerged checkpoint branch if one exists, read only the open tasks' resume points, check each clone's branch, and continue from the next step.

14. Commits and pull requests show only the user as author, in this library and in every code repository. Never add an AI agent as co-author or collaborator: no `Co-Authored-By` trailers naming an AI, no "Generated with" lines, and no AI attribution in commit messages or pull request descriptions.

## When you need more

Read [architecture.md](architecture.md) when changing library structure or conventions, or when these instructions don't clarify where something belongs.
