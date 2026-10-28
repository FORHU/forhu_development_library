---
name: add-project
description: Onboards a project into this development library - asks the developer whether it joins an existing group or a new one, creates its docs branch and workspace_knowledge/<group>/<project>/ folder, limits this copy to that project's documents, inspects, registers, and clones its repositories with authorization, records its GitHub Project board, and validates the setup without committing. Use when the user runs /add-project <name>, or asks to add a new project or register its repositories.
---

# Add a project

Usage: `/add-project <name>`, where `<name>` is the project folder name in lowercase
kebab-case (for example `storefront`). Run it in a library copy whose folder is named
`<name>-library` (for example `storefront-library`).
Nothing is committed or pushed here; that happens at a checkpoint, and the user merges the
pull request on GitHub.

## Steps

1. **Preflight.**
   - `git status`: if there are uncommitted changes that aren't for this project, stop and ask.
     Never discard or move existing work.
   - The library root's folder name must be `<name>-library`. If it isn't, stop and tell the
     user to create the copy first, then start Claude Code in it:
     `git clone <this library's URL> <folder>/<name>-library`, where the URL is this copy's
     `git remote get-url origin` (each developer's own library, never someone else's).
   - `git fetch origin`, then get onto the project's branch. If `docs/<name>-workspace`
     exists locally or on `origin` (`git ls-remote --heads origin docs/<name>-workspace`),
     switch to it and pull it. Otherwise create it from the latest staging without tracking
     it: `git switch --no-track -c docs/<name>-workspace origin/staging`. This copy keeps all
     of its library work on this one branch from now on.
2. **Check whether it already exists.** List every project as `<group>/<project>`, including
   ones hidden by sparse checkout, in the current trees of `HEAD` and `origin/staging`: for
   each group from `git ls-tree -d --name-only <ref>:workspace_knowledge`, list
   `git ls-tree -d --name-only <ref>:workspace_knowledge/<group>`. Only these two levels are
   projects; deeper folders are document folders and the `repositories/` folder inside a
   project.
   - **Not found:** a new project; continue.
   - **Found as an empty placeholder** (its README's Repositories section lists no
     repositories, only `Pending`): use its existing group and folder, skip step 3, and fill
     in its README in step 6 instead of creating one. Tell the user it was a placeholder.
   - **Found with registered repositories:** stop. Report what's there and ask whether to add
     repositories to it instead. Never recreate or overwrite a project.
3. **Ask for the group.** List the existing groups
   (`git ls-tree -d --name-only HEAD:workspace_knowledge`) and ask whether the project joins
   one of them or a new one. For a new group, ask its name (lowercase kebab-case). Never guess
   the group from the GitHub owner, folder location, or name.
4. **Limit this copy to the project's documents** (sparse checkout; other projects and groups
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
   - For each registered repository, `workspace_knowledge/<group>/<name>/repositories/<repo-name>/README.md`
     from `templates/repository-template.md`, filled from what step 5 inspected (role, the
     commands and branch rules its own instructions define, where its docs live), everything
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
   what was cloned, the files changed on `docs/<name>-workspace`, and validation results. The
   next step is a checkpoint to open the pull request, which the user merges on GitHub.
