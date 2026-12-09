# development_library

A private, Markdown-based library for my development projects: project documentation,
reusable technical knowledge, AI coding instructions, decisions, and history. It is also the
local workspace where project code repositories are cloned. Their code is never committed here.

- **AI agents:** read [AGENTS.md](AGENTS.md).
- **How the library works:** [architecture.md](architecture.md).

## Map

| Directory | Contains |
|---|---|
| [active_workspace/](active_workspace/README.md) | Local clones of code repositories (never committed) |
| [workspace_knowledge/](workspace_knowledge/README.md) | Permanent project documentation: `workspace_knowledge/<group>/<project>/` |
| [knowledge/](knowledge/README.md) | Optional technical knowledge reusable across projects |
| [guidelines/](guidelines/README.md) | Cross-project standards (such as UI/UX research and design guidelines) |
| [library_updates/](library_updates/README.md) | Manual steps each developer must do after a library change, until everyone has applied them |
| [templates/](templates/) | Document formats: project, repository, decision, requirement, task, report summary, library update |
| [developer_note.md](developer_note.md) | My note: the keywords I use with agents |
| [complete_cloning_guide.md](complete_cloning_guide.md) | Step-by-step cloning: libraries, project copies, code repositories |

## Finding things

- **A project's documentation:** `workspace_knowledge/<group>/<project>/README.md`, with its
  architecture, tasks, requirements, and decisions beside it.
- **A project's repositories:** the Repositories table in its README; each repository's own
  docs are in `<project>/repositories/<repo-name>/`.
- **Who works on a project:** the Team table in its README. Every document also records who
  created it and who changed it (`created_by`, `updated_by`).
- **What happened each day:** `<project>/report_summary/<github-username>/YYYY-MM-DD.md`, one
  per person per day, starting with a plain-language summary anyone can read.
- **Who is working on what:** each developer's tasks are in their own
  `tasks/<github-username>/` folder.
- **A project's GitHub Project board:** the Issue tracking section in its README. Say
  **create issue** (`/create-issue`) to add an issue to it.
- **A repository's code:** `active_workspace/<repo-name>/`, once cloned.
- **Shared technical knowledge:** [knowledge/](knowledge/README.md).
- **Cross-project guidelines:** [guidelines/](guidelines/README.md).

## Stopping and resuming work

- **"Checkpoint"** (or "turning point"): when you stop for now. The agent records where each
  task stands, including the next steps and working branches, then commits the library
  branch, pushes it, and opens a pull request to `staging`. Nothing is committed without your
  explicit request, and agents never merge: you merge each pull request yourself on GitHub,
  and deliver `staging` to `main` by hand when you decide.
- **"Continue"**: the next session. The agent reads the saved resume points and picks up from
  the next step.

In Claude Code these are also `/checkpoint` and `/resume`. To commit without stopping, say
**"commit library"** or **"commit project"**. Every shortcut is listed in
[developer_note.md](developer_note.md).

Details: [architecture.md](architecture.md#15-checkpoints).

## One library per developer

Each library is a private repository owned by one developer or one team (on an
organization's account). Libraries are created from the shared template repository, `development_library_template`, which holds only the rules,
skills, templates, and safeguards, and no project data. Rule changes are made in the
template and pulled into each library. Setup steps: [developer_note.md](developer_note.md).

## Adding a project

1. Clone this library into a folder named `<project>-library` (for example `storefront-library`),
   anywhere on the PC, and open that folder. Its name tells agents which project the copy
   serves; the folder around it doesn't matter. Terminal steps for every cloning case:
   [complete_cloning_guide.md](complete_cloning_guide.md).
2. Run `/add-project <project>`. It asks whether the project joins an existing group or a new
   one, hides other projects' documents in this copy (sparse checkout), creates the
   `docs/<developer>-<project>-workspace` branch (the copy's one long-lived library branch), and creates
   `workspace_knowledge/<group>/<project>/README.md` from
   [templates/project-template.md](templates/project-template.md), with verified facts only
   and everything else marked Pending.
3. It adds the project to its group's README and registers its repositories in
   the README's Repositories table after inspecting each one,
   then clones them into `active_workspace/` with your authorization.
4. At a checkpoint it opens a pull request to `staging`. Once you merge it, every copy sees
   the project when it next resumes; deliver `staging` to `main` by hand when you decide.

Details: [architecture.md](architecture.md#46-adding-a-project).

## License

Proprietary, all rights reserved. See [LICENSE](LICENSE).
