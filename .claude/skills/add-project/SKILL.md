---
name: add-project
description: Onboards a new project or sets up an existing project in this library copy - infers the project name from the folder (<name>-library) if omitted, configures sparse-checkout, switches to docs/<developer>-<name>-workspace, and either clones registered repositories (for an existing project) or registers and writes documentation for a new project. Use when the user runs /add-project [name], or asks to add or set up a project.
---

# Add a project

Usage: `/add-project [name]`, where `[name]` is the project folder name in lowercase kebab-case (for example `storefront` or `foxpassport`).
If `[name]` is omitted, it is inferred automatically from the current folder name `<name>-library` (for example, inside `foxpassport-library`, it automatically infers `foxpassport`).
Run it in a library copy whose folder is named `<name>-library`.
Nothing is committed or pushed here; that happens at a checkpoint, and the user merges the pull request on GitHub.

## Steps

1. **Preflight.**
   - `git status`: if there are uncommitted changes that aren't for this project, stop and ask.
     Never discard or move existing work.
   - **Determine project name `<name>` and operating mode:**
     - **Mode A: Project Copy (`<name>-library`):** If the library root folder ends in `-library` (or `[name]` was passed in a project copy), `<name>` is inferred or confirmed from the folder name. Obtain developer login `<dev>` via `gh api user --jq .login`. The copy operates under strict sparse checkout (`workspace_knowledge/<group>/<name>/`) and maintains library work on a dedicated developer workspace branch `docs/<dev>-<name>-workspace`.
     - **Mode B: Full Copy (`development_library` or `<owner>_development_library`):** Requires `[name]` to be passed explicitly (e.g. `/add-project storefront`). If omitted, ask the user for the project name. In a full copy, sparse checkout is NOT applied (so all projects remain accessible), and work is done on a descriptive branch (`docs/add-<name>-project`).
   - Switch to the target branch:
     - In Mode A: if `docs/<dev>-<name>-workspace` exists locally or on `origin`, switch to it and pull; otherwise `git switch --no-track -c docs/<dev>-<name>-workspace origin/staging`.
     - In Mode B: create `git switch --no-track -c docs/add-<name>-project origin/staging`.
2. **Check whether it already exists.** List every project as `<group>/<project>`, including
   ones hidden by sparse checkout, in the current trees of `HEAD` and `origin/staging`: for
   each group from `git ls-tree -d --name-only <ref>:workspace_knowledge`, list
   `git ls-tree -d --name-only <ref>:workspace_knowledge/<group>`. Only these two levels are
   projects; deeper folders are document folders and the `repositories/` folder inside a
   project.
   - **Not found:** a new project; proceed to step 3.
   - **Found as an empty placeholder** (its README's Repositories section lists no
     repositories, only `Pending`): use its existing group and folder, skip step 3, apply sparse-checkout (step 4), and fill
     in its README in step 6 instead of creating one. Tell the user it was a placeholder.
   - **Found with registered repositories (fresh clone of an existing project):**
     This copy is setting up a project that is already registered in the library.
     1. Automatically use its existing `<group>` from the path found (e.g. `forhu` for `workspace_knowledge/forhu/<name>`). Do not ask for group.
     2. Limit this copy to this project's documents via sparse-checkout (step 4) using that `<group>` and `<name>`, hiding all other projects.
     3. Inspect the project's repository registry in `workspace_knowledge/<group>/<name>/README.md` (the **Repositories** table).
     4. For each registered repository: check if `active_workspace/<repo-name>/` exists. If missing, ask authorization to clone it (`git clone <url> active_workspace/<repo-name>`). If already present, inspect it to verify its remote URL matches.
     5. **PR Management Q&A (if not yet configured):** Check if `workspace_knowledge/<group>/<name>/README.md` already records a **PR mode** (`auto` or `manual`). If not recorded yet, ask the developer how they want to manage pull requests for features/issues in this project (or run the [configure-pr](../configure-pr/SKILL.md) Q&A: **`auto`** to automatically open a PR to `staging` when a feature/issue is verified `done` at `/checkpoint`, or **`manual`** to wait until `/commit-pr-workspace` is explicitly run; overridable per feature/issue).
     6. Run validation (step 7).
     7. Report that the local copy of `<name>` is fully configured and ready to work on. Output a prominent CLI readiness banner informing the developer that everything is integrated and development can begin:
        ```
        ================================================================================
        [OK] INITIAL SETUP COMPLETE - ALL SYSTEMS INTEGRATED
        ================================================================================
        Project: <name> (group: <group>)

        Integration Status:
          [v] Library: Isolated via sparse-checkout on branch 'docs/<dev>-<name>-workspace'
          [v] Repositories: Cloned and verified in active_workspace/:
              * <repo-1> (<url>)
              * <repo-2> (<url>)
          [v] Connection: Linked to GitHub Project board and issue tracker
          [v] PR Mode: <auto | manual> (per feature/issue, configurable via /configure-pr)

        >>> IT IS NOW OK TO DEVELOP! <<<
        The library, repositories, and project connections are fully integrated.
        Next Step: Run `/start-task` to link a GitHub issue and begin coding.
        ================================================================================
        ```
        Stop here (no new files or commits needed unless PR mode was newly recorded).
3. **Ask for the group.** (New projects only) List the existing groups
   (`git ls-tree -d --name-only HEAD:workspace_knowledge`) and ask whether the project joins
   one of them or a new one. For a new group, ask its name (lowercase kebab-case). Never guess
   the group from the GitHub owner, folder location, or name.
4. **Limit this copy to the project's documents (Mode A project copy only).** (Full copies in Mode B skip step 4). Apply sparse checkout (other projects and groups
   disappear from the folder but stay in Git):

   ```bash
   git sparse-checkout set --no-cone --stdin <<'EOF'
   /*
   !/workspace_knowledge/*/
   /workspace_knowledge/<group>/
   !/workspace_knowledge/<group>/*/
   /workspace_knowledge/<group>/<name>/
   EOF
   ```

   Pass the patterns on standard input as shown: Git Bash on Windows rewrites paths that start
   with `/` when they are given as arguments.
5. **Ask for the repository URLs.** For each repository:
   - If its URL is already registered in any project, stop for that one and report it:
     `git fetch origin`, then
     `git grep -n <url> HEAD origin/staging origin/main -- workspace_knowledge`. This searches
     the current file trees of those three commits, not every historical commit: searching
     trees rather than the folder covers projects hidden by sparse checkout, `origin/staging`
     catches registrations merged from other copies since the last pull, and `origin/main`
     catches anything delivered there. A URL removed from a project in the past isn't found,
     which is intended.
   - Inspect it, on GitHub (`gh repo view <owner>/<repo>`) or from its clone: instructions
     (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`), package metadata
     (`package.json`, `pubspec.yaml`, and similar), remote URL, top-level structure, and the
     branch its rules say work starts from.
   - Determine its role (API, web, mobile, ...) from that evidence; ask if unclear.
   - Ask authorization to clone. If `active_workspace/<repo-name>/` exists, inspect it instead
     and never overwrite it. Clone with `git clone <url> active_workspace/<repo-name>`.
6. **Write the documentation.** Every new document's `created_by` is the developer's
   GitHub login (`gh api user --jq .login`), with `updated_by: []`, and the developer is the
   first row of the README's **Team** table (ask their name and role); a placeholder README
   that already exists keeps its `created_by` and gets the developer added to `updated_by`.
   - `workspace_knowledge/<group>/<name>/README.md` from `templates/project-template.md` (for
     a placeholder, fill in its existing README and keep its group):
     verified facts only (purpose, stack from package metadata, shared conventions such as
     the branch workflow), everything else `Pending`. Its **Repositories** table is the
     project's repository registry: one row per repository with its name, URL, role, and
     dependencies.
   - Its **Issue tracking** section: find the project's GitHub Project board as in the
     [create-issue skill](../create-issue/SKILL.md) step 1 (the boards its repositories are
     linked to, then confirm with the developer, or ask). Record the board and its status
     mapping; `None` if the developer says it has none (offer to create one in the standard
     layout only if they want one); `Pending` if the developer doesn't know yet.
   - **PR Management Q&A** (see [configure-pr](../configure-pr/SKILL.md)): ask how pull requests should be created for features/issues in this project:
     - **`auto` (Recommended):** Automatically commit, push, and open the PR to `staging` (`Closes #<issue>`) when a feature/issue task is verified `done` at `/checkpoint`.
     - **`manual`:** Do not auto-open the PR when a task is `done`; wait until `/commit-pr-workspace` (or "open a PR") is explicitly requested.
     - **Visibility:** `ready` (default) or `draft` (`--draft`).
     Record `- **PR mode:** <auto | manual> (visibility: <ready | draft>)` under `## Constraints and conventions` in the project `README.md` (and under `## Branch and pull request rules` in each repository's `README.md` if overridden per repository).
   - For each registered repository, `workspace_knowledge/<group>/<name>/repositories/<repo-name>/README.md`
     from `templates/repository-template.md`, filled from what step 5 inspected (role, the
     commands and branch rules its own instructions define, PR mode, where its docs live), everything
     else `Pending`.
   - A row in `workspace_knowledge/<group>/README.md`. For a new group, create that README
     and add the group to `workspace_knowledge/README.md`.
7. **Validate.**
   - `git sparse-checkout list` shows the patterns above; only this project's folder is
     visible under `workspace_knowledge/<group>/`.
   - Each registered URL matches `git -C active_workspace/<repo> remote get-url origin`.
   - `git check-ignore active_workspace/<repo>/` matches for every clone, and
     `git add -A --dry-run` lists no file inside a clone.
   - Links resolve, no template placeholders remain, `git diff --check` is clean.
8. **Report** the group, each repository's role and starting branch, the project's board,
   the configured PR mode (`auto` or `manual`), what was cloned, the files changed on `docs/<dev>-<name>-workspace`, and validation results.
   Output a prominent CLI readiness banner informing the developer:
   ```
   ================================================================================
   [OK] INITIAL SETUP COMPLETE - ALL SYSTEMS INTEGRATED
   ================================================================================
   Project '<name>' is registered and initialized in the CLI.

   Integration Status:
     [v] Library: Isolated via sparse-checkout on branch 'docs/<dev>-<name>-workspace'
     [v] Repositories: Cloned and verified in active_workspace/:
         * <repo-1> (<url>)
         * <repo-2> (<url>)
     [v] Connection: Linked to GitHub Project board and issue tracker
     [v] PR Mode: <auto | manual> (per feature/issue, configurable via /configure-pr)

   >>> IT IS NOW OK TO DEVELOP! <<<
   The library, repositories, and project connections are fully integrated.
   Next Step: Run `/checkpoint` to open the PR for your new project docs, or
              run `/start-task` to begin development immediately.
   ================================================================================
   ```
   The next step is a checkpoint to open the pull request, which the user merges on GitHub.
