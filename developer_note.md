# Developer note

Keywords I use with agents. Agents add to this list whenever a new shortcut is created.

| Keyword | Use |
|---|---|
| **checkpoint** / **turning point** | Stop for now: save where each task is (next step, branches), write report summary, commit workspace branch, push it, open/update PR to `staging`, resolve safe conflicts, verify CI, and auto-merge into `staging` (in project copies). In core library copies, I review and merge the PR myself on GitHub. Delivering `staging` to `main` is manual on GitHub. |
| **continue** / **resume** | Pick up from the last checkpoint's next step, on the project's `docs/<developer>-<project>-workspace` branch. Only my own open tasks; teammates' are listed by owner. |
| **commit library** | Commit only the library's changes, on the project's `docs/<developer>-<project>-workspace` branch (never `staging` or `main`). No push. |
| **commit project** | Commit only this project's code repositories: one commit per changed repository, each on its own task branch following that repository's rules (for example, a branch from `staging`). No push. **commit project api** (or another repository) limits it to one. |
| **... and open a PR** | Add to either commit shortcut to also push the branch, open its pull request targeting `staging`, and verify that all CI checks pass (`gh pr checks`). |
| **deliver to main** | Only when I decide: open a pull request from `staging` to `main` (library or a named code repository). I merge it myself on GitHub. |
| **create issue** | Draft a GitHub issue (feature, bug, chore) in one of this project's repositories, show it to me, and after I confirm create it and add it to the project's board with a status. If the board isn't recorded yet, the agent checks which board the repositories use, or asks me. |
| **commit this** / **open a PR** | Allowed anytime when I say it explicitly, for the repositories I name. |

/checkpoint auto-merges staging PRs in project copies after CI verification. Core library PRs (development_library, template) and delivery PRs to main are reviewed and merged manually on GitHub.
Agents never delete branches, even after a merge; I delete one myself if I ever want to.
Everything goes to `staging` first, in the library, the template, and the code repositories;
I deliver `staging` to `main` by hand when I decide. Agents never commit to or push either one.
One project, one branch: each project copy keeps all its library work on `docs/<developer>-<project>-workspace`
and stays on it; after I merge its pull request, the next checkpoint opens a new one from the same
branch.

## Slash commands (Claude Code)

| Command | Use |
|---|---|
| `/checkpoint` | Same as **checkpoint**. |
| `/resume` | Same as **continue**. |
| `/start-task <type>/<name>` | Start a code task (also **start task**): confirms repositories, requires/links issue on board, checks each repo, creates task branch from `staging`, scaffolds feature deliverables package (`architecture.md` + `deliverables.md` + `diagrams.md`) in `deliverables/<developer>/YYYY-MM-DD-<name>/`, and creates the task record. Nothing is committed. |
| `/create-issue <title>` | Same as **create issue**. `/start-task` also offers to link or create the task's issue, and a checkpoint moves linked issues on the board to match their task's state. Once an issue's pull request is merged into `staging`, the agent closes the issue (delivered to `staging` = closed). |
| `/add-project [name]` | Onboard a project or set up a fresh clone: infers name from `<project>-library` if omitted. For a new project, asks for group, repository URLs, and PR mode (`auto` vs. `manual`), registers and clones them, writes README. For an existing project (fresh clone), automatically applies sparse-checkout, switches to its branch, and clones its repositories into `active_workspace/`. |
| `/configure-pr [auto\|manual] [scope]` | Configure pull request creation mode (`auto` vs. `manual`, and `ready` vs. `draft`) via an interactive Q&A form — for the whole project, a specific repository, or a specific feature/issue task record. |
| `/code-reviewer [repo]` | Audit task branch diffs for logic bugs, error handling, edge cases, and minimal changes before checkpoints. |
| `/commit-pr-workspace [repo]` | Commit code in `active_workspace/`, push task branch to origin, and open a PR targeting `staging` WITHOUT merging (leaves PR open for review). |
| `/commit-merge-library` | Put library docs on `staging` now, before the task is done: runs **checkpoint** with its full integration (PR, conflict check, CI, auto-merge in project copies; core library PRs stay manual). |
| `/sync-workspace` (or `/sync-library`) | Fetch and merge latest `origin/staging` into the current library workspace branch, and pull/fast-forward code repositories in `active_workspace/`. |
| `/deliverables [name]` | Scaffold a dedicated feature deliverable folder (`deliverables/<developer>/YYYY-MM-DD-<name>/`) with feature `architecture.md`, step-by-step `deliverables.md`, and visual `diagrams.md`, keeping project `architecture.md` high-level. |

## Using the terminal

Always start Claude Code at the root of a library copy, never inside a code repository.

Every cloning case, step by step (new PC, new project, an existing project on another PC, code
repositories, renamed repositories): [complete_cloning_guide.md](complete_cloning_guide.md).

**Copy names:** each project copy's folder is `<project>-library`, where `<project>` matches
the project's folder in `workspace_knowledge/<group>/`. Example:

```
storefront-library/               ← the copy (folder name = project + "-library")
├── active_workspace/             ← Storefront's code repositories only
├── templates/
├── workspace_knowledge/
│   └── acme/
│       └── storefront/           ← only this project's docs appear
├── AGENTS.md
└── README.md
```

Other projects' docs stay in Git but are hidden in each copy (sparse checkout, set up by
`/add-project`). The `development_library` copy is the full one, for changing shared rules.

**Where copies live:** a copy is a clone of `development_library`, so it sits next to it, not
inside it. Anywhere else works; only the copy's own folder name matters, and the folder around
it can be anything, or nothing:

| Library copy location (examples) | Works? |
|---|---|
| `GitHub/acme/development_library` | Yes: the full copy of my own library (no fixed project) |
| `GitHub/acme/acme_development_library` | Yes: the full copy of a team library (no fixed project) |
| `GitHub/acme/storefront-library` | Yes: next to `development_library` |
| `GitHub/storefront-library` (no group folder at all) | Yes |
| `GitHub/acme/development_library/storefront-library` (inside it) | No: it would be a Git repository nested inside the library, which Git would show as untracked |
| `GitHub/acme/storefront` (missing `-library`) | No: the agent stops and asks which project |
| `GitHub/acme/store-front-library` (name doesn't match) | No: the agent stops and asks |

So if the folder around the copies is removed or renamed, nothing breaks: move or re-clone the copies
wherever I like and keep each copy's folder name.

In the commands below, `<folder>` is wherever I keep copies and `<project>` is the project's
folder name.

**Work on an existing project (already set up):**

```bash
cd <folder>/<project>-library    # e.g. cd GitHub/acme/storefront-library
claude
```

Then say **continue** (or `/resume`) to pick up where I left off, or describe the task.

**Set up a project copy (new project OR fresh clone of an existing project):**

```bash
git clone <my library's URL> <folder>/<project>-library
cd <folder>/<project>-library    # e.g. GitHub/acme/storefront-library
claude
```

Then run `/add-project`. It infers the project name from the folder `<project>-library` automatically (or pass `/add-project <project>` explicitly):
- If it's a **new project**: asks for group and repository URLs, registers them, and writes documentation.
- If it's an **existing project** (fresh clone): detects the group, configures sparse-checkout, switches to `docs/<developer>-<project>-workspace`, and offers to clone its code repositories.

Step by step, for example a project called Storefront (the same commands work in PowerShell and Git Bash).

Always **clone from GitHub, never copy the `development_library` folder**: a copied folder brings
that copy's current branch, uncommitted work, and settings along, while a fresh clone starts
clean on `main`.

1. Open a terminal and go to the folder where I keep copies:

   ```bash
   cd <folder where I keep copies>    # e.g. C:/Users/<me>/Documents/GitHub/acme
   ```

   If I'm already inside `development_library`, go up one level instead, so the new copy sits
   next to it and not inside it:

   ```bash
   cd ..
   ```

2. Clone the library under the project's name:

   ```bash
   git clone <my library's URL> storefront-library
   ```

3. Go into the new copy and start Claude Code, in a new terminal or VS Code window (any session
   already open in `development_library` stays as it is):

   ```bash
   cd storefront-library
   claude
   ```

   The new copy starts from GitHub's default branch; `/add-project` creates the project's
   branch from the latest `staging`, so it has everything merged so far, but not changes still
   waiting in an unmerged pull request.

4. In Claude Code, start the onboarding or clone setup:

   ```
   /add-project
   ```

   (The project name `storefront` is automatically inferred from `storefront-library`; you can also type `/add-project storefront`.)

5. For a new project, answer its questions:
   - **Group:** pick an existing one from its list or name a new one.
   - **Repositories:** paste each repository URL.
   - **Cloning:** say yes to clone each repository into `active_workspace/`.

   Meanwhile it creates the `docs/storefront-workspace` branch (this copy's only library branch), hides other projects' docs in this copy,
   inspects each repository, records the project's GitHub Project board, writes the project's README (its Repositories table is the
   registry), and validates everything.

   When setup finishes (for either a fresh clone or a new project), the assistant prints the confirmation banner:
   `[OK] INITIAL SETUP COMPLETE - ALL SYSTEMS INTEGRATED: OK TO DEVELOP`
   confirming that the library, code repositories in `active_workspace/`, and project issue connections are fully integrated and ready. Next, run `/start-task` to begin development. Nothing is committed yet.

6. Open the pull request (new project):

   ```
   checkpoint
   ```

7. Checkpoint automatically verifies CI and merges the pull request into `staging`. Delivery to `main` is merged manually on GitHub.

8. Next time, from the same folder:

   ```bash
   cd <folder where I keep copies>/storefront-library
   claude
   ```

   Then say **continue**.

A project that already has an empty placeholder page in `workspace_knowledge/` uses the same
command: `/add-project` fills that page in instead of creating a new one.

Setting up a fresh clone of a project that is already registered also uses `/add-project`: it recognizes the existing project, configures sparse-checkout, switches to `docs/<developer>-<project>-workspace`, and clones its repositories into `active_workspace/`.

**Add another repository to an existing project:**

```bash
cd <folder>/<project>-library
claude
```

Then say **add repository `<URL>` to this project**. The agent inspects it, registers it, and
clones it with my OK, on the project's `docs/<developer>-<project>-workspace` branch. Say **checkpoint** to open its pull request.

**Stop for the day:** say **checkpoint**, then close Claude Code. Next time, start it in the same
folder and say **continue**.

## New developer setup

Each developer has their own private library on their own GitHub account, created once from the
shared template. A team can also have a library on its organization's account for the team's
projects; its full copy is named `<owner>_development_library`, and its project copies are
`<project>-library` as usual. Run these myself in a terminal (the safety hook stops Claude Code from pushing
to `main` and `staging`, and a new repository's first pushes have to go there):

1. Get read access to the template repository from its owner.
2. Create an empty private repository on my GitHub account, for example
   `<my-user>/development_library` (no README, no license).
3. Clone the template under the library's name and connect it:

   ```bash
   git clone <template URL> development_library
   cd development_library
   git remote rename origin template
   git remote add origin https://github.com/<my-user>/development_library.git
   git push -u origin main
   git push origin main:staging     # creates staging, where every pull request goes
   ```

4. Check my Git identity, which every commit uses:

   ```bash
   git config user.name
   git config user.email
   ```

5. Start Claude Code in `development_library` and trust the project's hook when asked. Then
   create project copies as in "Add a new project" above.

Joining a project someone else already works on: clone its library as `<project>-library` and
say **continue**. The agent detects me from my `gh` login, checks my `gh` and Git setup, asks my
name and role, and adds me to the project README's **Team** table. Nobody has to add me first.

## Getting rule updates from the template

When the template's rules, skills, or templates change (once delivered to the template's
`main`), in `development_library`:

```bash
git fetch origin
git switch --no-track -c docs/template-update origin/staging
git fetch template
git merge template/main
```

The first time, if my library existed before the template, add `--allow-unrelated-histories` to
the merge. Then say **checkpoint** in Claude Code to push the branch, open the PR to `staging`,
verify CI, and auto-merge. Each project copy gets the update on its next **continue**.

To change a shared rule (mine or a teammate's, found in any clone), make the change in
`development_library` on a `docs/` branch and open a pull request to its `staging`; teammates
without access send it to me. Then port it to the template with a pull request to the
template's `staging`, deliver the template to `main`, and every other library merges
`template/main`. Never commit shared-rule edits only in a project copy or a team library.
