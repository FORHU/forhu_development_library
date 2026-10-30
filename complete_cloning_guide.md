# Complete cloning guide

Every way to get a library and its projects onto a PC, from a fresh machine to a project you
already have elsewhere. Examples use the fictional owner `acme`, project `storefront`, and user
`<my-user>`; swap in the real names. The same commands work in PowerShell and Git Bash.

## 1. Which repository is which

| Repository or folder | What it is | Clone it as |
|---|---|---|
| `development_library_template` | Shared rules, skills, templates, and the hook. No project data | Only to change shared rules (section 8) |
| `<my-user>/development_library` | My own private library, for my personal projects | `development_library` (full copy) and `<project>-library` (project copies) |
| `<owner>/<owner>_development_library` | A team library on an organization's account, for that team's projects | `<owner>_development_library` (full copy) and `<project>-library` (project copies) |
| `<project>-library` | A local clone of one library, limited to one project | A folder, not a repository of its own |
| Code repositories | A project's API, web, mobile, and other code | `<project>-library/active_workspace/<repo-name>/` |

A **full copy** has no fixed project and manages library-wide work. A **project copy** serves
one project: its folder name minus `-library` identifies the project, Git sparse-checkout limits it
to that project's documents, and all library work stays on `docs/<developer>-<project>-workspace`.
For full architectural rationale and design rules, see [architecture.md](architecture.md) Â§2 and Â§6.

## 2. Before cloning (once per PC)

1. **Git**, with my identity set (every commit uses it):

   ```bash
   git config --global user.name "<My Name>"
   git config --global user.email "<my GitHub email>"
   ```

2. **GitHub CLI**, signed in to the account that can see the libraries:

   ```bash
   gh auth login
   gh repo view <owner>/<library>    # confirms access
   ```

3. **Python** on the `PATH` as `python`: the library's Git safety hook runs with it.
4. **Claude Code**, either the terminal app (`claude`) or the VS Code extension. Each signs in
   separately, once. In the terminal, a "Browser didn't open?" link means: open the link, sign
   in, and paste the code back if asked. Choose the Claude account login to use a Claude
   subscription; the Console login bills API credits instead.

## 3. Folder layout

Copies sit side by side, never inside one another. Only each copy's own folder name matters:

```
GitHub/acme/
├── acme_development_library/     ← full copy of the team library
├── storefront-library/           ← project copy for storefront
│   └── active_workspace/
│       ├── storefront-api/       ← code clones, own Git history each
│       └── storefront-web/
└── checkout-library/             ← another project copy of the same library
```

| Wrong | Why |
|---|---|
| `acme_development_library/storefront-library/` | A repository nested inside the library |
| `storefront/` or `store-front-library/` | The name doesn't match the project, so agents stop and ask |
| A copied (not cloned) folder | Brings the old copy's branch, uncommitted work, and settings along |

## 4. Set up a library on a new PC (full copy)

Clone the library under its full-copy name:

```bash
cd <folder where I keep copies>             # e.g. C:/Users/<me>/Documents/GitHub/acme
git clone https://github.com/<my-user>/development_library development_library
# or, for a team library:
git clone https://github.com/<owner>/<owner>_development_library <owner>_development_library
```

Add the template as a second remote, so rule updates can be pulled (section 8):

```bash
git -C development_library remote add template https://github.com/<template-owner>/development_library_template
```

Creating a brand-new library from the template is a one-time job per developer or team; its
steps are in [developer_note.md](developer_note.md) ("New developer setup").

## 5. Start a new project (new project copy)

1. Go to the folder that holds the copies, and clone the library under the project's name:

   ```bash
   cd <folder where I keep copies>
   git clone <library URL> storefront-library
   ```

   `<library URL>` is the library that will own the project (section 1). From an existing copy,
   `git -C <copy> remote get-url origin` prints it.

2. Start Claude Code in the new copy: `cd storefront-library` then `claude`, or open the folder
   in VS Code and use the Claude Code panel. Trust the project's hook when asked.

3. Run:

   ```
   /add-project
   ```

   (The project name is automatically inferred from the folder name `<project>-library`; you can also pass it explicitly, e.g. `/add-project storefront`).

   Answer its questions: the **group** (an existing one or a new one; it never guesses), each
   **repository URL**, and **yes** for each repository to clone into `active_workspace/`.
   It creates `docs/<my-user>-storefront-workspace`, limits the copy to this project's documents,
   registers the repositories, and prints an **ALL SYSTEMS INTEGRATED - OK TO DEVELOP** banner in the CLI. Nothing is committed yet.

4. Say **checkpoint** to commit, push, and open the pull request, then merge it myself on GitHub.

## 6. Clone an existing project (another PC, or a lost copy)

When a project is already registered in the library, setting up the fresh clone uses the exact same `/add-project` command:

1. Clone the library under the project's name:

   ```bash
   cd <folder where I keep copies>
   git clone <library URL> storefront-library
   ```

2. Start Claude Code in the copy: `cd storefront-library` then `claude` (or open it in VS Code).

3. Run:

   ```
   /add-project
   ```

   `/add-project` automatically infers the project name from `storefront-library`, sees it already exists in `workspace_knowledge/<group>/storefront/`, and configures the clone in one step:
   - Auto-detects the project's group from the repository tree (no prompting needed).
   - Configures sparse-checkout so other projects are hidden.
   - Switches to `docs/<my-user>-storefront-workspace`.
   - Reads the registered repositories in `workspace_knowledge/<group>/storefront/README.md` and offers to clone each into `active_workspace/`.

   When complete, the CLI explicitly prints an **ALL SYSTEMS INTEGRATED - OK TO DEVELOP** banner confirming:
   - Library sparse-checkout isolation is active
   - Repositories are cloned in `active_workspace/`
   - Project board and issue tracking connections are integrated
   - It is now OK to develop in the CLI (prompting you to run `/start-task`).

   No manual sparse-checkout pipes or manual branch switches required!

## 7. Clone a code repository into a project

Ask the agent in the project copy: **add repository `<URL>` to this project**. It inspects,
registers, and clones it with my OK. To clone a repository that's already registered by hand:

```bash
git clone <repository URL> active_workspace/<repo-name>
```

Code clones are ignored by the library's Git, keep their own history, and follow their own
branch rules (for example, task branches from `staging`).

## 8. Keep copies up to date

| What | How |
|---|---|
| Library changes merged from other copies | Run `/sync-library` (or say **continue**); it fetches and merges `origin/staging` into `docs/<developer>-<project>-workspace` |
| Rule updates from the template | In the full copy, once delivered to the template's `main`: `git fetch origin`, `git switch --no-track -c docs/template-update origin/staging`, `git fetch template`, `git merge template/main`, then **open a PR** to `staging` and merge it on GitHub. Project copies get it on their next **continue** |
| Delivering to `main` | When I decide: a pull request from `staging` to `main` (say **deliver to main**), merged by me on GitHub |
| Changing a shared rule | Clone the template, change it on a `docs/` branch, and open a pull request there, not only in one library |

## 9. When something changes or breaks

| Situation | Fix |
|---|---|
| A library repository was renamed or moved | In every copy of it: `git remote set-url origin <new URL>`. GitHub redirects the old URL, but update it anyway |
| "Folder name matches no project" | Rename the folder to exactly `<project>-library` |
| Another project's documents show up | The sparse checkout is missing; run `/add-project` to reapply it |
| `active_workspace/<repo-name>/` already exists | Inspect it before anything else; never overwrite or delete it |
| The hook fails with "python not found" | Install Python or put it on the `PATH`, then restart Claude Code |
| VS Code's Source Control doesn't list the code clones | Open the copy's root folder itself (its `.vscode/settings.json` scans `active_workspace/`), then run **Developer: Reload Window**. Still missing: **Git: Open Repository** and pick `active_workspace/<repo-name>` |
| Pushing directly to `staging` or `main` is blocked | Intended: work goes through `docs/<developer>-<project>-workspace` and `/checkpoint` auto-merges into `staging`; delivery to `main` is manual on GitHub |
