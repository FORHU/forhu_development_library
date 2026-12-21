---
title: Library architecture
status: active
updated: 2026-12-07
---

# Library architecture

The complete specification of how this library is organized, used, and maintained.

- **Who reads it:** anyone onboarding, changing the library's structure or conventions, or
  unsure where something belongs.
- **Who doesn't need it:** agents doing routine coding tasks. [AGENTS.md](AGENTS.md) contains
  everything they need to work.
- **Placeholders:** names in angle brackets, such as `<project>`, `<group>`, and `<repo-name>`,
  stand for real values. This document contains no real project data.

**Core principle:** store knowledge once, identify the active repositories, load only the
relevant context, and add structure only when real use justifies it.

## Contents

1. [Purpose and goals](#1-purpose-and-goals)
2. [Structure](#2-structure)
3. [Root files](#3-root-files)
4. [Workspace knowledge](#4-workspace-knowledge)
5. [Decisions](#5-decisions)
6. [Active workspace](#6-active-workspace)
7. [Shared knowledge](#7-shared-knowledge)
8. [Templates](#8-templates)
9. [History](#9-history)
10. [Metadata, naming, and links](#10-metadata-naming-and-links)
11. [Agent workflow and context loading](#11-agent-workflow-and-context-loading)
12. [AI tool instructions](#12-ai-tool-instructions)
13. [Code repositories and documentation ownership](#13-code-repositories-and-documentation-ownership)
14. [Git and version control](#14-git-and-version-control)
15. [Checkpoints](#15-checkpoints)
16. [Security and confidentiality](#16-security-and-confidentiality)
17. [Document lifecycle and maintenance](#17-document-lifecycle-and-maintenance)
18. [Expanding the structure](#18-expanding-the-structure)
19. [Local retrieval (later)](#19-local-retrieval-later)
20. [Roadmap](#20-roadmap)
21. [Acceptance criteria](#21-acceptance-criteria)

## 1. Purpose and goals

A centralized, Markdown-based repository (plus a few Claude Code configuration files) for
managing development projects: project
documentation, reusable technical knowledge, AI coding instructions, decisions, and history.
It also serves as the local workspace where project code repositories are cloned, without ever
committing their code. It supports many projects and many AI coding agents without requiring an
agent to load every document or browse every repository.

| Goal | What it means in practice |
|---|---|
| Simplicity | No unnecessary folders, abstractions, or automation |
| Modularity | Project knowledge and reusable knowledge live in separate places |
| Token efficiency | Agents read only the documents the current task needs |
| Multi-repository support | One project can span several code repositories, coordinated together |
| Consistency | Templates define recurring document formats |
| Traceability | Requirements, decisions, completed work, and meaningful history are preserved |
| Maintainability | Permanent knowledge is kept apart from local code clones |
| Extensibility | Structure is added only when real usage calls for it |

Non-goals:

- Committing source code. Code repositories are cloned locally but never committed here
  (section 13).
- Duplicating Git history. Git records every change; no separate change logs are kept.
- Storing secrets or credentials of any kind (section 16).
- Building retrieval infrastructure before there is enough material to retrieve (section 19).

## 2. Structure

```text
development_library/
├── README.md               # entry point: purpose, map, how to add a project
├── AGENTS.md               # self-contained operating rules for AI agents
├── CLAUDE.md               # adapter: `@AGENTS.md` imports AGENTS.md for Claude Code
├── architecture.md         # this specification
├── LICENSE                 # proprietary, all rights reserved
├── .gitignore              # keeps code clones out of Git
├── .claude/settings.json   # shared Claude Code settings (commit attribution off)
├── .vscode/settings.json   # VS Code: show the code clones in Source Control
├── .claude/hooks/          # source of the PC-wide push-to-main safeguard (section 14)
├── .claude/skills/         # workflow skills: checkpoint, resume, sync-workspace, add-project, start-task, create-issue, code-reviewer, commit-pr-workspace, commit-merge-library (section 12)
├── .agents/skills.json     # points Antigravity at .claude/skills/ (section 12)
├── developer_note.md       # the user's shortcut keywords (agents update it, never read it for context)
├── complete_cloning_guide.md # how to clone libraries, project copies, and code repositories
├── active_workspace/
│   ├── README.md           # short workspace overview (tracked)
│   ├── <doc>.md            # optional shared workspace guidance (tracked)
│   └── <repo-name>/        # local clone of a code repository (ignored, own Git history)
├── workspace_knowledge/
│   ├── README.md           # index of groups and projects
│   └── <group>/
│       ├── README.md       # index of the group's projects
│       └── <project>/
│           ├── README.md   # the project's canonical overview
│           └── repositories/
│               └── <repo-name>/README.md  # one per registered repository (section 4.3)
├── knowledge/
│   └── README.md           # index of cross-project reusable knowledge; documents added as needed
├── guidelines/
│   ├── README.md           # index of cross-project engineering & design standards
│   ├── contract-verification.md    # checking another repository's contract from a named ref and commit
│   └── ui-ux-design-guidelines.md  # UI/UX research, workflow, and review standard
├── library_updates/
│   ├── README.md           # how updates work (section 6.6)
│   ├── YYYY-MM-DD-<title>.md  # a manual step every developer must do, until all have applied it
│   └── applied/            # updates everyone has applied, kept as a record
└── templates/
    ├── project-template.md
    ├── repository-template.md
    ├── decision-template.md
    ├── requirement-template.md
    ├── report-summary-template.md
    ├── library-update-template.md
    └── task-template.md
```

This is the starting structure, not a list of folders to create in advance. A folder or
document exists only once it has real content.

| Location | Responsibility | Tracked in Git |
|---|---|---|
| Root files | Instructions, navigation, specification, license | Yes |
| `active_workspace/` | Local code clones, plus the workspace overview and other workspace Markdown | Files directly in the folder; every subdirectory (clone) is ignored |
| `workspace_knowledge/` | Permanent project-specific documentation: architecture, requirements, tasks, implementation, decisions, completed work, status | Yes |
| `knowledge/` | Optional technical knowledge that genuinely applies across projects | Yes |
| `guidelines/` | Cross-project standards (such as UI/UX research and design guidelines) | Yes |
| `templates/` | Formats for recurring documents | Yes |

### 2.1 Folder rules at a glance

| Folder | What goes in | What never goes in | Who writes | When agents read it | Details |
|---|---|---|---|---|---|
| Root | `README.md`, `AGENTS.md`, `CLAUDE.md`, `architecture.md`, `developer_note.md`, `complete_cloning_guide.md`, `LICENSE`, `.gitignore` | Project content, notes, code | User; agents only when changing conventions | `AGENTS.md` every session; the rest on demand | Section 3 |
| `active_workspace/` | Code clones as subfolders; `README.md` and other Markdown as files directly in the folder | Documentation in subfolders, project knowledge, task records, absolute paths, secrets | Agents (clones with authorization) | Clones only for the repositories a task involves | Section 6 |
| `workspace_knowledge/` | One folder per project under its group: README, architecture, requirements, tasks, decisions, references | Code, cross-project lessons, unverified claims | Agents and user | The target project's README, then only the documents the task touches | Sections 4–5 |
| `knowledge/` | Explanations and lessons that genuinely apply to several projects | Project-specific facts, confidential details, content created just to fill the folder | Agents and user, only for genuinely reusable knowledge | Only the documents relevant to a task | Section 7 |
| `guidelines/` | Permanent cross-project standards (e.g., UI/UX research, workflow, and quality review) | Project-specific specs, audits, prototypes, or real project names | Maintainer (via `development_library` → template) | On demand when working on a matching domain | `guidelines/README.md` |
| `library_updates/` | One file per library change that needs a manual step from each developer, with who has applied it | Project content, steps that syncing already does | Whoever makes the shared change; each developer adds their login to `applied_by` | Your pending updates on `/resume`; `applied/` never | Section 6.6 |
| `templates/` | One template per recurring document type | Filled-in documents, project data | User; a new template only when a workflow repeats | Only when creating that type of document | Section 8 |

## 3. Root files

| File | Purpose | Contents | Changes when |
|---|---|---|---|
| `README.md` | Entry point for humans | Purpose, directory map, where to find things, how to add a project, license | Structure or navigation changes |
| `AGENTS.md` | Operating rules for agents that load this convention | Everything an agent needs for routine work: task workflow, documentation placement, checkpoint procedure | An agent rule changes |
| `CLAUDE.md` | Adapter for Claude Code, which loads `CLAUDE.md` rather than `AGENTS.md` | `@AGENTS.md`, which imports `AGENTS.md` automatically; Claude-only differences, if any | Claude-specific behavior is needed |
| `architecture.md` | This specification | Every rule and convention, in detail | Any convention or structure changes |
| `developer_note.md` | The user's quick reference | The shortcut keywords and slash commands the user can say to agents, and what each does | A keyword or shortcut is added or changed; agents update it then, but never read it as task context |
| `complete_cloning_guide.md` | The user's step-by-step cloning reference | Which repository is which, prerequisites, folder layout, cloning a full copy, a new or existing project copy, and code repositories, keeping copies updated, troubleshooting | The cloning, naming, branch, or sparse checkout conventions change |
| `LICENSE` | Legal terms | Proprietary, all rights reserved; third-party content stays with its owner | Licensing changes |
| `.gitignore` | Keeps code clones out of Git | `/active_workspace/*/`: ignores every subdirectory of `active_workspace/`, so files directly in it stay tracked; also ignores `.claude/settings.local.json` | Tracked/ignored rules change |
| `.claude/settings.json` | Shared Claude Code settings for sessions started at a library copy, on any developer's PC | Empty commit and pull request attribution; a shared `permissions.allow` list of read-only `git` and `gh` commands (status, log, diff, fetch, viewing pull requests, issues, and boards), so every PC skips those prompts while commits, pushes, pull requests, and issue or board changes still ask; per-PC approvals stay in the ignored `.claude/settings.local.json`; the push, merge, and branch-deletion hook (section 14); and sandbox settings that run `git` and `gh` outside the sandbox (the sandbox write-protects `.git/` and blocks the network, so they would otherwise fail and be retried) and let sandboxed commands reach GitHub. Excluded commands still go through permissions and the hook | Claude Code behavior needs enforcing by settings |
| `.vscode/settings.json` | Shared VS Code settings for a library copy opened as a folder | `git.repositoryScanMaxDepth: 2`, so Source Control lists each clone in `active_workspace/<repo-name>/` (two levels down; VS Code's default scans one) next to the library, `git.scanRepositories: ["active_workspace"]` to scan that folder directly, and `scm.alwaysShowRepositories`. VS Code reads them when the window opens, so reload the window after they change | Editor behavior every copy needs changes |
| `.claude/skills/` | The long, occasional procedures, loaded only when used | `checkpoint`, `resume`, `sync-workspace`, `add-project`, `start-task`, `create-issue`, `code-reviewer`, `commit-pr-workspace`, and `commit-merge-library` skills; `AGENTS.md` links to each | A procedure changes |
| `.agents/skills.json` | Lets Antigravity load the same skills | One entry, `.claude/skills`, so Antigravity and Claude Code share one copy of each skill | Antigravity's skill discovery changes |
| `.claude/hooks/` | Versioned source of the PC-wide push-to-main safeguard | `block_push_to_main.py`, installed into `~/.claude/hooks/` (section 14) | The safeguard changes |

Rules for root files:

- `AGENTS.md` is self-contained for routine work, so agents never need to open this document
  to do a task. This document explains the design and reasoning behind those rules.
- When a rule changes, `AGENTS.md` and the matching section here are updated together.
- `README.md` links to this document instead of repeating it.
- Adapters such as `CLAUDE.md` only import or point to `AGENTS.md` and add tool-specific differences.
  They never duplicate its rules.
- **No real project data in shared files:** root files, skills, templates, and
  `active_workspace/README.md` are shared by every project copy, so their examples use
  placeholders (`<project>`, `<group>`) or the fictional `acme/storefront` project
  (`storefront-library` ↔ `workspace_knowledge/acme/storefront/`). Real names and details live
  only in each project's folder and the group indexes. The exception is `LICENSE`, whose
  ownership notice names the organizations it protects.

## 4. Workspace knowledge

`workspace_knowledge/` is the permanent, canonical record for every project. It holds
everything worth knowing about a project beyond what lives in the code itself.

### 4.1 Groups

Projects are grouped by owner or organization under `workspace_knowledge/<group>/`. Each group
has a `README.md` listing its projects with a one-line summary. `workspace_knowledge/README.md`
lists every group. A new group is created when a project doesn't belong to an existing owner.

### 4.2 Project README

Every project starts as a single `workspace_knowledge/<group>/<project>/README.md`, created
from [templates/project-template.md](templates/project-template.md). It is the canonical
overview of the project and contains these sections:

| Section | Contents |
|---|---|
| Overview | Purpose, main features, intended users, goals and constraints |
| Technology stack | Frontend, backend, database, infrastructure, authentication, AI services; implemented technologies kept apart from planned or evaluated ones |
| Repositories | Verified repository names and URLs, each repository's responsibility, and dependencies between them |
| Issue tracking | The project's GitHub Project board (owner, number, URL), which board status option matches each task state, and the default repository for new issues; `Pending` until confirmed with the developer, `None` if there is no board (section 11.9) |
| Team | Everyone who works on the project: GitHub login, name, role, and since when; each developer's agent adds them on their first session (section 10.1) |
| Architecture summary | Main components, their responsibilities, and how they interact; links to detailed architecture documents |
| Constraints and conventions | Lasting rules: authentication, permissions, API conventions, database requirements, deployment, testing; links to detailed specifications |
| Related references | Links to shared knowledge, other projects, specifications, decisions, tasks, issues, pull requests |
| Current status | Project status (`active`, `paused`, `blocked`, or `completed`), blockers, current priorities; concise, updated when the state materially changes |

Rules:

- The README is a snapshot of the current state, not an activity log.
- Unknown information is written as **Pending**, never guessed.
- Implemented and planned technology are always distinguished.
- Repository names and URLs are recorded only once verified.

### 4.3 What belongs here

| Content | Where |
|---|---|
| Project overview and status | `README.md` |
| Detailed architecture | `architecture.md` |
| Requirements and specifications: behavior, business rules, permissions, edge cases | `requirements/<area>.md`, from [templates/requirement-template.md](templates/requirement-template.md) (section 4.7) |
| Substantial, multi-step, or ongoing tasks: requirements, implementation notes, QA outcomes, known limitations (outcomes also go into the permanent documents above) | `tasks/<github-username>/<task>.md` (section 4.4) |
| Engineering and architecture decisions | `decisions/NNNN-<short-title>.md` (section 5) |
| Long lists of links and external references | `references.md` |
| A daily summary for people, written at every checkpoint: a report anyone can read and share (summary, what was accomplished, current status, next tasks, blockers, overall status), then technical details for the team (what we've done today, current tasks, next tasks, completed, blockers) | `report_summary/<github-username>/YYYY-MM-DD.md`, from [templates/report-summary-template.md](templates/report-summary-template.md), one per developer per day, at the project level only, with a section per repository worked on (section 15.1) |

Existing canonical documents are updated whenever possible. A separate document is created
only when content becomes too large for its current home.

**Project level or repository level.** Each registered repository has its own folder inside
the project's `repositories/` folder, `<project>/repositories/<repo-name>/` (the repository's
exact name, as in `active_workspace/`), so project-level documents and repository folders
never mix. A document goes where its scope is:

- **One repository only** → `<project>/repositories/<repo-name>/`: its `README.md` (role, setup,
  commands, branch and pull request rules, quirks, links to the repository's own docs, from
  [templates/repository-template.md](templates/repository-template.md)), and its own
  `tasks/`, `requirements/`, `decisions/`, and any folder the team adds for that repository
  (such as `engineering/`).
- **Two or more repositories** (a feature built in the API, web, and mobile together) →
  the project level, `<project>/architecture.md`, `tasks/`, `requirements/`, `decisions/`, so the repositories
  build the same thing from one document. A repository folder links to it instead of
  copying it.

In the paths below, `<project>/` means the project folder or a repository folder in its
`repositories/`, whichever fits the scope.

**Per-developer folders.** Work that belongs to one developer is kept in that developer's own
subfolder, named by their GitHub login (`gh api user --jq .login`): tasks in
`tasks/<github-username>/`, daily reports in `report_summary/<github-username>/`, and feature
deliverables in `deliverables/<github-username>/`. Each
developer writes only in their own folders, so teammates never touch the same files and a
developer's work is found in one place. Documents that describe the project rather than one
person's work (`README.md`, `architecture.md`, `requirements/`, `decisions/`, `references.md`)
stay shared.

### 4.4 Tasks

A task document records one piece of work (a feature, fix, or change) from start to finish, so
its requirements and implementation history are not lost when the work ends.

- **Location:** `workspace_knowledge/<group>/<project>/tasks/<github-username>/<task>.md`, in the
  owner's own folder, created from [templates/task-template.md](templates/task-template.md).
- **Scope:** only work substantial enough to need a specification or a lasting record. Small
  or routine changes don't get a task document.
- **Deliverables generation:** starting a task automatically scaffolds the feature deliverables
  package in `deliverables/<github-username>/YYYY-MM-DD-<name>/` via the deliverables skill
  (`architecture.md` + `deliverables.md` + `diagrams.md`), linked directly in the task record
  under **Deliverables & Architecture Reference**.
- **Status and resume point:** the first section of every task file. It holds the state
  (`planned`, `in progress`, `blocked`, or `done`), what is done so far, the next steps,
  the working branch in each repository, and blockers. It is updated as work progresses and at
  every checkpoint, and it is the only part read when resuming (section 15), which keeps
  resuming cheap.
- **Repositories:** the task lists only the repositories it involves, so agents don't load the
  others.
- **Owner:** the front matter's `owner` is the developer working on the task (their GitHub
  login), and the task lives in that developer's `tasks/<github-username>/` folder, so on a
  shared project each developer resumes only their own tasks (section 10.1). A task taken over
  from a teammate keeps its folder unless its creator agrees to move it; its `owner` changes.
- **Done means verified:** a task is `done` only when its acceptance criteria are met and the
  required checks were run. If implementation is finished but checks remain, it stays
  `in progress` or `blocked`.
- **On completion:** set the state to `done`, record what was implemented, QA outcomes, and
  known limitations, and move lasting facts into the project README, `architecture.md`,
  `requirements/`, or a decision. A task record is never the only record of a lasting rule or
  decision. Completion then opens the pull requests without asking the developer (section 15).

### 4.5 Growth

```text
workspace_knowledge/<group>/<project>/
├── README.md               project overview and the Repositories table (the registry)
├── architecture.md         how the repositories fit together
├── references.md
├── requirements/           shared by two or more repositories
├── tasks/
│   └── <github-username>/  that developer's work spanning two or more repositories
├── decisions/
├── report_summary/
│   └── <github-username>/  YYYY-MM-DD.md: that developer's day, written at each checkpoint
└── repositories/           one folder per registered repository, nothing else
    └── <repo-name>/
        ├── README.md       role, setup, commands, branch rules, quirks, links to its docs
        ├── requirements/
        ├── tasks/
        │   └── <github-username>/  that developer's work in this repository only
        └── decisions/
```

Only the project `README.md` and each registered repository's `README.md` exist from the
start. Everything else is created only when there is content for it.

### 4.6 Adding a project

The canonical procedure is the
[add-project skill](.claude/skills/add-project/SKILL.md) (`/add-project [name]`).
If `[name]` is omitted, it is inferred automatically from the folder name `<name>-library`.
The skill handles both new projects and fresh clones:

- **New project:**
  1. Asks the developer which group the project belongs to, then uses or creates
     `workspace_knowledge/<group>/`. Agents never guess the group.
  2. Creates `workspace_knowledge/<group>/<project>/README.md` from the project template.
  3. Fills in verified facts; marks everything else Pending.
  4. Adds the project to `workspace_knowledge/<group>/README.md` (and the group to
     `workspace_knowledge/README.md` if new).
  5. Sets up sparse-checkout to limit the copy to `<project>`.
  6. Registers repositories and creates each one's `repositories/<repo-name>/README.md`.
  7. Records its GitHub Project board and sets up `docs/<developer>-<project>-workspace`.
- **Existing project (fresh clone):**
  When `<project>` is already registered in `workspace_knowledge/<group>/<project>/`, it
  auto-detects the group without asking, applies sparse-checkout to isolate the project's
  documents, switches to `docs/<developer>-<project>-workspace`, and offers to clone each registered
  repository into `active_workspace/`.

### 4.7 Requirements

A requirement document is the canonical specification of one area of behavior, shared by
every repository that implements it, so API, web, and mobile build the same thing.

- **Location:** `workspace_knowledge/<group>/<project>/requirements/<area>.md`, created from
  [templates/requirement-template.md](templates/requirement-template.md).
- **When:** a feature has business rules, permissions, edge cases, or acceptance criteria that
  must outlive a single task. Simple features stay in the project README or a task record.
- **Content:** summary, users and permissions, numbered testable rules, edge cases, acceptance
  criteria, affected repositories, related documents.
- **Tasks link here:** a task lists only its task-specific requirements and links to this
  document instead of copying it.
- **Changes:** when behavior changes, the requirement is updated in place and `updated` is set.
  If the change came from a decision, the requirement links to it.

## 5. Decisions

Decisions record meaningful architecture and engineering choices so their reasoning survives.

- **Location:** `workspace_knowledge/<group>/<project>/decisions/NNNN-<short-title>.md`.
- **Numbering:** four digits, sequential per project, starting at `0001`. Numbers are never
  reused.
- **Format:** [templates/decision-template.md](templates/decision-template.md): context and
  problem, options considered, decision, rationale, consequences, and related documents, plus
  status and date. Each decision explains why a choice was made; when the system itself changes,
  the project's architecture or implementation documents are updated separately.
- **Status:** `draft` while proposed, `active` once accepted, `deprecated` when replaced.
- **Superseding:** a decision is never rewritten after it is accepted. A new decision replaces
  it, and the old one is set to `deprecated` with a note naming its replacement.
- **Lasting:** decisions are permanent project knowledge, not history notes.
- **Scope:** only choices whose reasoning someone would need later. Routine choices are not
  recorded.

## 6. Active workspace

`active_workspace/` is where code repositories are cloned for local work. The clones keep their
own Git histories and are ignored by this library, so pushing the library never pushes their
code. Only files directly in the folder are tracked. Agent rules are in
[AGENTS.md](AGENTS.md); a short overview is in
[active_workspace/README.md](active_workspace/README.md).

### 6.1 Contents

| Path | Purpose | Tracked in Git |
|---|---|---|
| `README.md` | Short overview: layout, tracking, cloning, and where documentation goes | Yes |
| `<other>.md` | Other workspace Markdown, as a file directly in the folder | Yes |
| `<repo-name>/` | Local clone of a code repository, with its own `.git`; every subdirectory is treated as a clone | No |

### 6.2 Registry

- Each project's repository registry is the **Repositories** table in its
  `workspace_knowledge/<group>/<project>/README.md`: one row per repository with its name,
  remote URL, role (API, web, mobile, …), and dependencies. There is no central registry
  file, so a project copy's sparse checkout (section 6.5) shows only its own repositories,
  and each repository's details are stored once.
- To check whether a URL is registered in any project, including ones hidden by sparse
  checkout and ones merged from other copies since the last pull: `git fetch origin`, then
  `git grep -n <url> HEAD origin/staging origin/main -- workspace_knowledge`. It searches the
  current file trees of those commits, not every historical commit. A plain search of the folder
  misses hidden projects.
- The local path is always `active_workspace/<repo-name>/`, where `<repo-name>` is the
  repository's name on its Git host. The registry records the name, not the path.
- Shared across machines, so it holds no absolute local paths, credentials, or
  machine-specific details.
- Listing means a repository is known, not that it is cloned or being worked on.
- Only verified names, URLs, and valid documentation paths are recorded.

### 6.3 Registration flow

- **Unregistered repository:** inspect it before registering, from its clone if present or
  otherwise on its Git host: its existing AI instructions (`AGENTS.md`, `CLAUDE.md`,
  `.github/copilot-instructions.md`), package metadata (`package.json`, `pubspec.yaml`, and
  similar), its Git remote, and its top-level structure → verify its name, project, role,
  and URL from these, and confirm it belongs to this copy's project → read only the relevant
  documentation in `workspace_knowledge/` → add a row to the project README's Repositories
  table.
- **Registered repository:** read its row in the project README → load only what the task
  needs. Discovery is not repeated.

### 6.4 Cloning

Cloning changes the filesystem, so it is never automatic.

1. Confirm the repository URL from the project README's Repositories table or the user.
2. Check whether `active_workspace/<repo-name>/` already exists. If it does, inspect it to
   determine whether it is the intended repository instead of cloning again. Never overwrite
   or delete an existing directory without explicit authorization.
3. Clone only with the user's authorization.
4. Never commit or push in a clone unless the user explicitly asks for that
   repository or a task touching it is verified `done` (section 15), and follow that
   repository's own branch and pull request rules. At task completion the agent opens the
   clone's pull request to `staging` without asking; code pull requests are never merged by
   the agent. Library staging PRs are auto-merged by /checkpoint once CI passes; delivery PRs to main are merged manually on GitHub.

### 6.5 Working copies per project

The library is cloned once per project on the same machine, into a folder named
`<project>-library` (for example `storefront-library`). Every copy has the same remote and
history. A **full copy**, named `development_library` (a developer's own library) or
`<owner>_development_library` (a team library, for example `acme_development_library`), has
no fixed project and holds every project of that library.

- **Project identity:** the copy's folder name minus `-library` identifies its project,
  matching the project's folder in `workspace_knowledge/<group>/` (`storefront-library` ↔
  `workspace_knowledge/acme/storefront/`). It can't be stored in a tracked file, because
  every copy shares the same files. The folder around the copy doesn't matter. The
  full copy has no fixed project, so the agent asks. At the start of a
  session, the agent checks that every clone in `active_workspace/` is registered to that
  project, and stops to ask if the folder name matches no project or a clone belongs to
  another one. This keeps an agent from working in the wrong project's code.
- **Only its own documents:** a project copy uses Git sparse checkout so `workspace_knowledge/`
  shows only the index, its own group's index, and its own project folder. Other groups and
  projects stay in Git history and on GitHub but never appear in the copy, so agents can't load
  or change them by accident. The add-project skill sets it up; the patterns for a copy are:

  ```bash
  git sparse-checkout set --no-cone --stdin <<'EOF'
  /*
  !/workspace_knowledge/*/
  /workspace_knowledge/<group>/
  !/workspace_knowledge/<group>/*/
  /workspace_knowledge/<group>/<project>/
  EOF
  ```

  The patterns go on standard input because Git Bash on Windows rewrites `/`-prefixed
  arguments into Windows paths. `git sparse-checkout disable` shows everything again.
  Because each project's repository registry lives in its own README (section 6.2), a copy
  sees only its own repositories too.
- A copy holds clones only for its own project. Never delete another project's documentation
  to tidy a copy: all copies share one history, so a deletion would reach every copy.
- Registry entries and documentation written in one copy reach the others at the next
  checkpoint (pushed) and resume (pulled).
- When resuming, a copy picks up only the tasks of its own project (section 15.4).

### 6.6 Template and per-developer libraries

Each library is a private repository that belongs to one owner: a developer's own library on
their GitHub account, or a team library on an organization's account for that team's projects
(for example a client's projects, shared with that client's developers). A developer can use
both: a team library for the team's projects and their own library for personal ones. Projects
never mix across owners, so one owner's documents never reach another. What every library
shares is the **template repository**, `development_library_template`:

| Repository | Holds | Who |
|---|---|---|
| `development_library_template` | Shared files only: `AGENTS.md`, `CLAUDE.md`, `architecture.md`, `README.md`, `developer_note.md`, `complete_cloning_guide.md`, `guidelines/`, skills, templates, the hook, `.claude/settings.json`, the empty indexes. No project data, ever | Maintained by its owner; developers get read access |
| `<developer>/<library>` | The template's files plus that developer's own projects | One developer |
| `<organization>/<library>` | The template's files plus that team's projects | The team's developers |
| `<project>-library` folders | Local clones of a library, one per project (section 6.5) | Whoever works on that project |

- **Creating a library** (once per developer): clone the template, point `origin` at a new
  private repository on the developer's account, keep the template as a second remote named
  `template`, and push. The steps are in `developer_note.md` ("New developer setup").
- **Changing shared files:** first in the template maintainer's own full copy,
  `development_library`, on a `docs/` branch, through a pull request to its `staging`, so the
  change is tried against real projects. This holds for everyone: a teammate, or a change
  first noticed while working in a project copy or a team library, is uploaded to
  `development_library` the same way (a developer without access sends it to the maintainer
  instead), never committed only where it was found. Then the same files are ported, without any project
  data, to the template on a `docs/` branch with a pull request to the template's `staging`;
  a developer then delivers it to the template's `main` by hand, and every other library picks
  it up from `template/main` (below). Changing shared files in a project copy or in any other
  library makes it drift from the template and from other libraries.
- **Getting updates:** in a library, on its library branch (`docs/<developer>-<project>-workspace` in a
  project copy, a `docs/` branch in a full copy), `git fetch template` and
  `git merge template/main` (the delivered version), then a pull request to the library's own
  `staging` as usual. A library
  that started before the template existed shares no history with it, so its first merge
  needs `--allow-unrelated-histories`; after that, merges are normal.
- **Manual steps (library updates):** syncing brings changed rules and skills automatically,
  but not steps each developer must do themselves (moving their own files, switching branches).
  A shared change that needs one also adds `library_updates/YYYY-MM-DD-<title>.md` from the
  [library update template](templates/library-update-template.md), in the same pull request,
  ported to the template like any shared file. Each copy tracks its own progress: `/resume`
  shows a developer the updates whose `applied_by` lacks their login, they do the steps and
  add their login, and once every developer in that library's project Team tables is listed,
  the update's creator moves it to `library_updates/applied/`. Updates are never deleted, so
  a teammate who hasn't synced yet still sees them.
- **Isolation:** the template's history starts fresh, without any project documents, so nothing
  from one developer's library can reach another through it. Never copy project documents into
  the template.
- **URLs:** nothing in the shared files names a specific developer's repository. Commands that
  clone the library use the current copy's own `git remote get-url origin`.

### 6.7 Refreshing documentation

Documentation is re-read only when a document is missing or moved, new requirements or
decisions appear, documentation conflicts with the code, repository relationships may have
changed, current context is insufficient, or the user asks. Starting a new task is not a
reason to refresh.

## 7. Shared knowledge

`knowledge/` holds technical knowledge that genuinely applies across projects and is never
filled just to have content. If something useful is specific to one project, it belongs in
`workspace_knowledge/` instead. `knowledge/README.md` exists from the start as a lightweight
index defining what belongs in `knowledge/` versus `workspace_knowledge/`. Individual technical
documents and topic subfolders are added only once genuinely reusable knowledge is identified.

Rules:

1. Facts specific to one project belong in that project's documentation.
2. Generalizable knowledge belongs in `knowledge/`, added only once it has been identified as
   reusable.
3. Projects link to knowledge documents instead of copying them.
4. Confidential project details are removed before a lesson becomes shared knowledge.
5. Each topic has one canonical explanation unless several perspectives are genuinely useful.

Organization: start with flat documents in `knowledge/`. Group them into topic folders
(`knowledge/<topic>/`) only once a topic has several documents. Topics and categories are
never created in advance.

Topics in real use:
- `knowledge/antigravity/`: Antigravity configuration, rules, hooks, skills, and plugins.
- `knowledge/runbooks/`: Standard operational engineering runbooks:
  - `workspace-knowledge-blueprint.md`: Decision flow, hierarchy, and lifecycle for project documents in `workspace_knowledge/`.
  - `bug-investigation.md`: 5-step root-cause analysis, regression testing, and surgical fix protocol.
  - `zero-downtime-migrations.md`: Expand-and-contract pattern for safe PostgreSQL and Prisma schema evolution.
  - `feature-delivery.md`: Lifecycle pipeline from requirement and ADR to synchronized task branches and review.

## 8. Templates

| Template | Creates | Sections |
|---|---|---|
| [project-template.md](templates/project-template.md) | `workspace_knowledge/<group>/<project>/README.md` | Overview, technology stack (implemented vs. planned), repositories, architecture summary, constraints and conventions, related references, current status |
| [repository-template.md](templates/repository-template.md) | `workspace_knowledge/<group>/<project>/repositories/<repo-name>/README.md` | Role, setup and commands, branch and pull request rules, quirks, where its own docs live, current state |
| [decision-template.md](templates/decision-template.md) | `workspace_knowledge/<group>/<project>/decisions/NNNN-<short-title>.md` | Context and problem, options, decision, rationale, consequences, related documents |
| [requirement-template.md](templates/requirement-template.md) | `workspace_knowledge/<group>/<project>/requirements/<area>.md` | Summary, users and permissions, behavior and business rules, edge cases, acceptance criteria, affected repositories, related documents |
| [report-summary-template.md](templates/report-summary-template.md) | `workspace_knowledge/<group>/<project>/report_summary/<github-username>/YYYY-MM-DD.md` | A report anyone can read and share, then technical details: what we've done today, current tasks, next tasks, completed, blockers |
| [library-update-template.md](templates/library-update-template.md) | `library_updates/YYYY-MM-DD-<title>.md` | What changed, steps for each developer, done when; `applied_by` in front matter |
| [task-template.md](templates/task-template.md) | `workspace_knowledge/<group>/<project>/tasks/<github-username>/<task>.md` | Status and resume point (first, so resuming reads only it), objective, affected repositories, requirements with scope, acceptance criteria, testing requirements, dependencies and open questions, implementation notes, QA outcomes, known limitations, permanent documentation updated |

Rules:

- Read a template only when creating that kind of document.
- Copy its structure into the destination; fill in verified facts and mark unknowns Pending.
- No template placeholders remain in a finished document.
- Small or routine changes don't need documents.
- A new template is added only when a workflow has repeated enough to need one.

## 9. History

There is no `logs/` folder. Logs would be another place for agents to write and read, and
most of what they hold is already recorded elsewhere:

| What happened | Where it is recorded |
|---|---|
| Every change to the library | Git history and commit messages |
| Why the library is structured this way | This document |
| Work on a project, its state, and where to resume | The project's task records (section 4.4) |
| Why a project made a choice | The project's decisions (section 5) |
| A project's current state | The project README's Current status |
| What happened each working day, for people | The daily report summaries in the project's `report_summary/`, one per developer (section 15.1) |

The report summaries are the one chronological record, added because a short daily summary
for people proved worth having. They summarize and link; the task records' resume points
remain what agents resume from, so the summaries are never read as task context.

## 10. Metadata, naming, and links

### 10.1 Front matter

Permanent documents (project READMEs, architecture and requirement documents, tasks,
decisions, knowledge documents, this file) start with:

```yaml
---
title: <Human-readable title>
status: <status>
updated: YYYY-MM-DD
created_by: <github-username>
updated_by: [<github-username>, ...]
---
```

| Status | Meaning |
|---|---|
| `draft` | Incomplete or proposed; contains Pending items |
| `active` | Current and trusted |
| `deprecated` | Replaced by something newer; kept for reference with a link to its replacement |
| `archived` | No longer relevant; kept for history only |

- `updated` is the date of the last meaningful change.
- A task's progress is tracked in its Status and resume point section, not in front matter.
  Its front matter `status` is `active` while the State is `planned`, `in progress`, or
  `blocked`, and becomes `archived` once the State is `done`.
- A project's lifecycle (`active`, `paused`, `blocked`, `completed`) is tracked in its README's
  Current status section. The front matter `status` describes the document itself.
- Index files (`README.md` of a folder) don't need front matter.
- `created_by` and `updated_by` are GitHub logins (`gh api user --jq .login`), so a library
  shared by a team shows who wrote each document and everyone who worked on it.
  `created_by` is set upon document creation and never changes. `updated_by` is an ordered list,
  empty (`[]`) for a new document: the creator is not listed in `updated_by` at creation time.
  When any developer—including the original creator—subsequently makes a meaningful modification
  to an already existing document, their login is appended to `updated_by` (if not already present),
  and `updated` is updated to the current date; nobody is removed from `updated_by`. Line-by-line
  history stays in Git (`git log` and `git blame`). Task records also have
  `owner`, the developer working on the task, which `/resume` uses to pick up only that
  developer's tasks. Entries in a task's Done so far, QA outcomes, and decisions end with
  `(<github-username>, YYYY-MM-DD)`. Usernames are written plain, never as `@username`.
  Documents written before these fields existed get them on their next meaningful change.
  Logins are never configured in advance: each agent detects its developer from `gh`, and a
  login missing from the project README's **Team** table is a new developer, whom the agent
  checks (`gh` scopes, Git identity), asks for a name and role, and adds to the table.
  Anyone may edit a document, but deletion, moving, and renaming are strictly governed by creator ownership:
  - Uncommitted mistakes created in the current session can be pruned freely.
  - A committed document can be deleted, moved, or renamed only by its original creator (`created_by`), or with that creator's explicit recorded authorization.
  - When authorization is missing or ambiguous, agents must stop and ask before proceeding.
  - If a document created by another developer is superseded, mark it `status: deprecated` with a link to its replacement instead of deleting, moving, or renaming it. A checkpoint halts if any document created by another author is removed or renamed without recorded authorization (section 15.1).
  GitHub can't enforce this on a private repository without a paid plan; with one, a `CODEOWNERS` file and branch protection can.
- IDs and tags are added only when they provide real benefit.

### 10.2 Naming

- Lowercase kebab-case for documents and project folders: `<short-title>.md`, `<project>/`.
- Top-level library folders use underscores: `active_workspace/`, `workspace_knowledge/`.
- Clones use the repository's exact name: `active_workspace/<repo-name>/`.
- Every folder's entry point is `README.md`.
- Decisions: `NNNN-<short-title>.md`.
- Dates are always ISO 8601: `YYYY-MM-DD`.

### 10.3 Links

- Relative Markdown links only, so they work on GitHub and locally.
- Each fact has one canonical document; everywhere else links to it.
- When a document moves or is renamed, every link to it is updated in the same change.

## 11. Agent workflow and context loading

Token cost depends on what an agent reads, not on how many folders exist.

### 11.1 Workflow for a task

1. Load the AI instructions the tool uses (`AGENTS.md` or its adapter). When continuing
   earlier work, start from the task records' resume points instead (section 15.4).
2. Check the project README's Repositories table for the target repository.
3. If the repository is unknown, perform minimal discovery and register it (section 6.3).
4. If it isn't cloned locally, clone it into `active_workspace/<repo-name>/` only after
   verifying the URL and destination and with the user's authorization (section 6.4).
5. Find the relevant documents in `workspace_knowledge/`: the project README, and any related
   task, requirement, or decision.
6. Load only the documentation the current task needs.
7. **Load code repository instructions first:** Read the code repository's own instruction files
   (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`) to absorb its coding standards, test commands,
   and branch rules BEFORE modifying any code. Then inspect the actual code, implement the change adhering
   to the **Minimal-Change Principle** (keep edits surgical; touch only files and lines directly required
   for the task; avoid unrelated reformatting), and run and verify tests.
8. Update permanent knowledge in `workspace_knowledge/` when meaningful information changes,
   including the task document's state.
9. When the user explicitly requests a checkpoint or turning point, follow section 15
   for the library. A bare checkpoint authorizes strictly the standard library checkpoint workflow:
   save task resume points, update linked issue board statuses, write the daily report summary,
   review library diffs, commit on the developer branch (`docs/<developer>-<project>-workspace`), and push it.
   Mid-task, that is all: no pull request is opened.
10. When a task is verified `done` (section 4.4), the agent opens the pull requests without asking
   the developer (section 15): in each code repository the task touched, it commits on the task
   branch, pushes it, and opens its pull request to `staging` (`Closes #<issue>`), never merging it;
   then it integrates the library: open its pull request to `staging`, fetch latest staging, merge and
   auto-resolve safe conflicts, verify CI (N/A if no workflows configured, BLOCKED if expected workflows
   missing, or all active checks passing), and in project copies automatically merge the pull request
   into `staging` (`gh pr merge <pr-number> --merge`). In core library copies (`development_library`,
   template), pull requests to `staging` are inspected and merged manually on GitHub, and delivery
   pull requests from `staging` to `main` remain strictly manual on GitHub by the human maintainer.
   Outside task completion, committing or pushing in code repositories requires the request to
   explicitly name those repositories (section 15.5).

Throughout: keep verified facts, assumptions, and open questions distinct, and follow the code
repository's own instructions while working in it.

### 11.2 Loading policy

| Content | When to load |
|---|---|
| `AGENTS.md` / adapter | Per the tool's conventions |
| Root `README.md` | Navigation or onboarding |
| `architecture.md` | When library rules matter |
| Target project `README.md`, including its Repositories table | Project-specific work, and before working on a repository |
| The task's `tasks/<github-username>/<task>.md` | When working on that task |
| Requirements, decisions, architecture docs | Only those the task touches |
| Other projects' documents | Only if the task requires them |
| `knowledge/` | Only the relevant documents |
| Templates | Only when creating a document |
| `library_updates/` | On `/resume`, only the updates whose `applied_by` lacks your login; `applied/` never |
| `developer_note.md` | Never as task context; only to update it when a user shortcut is added or changed |
| Clones in `active_workspace/` | Only the repositories the task involves |
| A code repository's instruction files | Always, before working in that repository (section 12) |
| Skills in `.claude/skills/` | Only when invoked: at a checkpoint or resume, when syncing, adding a project, starting a code task, creating an issue, reviewing code, or committing code or library changes |

The library is never loaded in full by default.

### 11.3 Progressive Context Loading Standard (Engineering Principle)

To maximize tokens spent doing actual development rather than rereading instructions, the library establishes **Progressive Context Loading** as a permanent engineering standard across all workflows, commands, and skills.

The standard defines 9 core rules:

1. **Essential Global Instructions Only:** Initially load only minimal baseline rules (`AGENTS.md`, budget: 500–1,000 tokens).
2. **Scope Before Reading:** Identify the actual task and affected repositories before retrieving additional documentation.
3. **Repository Instruction Deduplication:** In code repositories, prefer `AGENTS.md`; fallback to `CLAUDE.md` only if `AGENTS.md` is absent. **Never load both.**
4. **Targeted Routing:** Read repository and project README files only when necessary for setup, commands, or architectural mapping (budget: 300–800 tokens).
5. **Task-Specific Relevance:** Load only requirements, ADRs, and references directly relevant to the current task (Layer 3, budget: 1,000–3,000 tokens).
6. **Inspect Status Before History:** Inspect task front matter `status:` first. Read top **Status and resume point** only for active tasks (`in progress`, `blocked`). Never load completed task histories (`status: done`) unless explicitly requested.
7. **Issue Summaries:** Summarize external issue discussions, objectives, and acceptance criteria; never dump raw JSON or lengthy comment threads into context.
8. **Never Reread:** Never reload documentation or instructions already present in the active session context.
9. **On-Demand Progressive Expansion:** Load additional documentation progressively only when a concrete technical need arises.

**Initial Context Target:** Skills should aim for under 5% initial context consumption before development begins.

**Core Rule:** Being referenced or linked by a document does *not* mean that file must be loaded immediately. Retrieve referenced files only when their specific contents are required to solve the task. Do not remove essential safety, development, or quality requirements to reduce token consumption.

### 11.4 Context budget guidelines

These suggested targets serve as operational benchmarks to prevent context pollution:

| Context Category | Suggested Target | Notes |
|---|---|---|
| Global instructions (`AGENTS.md` + adapter) | 500–1,200 tokens | Stable baseline rules; no project or task data |
| Project routing & overview (`README.md`, repository guide) | 300–800 tokens | Stack overview, commands, branch workflows |
| Task-specific documentation (Requirements, ADRs) | 1,000–3,000 tokens | Only sections relevant to the active problem |
| Checkpoint for resuming work (Resume point) | 300–800 tokens | State, next concrete action, blockers, verification |
| Unrelated project / repository documentation | 0 tokens | Kept completely out of context |

*Note:* These budgets apply strictly to documentation loaded from the library, not source code files, tool outputs, or user messages. For large multi-file refactors, exceeding targets is expected and permitted; the goal is eliminating gratuitous context loading, not artificially restricting complex work.

### 11.5 Operational vs. descriptive checkpoints

Task records and checkpoints are operational handoffs, not descriptive narrative essays. To minimize token waste across sessions:
- **Link instead of copy:** Never duplicate static requirements, full architecture diagrams, or API schemas into a checkpoint or task record. Link to the canonical document instead.
- **Answer the 8 handoff questions:**
  1. What was the task?
  2. What has been completed?
  3. Which files were changed?
  4. What verification was performed and what were the outcomes?
  5. What work remains?
  6. What is blocking progress?
  7. What is the very next concrete action?
  8. Which documents must be loaded to continue?

### 11.6 Correctness over token compression

Never optimize tokens at the expense of correctness:
- Input tokens and repeated rediscovery are expensive, but implementing the wrong architecture due to aggressive summarization is far more costly.
- Never omit security boundaries, database constraints, error handling requirements, or architectural trade-offs to save tokens.
- Precision and surgical correctness always take precedence over brevity.

### 11.7 Avoiding duplication

Instructions are not repeated across root files, project documents, templates, and code
repositories; each lives in one place and others link to it. Coding agents may also load
instruction files from the code repository they run in, so check what a tool actually loads
rather than assuming this library's instructions apply.

### 11.8 Working efficiently (for the user)

Most token use comes from conversation length, not from the library: every message re-sends
the whole session. These habits keep it low:

- **Continuous agent-aware resume.** Use `/resume` to schedule eligible work by the runtime agent’s project-configured responsibilities, task assignment, dependencies, priority and verified local availability. Checkpoints restore context but do not override locks or task ownership. Continue independent work across PR handoffs and blockers.
- **Name the project and task up front**, so the agent goes straight to the right documents.
- **Ask targeted questions** ("check that X matches Y") rather than whole-library audits.
- **Paste only what should be applied.** Long pasted text is re-sent with every later message.
- **Compact long sessions** (`/compact`) when one task genuinely runs long.

### 11.9 Issues and project boards

A project can track its work on a GitHub Project board (an organization's or a developer's).
The library records which one in the project README's **Issue tracking** section (section
4.2) and links each task record to its issues, so agents never guess a board or re-discover it.

- **Finding the board:** when the section says `Pending`, or an older README has no such
  section yet, agents check which boards the
  project's registered repositories are linked to, then confirm with the developer; if none
  is found, they ask. A project with no board records `None`. A board can link many
  repositories and a repository can be on many boards: the README records the project's
  main board, plus any open board a single repository also keeps, and closed boards are
  ignored.
- **Status mapping:** boards name their statuses differently (for example `To-Do`,
  `In progress`, `Dev - Done`), so the README maps the task states `planned`, `in progress`,
  and `done` to the board's own options. Other options, such as QA states, are set by people.
- **Board layout:** every board is a kanban board with the same columns and fields, so all
  projects work alike: Status columns `Backlog`, `Ready`, `In progress`, `In review`, `Done`;
  fields Priority (`P0` to `P2`), Size (`XS` to `XL`), Estimate, start and target dates, and
  the project's Areas; and one view per repository. Issue titles start with the repository's
  short name (`[api] ...`), and large work is a parent issue with sub-issues. Agents create a
  board only when the developer agrees; the create-issue skill has the steps, which set up
  the fields, Status options, and views through `gh` and the GraphQL API. Existing boards keep
  their own columns, mapped in the README; renaming or replacing an existing board's Status
  options needs the developer's confirmation, since items in a removed option lose their
  status.
- **Creating issues:** the [create-issue skill](.claude/skills/create-issue/SKILL.md)
  (`/create-issue`) drafts the issue, shows it, and only after the user confirms creates it
  in a registered repository, adds it to the board, and sets its status.
- **Starting tasks & deliverables:** `/start-task` asks for the task's issue, links an existing one or
  creates one on a yes, records it on the task record's **Issues** line, and automatically scaffolds
  the feature deliverables package (`deliverables/<developer>/YYYY-MM-DD-<name>/` containing
  `architecture.md`, `deliverables.md`, and `diagrams.md`) linking it in the task record.
- **Syncing status:** a checkpoint moves each linked issue to the option mapped to its task's
  state (section 15.1), never backwards from a status people set.
- **Closing: delivered to `staging` means closed.** A code pull request for a linked issue
  says `Closes #<number>`, but GitHub acts on that only when the pull request merges into the
  repository's default branch, usually `main`. So once a linked pull request is merged into
  `staging`, the agent confirms the merge, closes the issue
  (`gh issue close <number> --reason completed`), and moves it to the board option mapped to
  `done`, at the next checkpoint or `/resume`, or right away when the user says it merged.
- **Authorization:** issues and boards are visible to the whole team, so agents change them
  only as above, at the user's request. They close an issue only when its pull request is
  merged into `staging`, and never reopen, delete, transfer, or lock issues.

## 12. AI tool instructions

| Tool | File it loads automatically | How this library supports it |
|---|---|---|
| Agents supporting the `AGENTS.md` convention | `AGENTS.md` | Root `AGENTS.md` |
| Claude Code | `CLAUDE.md` | Root `CLAUDE.md` adapter containing `@AGENTS.md`, which imports it automatically |
| GitHub Copilot | `.github/copilot-instructions.md` | Add an adapter only if needed |
| Antigravity | `AGENTS.md` (walking up to the repository root); skills from `.agents/` | Root `AGENTS.md`; `.agents/skills.json` points it at `.claude/skills/`, so both tools share one copy of each skill ([knowledge/antigravity/](knowledge/antigravity/README.md)) |
| Chat assistants without file loading | Nothing | Paste `AGENTS.md` into custom instructions |

Rules:

- `AGENTS.md` is the single source of agent rules. Long procedures used only occasionally
  (checkpoint, resume, adding a project, starting a code task, creating an issue) live in
  `.claude/skills/<name>/SKILL.md`, and `AGENTS.md` links to each, so they load only when
  needed. Claude Code runs them as slash commands; Antigravity loads the same files through
  `.agents/skills.json`; other agents read the linked file. A skill is never copied per tool.
- An adapter is added only when a tool in real use ignores `AGENTS.md`, and it contains only a
  pointer or import plus tool-specific differences.
- A code repository's own instruction files apply alongside this library's when an agent works
  in that repository. The library stays language-agnostic: it owns the shared workflow,
  documentation, and Git permissions, while each repository owns its language, architecture,
  coding conventions, test and build commands, and branch and pull request rules. Repositories
  in one project may differ (for example a TypeScript API and web app with a Flutter mobile
  app), and adding a project in a new language changes nothing here.
- Agents read a repository's primary instruction file before working in it: prefer
  `AGENTS.md` if present; fallback to `CLAUDE.md` only if `AGENTS.md` is absent. **Never load both.**
  Where a repository has no instructions, agents follow its existing code and configuration
  instead of introducing conventions.
- **Conflicts:** a repository's rules win on how its code is written, tested, branched, and
  reviewed; the library's rules win on permissions and safety (when to commit, push, open pull
  requests, never merging, and never committing to or pushing a protected branch, section 14),
  so the stricter rule always applies. A
  repository rule that needs something the library forbids, such as new documentation inside
  the repository, is put to the user instead of being decided by the agent.

### 12.1 Cross-skill progressive context loading standard

Every skill in `.claude/skills/` must adhere to Progressive Context Loading as a permanent engineering standard:

- **Load on actual necessity:** Skills must never load full repository trees, unlinked templates, or broad documentation upfront.
- **Scope first:** Confirm project and affected repositories before issuing file reads.
- **Instruction deduplication:** Never load both `AGENTS.md` and `CLAUDE.md`.
- **Metadata before body:** Read task YAML front matter or inspect status (`status: in progress` / `status: blocked`) before reading task bodies; skip `status: done` tasks.
- **Summarize external outputs:** Extract only the necessary fields from issues, pull requests, and commit logs.
- **Initial overhead under 5%:** Keep initial context consumption under 5% so the majority of tokens are preserved for code edits, test execution, and verification.

## 13. Code repositories and documentation ownership

### 13.1 Where code lives

Code repositories are cloned into `active_workspace/<repo-name>/`. Each clone is an independent
Git repository with its own history and remote. This library ignores them, so:

- Their source code is never committed to the library.
- Committing or pushing the library never affects them, and the reverse.
- The library is never added as a submodule of them, nor they of it.

### 13.2 Who owns which documentation

| Content | Owner |
|---|---|
| Project-wide architecture, requirements, feature and task records, engineering decisions, cross-repository implementation details, completed work, status | `workspace_knowledge/` |
| Documentation that already exists in a code repository (its README, setup steps, API references, team rules) | The code repository. Agents edit it only when the task requires; they never add new documentation files there unless the user explicitly asks |
| Technical explanations that apply beyond one project | `knowledge/` |
| Agent workflow skills (`/start-task`, `/checkpoint`, `/resume`, `/sync-workspace`, `/create-issue`, `/add-project`, `/code-reviewer`, `/commit-pr-workspace`, `/commit-merge-library`, `/configure-pr`) | This library's `.claude/skills/` only. Code repositories carry none: agents never add them, and remove existing ones only when the user asks, through that repository's own pull request |
| A repository's own coding, test, and branch rules (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`) | The code repository. They stay, and agents read them before working there |

Code repositories stay free of the user's documentation: no notes, task records, resume points,
or agent instruction files are added to them. New documentation always goes in this library,
which links to a repository's existing documentation instead of copying it.

### 13.3 Where agents start

Agent sessions start from the library root, never from inside a clone:

- **Rules:** only Claude Code walks up parent folders to find `CLAUDE.md`. Tools that read
  `AGENTS.md`, such as Codex or Copilot, stop at the clone's own Git root, so a session started
  inside a clone never sees this library's rules, and clones get no instruction files of their
  own (section 13.2).
- **Permissions:** writing task records and repository registrations from a session inside a clone
  means editing outside its working directory, which triggers permission prompts.
- **Settings:** the library's `.claude/settings.json` (section 14) applies only to sessions
  started at the library root. The push safeguard and attribution setting are also installed
  in the user's global settings, so they hold wherever a session starts.

From the root, agents work in a clone through its path, for example
`git -C active_workspace/<repo-name> status`.

## 14. Git and version control

| Path | Tracked | Reason |
|---|---|---|
| Root files, `workspace_knowledge/`, `knowledge/`, `guidelines/`, `templates/` | Yes | Permanent shared knowledge |
| `active_workspace/README.md` | Yes | Shared workspace rules |
| Other `active_workspace/*.md` files | Yes | Shared workspace documentation |
| `active_workspace/<subdirectory>/` | No | Local code clones with their own Git histories (`/active_workspace/*/` in `.gitignore`) |

- **Protected branches:** `staging` (integration) and `main` (production), in the library,
  the template, and every code repository. Nothing is committed or pushed to them directly;
  agents never commit to, push to, or merge into them. The push safeguard below also blocks
  `master`, as a safety net for repositories outside this workflow.
- **Staging first, then `main` by hand:** every library change (a new project, a repository
  registration, or documentation updates) is made on a library branch and reaches `staging`
  through a pull request the user merges. A developer delivers `staging` to `main` manually,
  when they decide, with a pull request from `staging` to `main`; an agent opens that pull
  request only when asked. The same flow applies to the template and to code repositories
  whose rules use `staging`, so every repository works the same way. The default branch on
  GitHub can stay `main`; copies sync from `origin/staging`.
  Because `staging` is the continuous integration branch, pull requests from task and workspace branches target `staging` and trigger CI workflows. When a pull request is opened, the agent checks `gh pr checks <pr-number>`: if no workflows exist in `.github/workflows/`, report `N/A â€” no CI configured`; if workflows exist but report no checks, treat as `BLOCKED â€” expected checks missing`; in repositories with active workflows, all reported checks must pass before reporting ready for review.
- **One developer, one project workspace branch:** a project copy (section 6.5) does its library work on a
  dedicated developer workspace branch, `docs/<developer>-<project>-workspace` (e.g. `docs/rmValdez-foxpassport-workspace`),
  created from the latest `origin/staging` without tracking it (`git switch --no-track -c docs/<developer>-<project>-workspace origin/staging`,
  so a bare push can't target `staging`). Because each developer maintains their own branch, push collisions between
  teammates are eliminated. Each checkpoint pushes the developer branch. When a task completed, it also opens the pull request, fetches and merges `origin/staging`, resolves safe conflicts
  automatically (or halts on semantic conflicts), verifies CI, and in project copies auto-merges into `staging` via `gh pr merge <pr> --merge`
  (core library copies require manual maintainer review on GitHub before merging into `staging`). So the library
  gets one pull request per finished task, not one per checkpoint.
  A full copy has no fixed project, so it uses a descriptive branch per change, such as `docs/<short-description>`.
  Creating a local branch needs no authorization; committing, pushing, and executing a checkpoint
  each need the user's explicit request (section 15). /checkpoint automatically resolves safe conflicts,
  verifies CI, and merges pull requests into `staging`, while delivery pull requests from `staging` to `main`
  are merged manually on GitHub. Branch protection, reviews, and checks are never bypassed. Where the hosting
  plan allows, protect `staging` and `main` on GitHub so this is enforced and not only instructed.
- **Branches are never deleted** by agents, local or remote, in the library or any code
  repository, even after a merge. They are kept for audit, rollback, and recovery; the user
  deletes one manually if ever wanted. GitHub's "Automatically delete head branches" setting
  stays off for the same reason.
- **Two separate repositories, the same flow:** the library's branches and pull requests
  target the library's `staging`. A code repository in `active_workspace/` follows its own
  rules (for example, task branches start from its `staging`, with pull requests targeting
  its `staging`).
  A change touching both is two branches, two commits, and two pull requests. Registering a
  project changes only the library. Because one copy holds the library and several code
  repositories, the shortcuts **commit library** and **commit project** (defined in
  `AGENTS.md` step 11, listed in `developer_note.md`) name which side to commit. "commit
  project" makes one commit per changed repository, each on its own task branch. A bare
  checkpoint authorizes strictly the library workflow; code clones are committed and pushed
  only when explicitly named in the request or when a task touching them is verified `done`
  (section 15.5).
- **Push safeguard (Claude Code, PC-wide):** GitHub can't protect branches on this repository's
  plan, so a Claude Code hook does it locally.
  [.claude/hooks/block_push_to_main.py](.claude/hooks/block_push_to_main.py) blocks any
  `git push` that would update `main`, `master`, or `staging` (named directly, through
  `HEAD:main`, `--all`, or a bare push while on one of them) in the library and in every code
  repository, and lets task-branch pushes through. `staging` and `main` are the protected
  branches; `master` is blocked too as a safety net, though no repository in this workflow
  uses it. Work reaches them only through pull requests. It finds commands wherever they run, not only at the start of a line, so PowerShell
  forms such as `if ($?) { git push ... }` and `& git push ...` are covered, while text that
  merely mentions git (`echo git push origin main`) is not blocked. Heredoc bodies
  (`<<'EOF'` ... `EOF`), such as commit messages and pull request descriptions, are data and
  are skipped. It allows `gh pr merge` when targeting `staging` so verified staging pull requests can be
  auto-merged by the agent, while strictly blocking `gh pr merge` when targeting `main` or `master`
  (delivery to production is always done manually on GitHub). And it blocks deleting branches:
  `git branch -d`/`-D`/`--delete`, `git push --delete`, and pushing an empty source
  (`git push origin :<branch>`). It is installed in the user's
  global settings, not this library's, so it covers every project on the PC. To install it
  on another PC, copy the script to `~/.claude/hooks/` and merge this into
  `~/.claude/settings.json` (it needs Python 3 and runs under Git Bash on Windows):

  ```json
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|PowerShell",
        "hooks": [
          {
            "type": "command",
            "command": "python -I \"$HOME/.claude/hooks/block_push_to_main.py\"",
            "shell": "bash",
            "timeout": 15
          }
        ]
      }
    ]
  }
  ```

  The library's tracked `.claude/settings.json` also registers the hook (with
  `$CLAUDE_PROJECT_DIR/.claude/hooks/block_push_to_main.py`), so every session started at a
  library copy is protected on any developer's PC without a manual install; Claude Code asks
  each developer to trust the project's hooks once. The global install above additionally
  covers sessions started anywhere else, such as inside a code clone; where both are
  installed, the hook simply runs twice. The script here is the versioned source; after
  changing it, copy it to `~/.claude/hooks/` again. Only Claude Code obeys this local hook: other agents, IDE tools, and manual `git push` from external shells
  are not blocked. The hook is therefore a local operational safeguard to prevent accidental direct pushes,
  not a cryptographic or server-side security boundary. Where hosting plans allow, enforce native GitHub
  branch protection rules on `staging` and `main` so protections are validated by the host. Never attempt
  force-pushes (`git push --force`) to recover from branch divergence; always reconcile via clean merges or
  forward fixes.
- Git history is the record of every change, so commit messages summarize what changed and why.
- **Authorship:** commits and pull requests show only the user as author, in the library and in
  every code repository. AI agents are never added as co-authors or collaborators: agents
  never invite an AI, bot, or agent account as a repository collaborator, team or
  organization member, reviewer, or issue assignee, and never change repository or
  organization access (that is the user's); and there are no
  `Co-Authored-By` trailers naming an AI, no "Generated with" lines, and no AI attribution in
  commit messages or pull request descriptions. For Claude Code this is also enforced by
  setting `attribution` to `{"commit": "", "pr": "", "sessionUrl": false}`: in the user's
  global `~/.claude/settings.json`, so it covers every repository on the PC even when a code
  clone is opened directly, and in this library's tracked `.claude/settings.json` as a
  fallback on a PC where the global setting isn't installed yet. To set up another PC, merge
  that key into its global settings alongside the push safeguard above.
  `.claude/settings.local.json` holds machine-specific settings and is ignored.

## 15. Checkpoints

A **checkpoint** (also called a **turning point**) is an explicit user request, made when the user
stops working for now and wants to continue the current tasks later, typically at the end of a
session or day. A pause, a session ending, or a request to continue later does not authorize a
checkpoint or any Git operation.

A bare checkpoint request (such as saying "checkpoint", "turning point", or running `/checkpoint`)
authorizes strictly the standard library checkpoint workflow: updating task resume points, syncing
linked issue board statuses, writing the developer's daily report summary, reviewing the library diff,
committing on the library branch, and pushing it. Mid-task, no pull request is opened: the pushed
branch is the save point, and `/resume` pulls it.
A bare mid-task checkpoint **never authorizes committing or pushing code repositories** in `active_workspace/`.
Committing or pushing in code clones requires the user request to explicitly name those
repositories (for example, "checkpoint, and commit the API" or `commit project <repo>`), or task
completion (below). A narrower request (such as `commit library` without push/PR, or naming specific
operations/repositories) overrides the default library workflow and authorizes only what is explicitly specified.

**Task completion and PR mode (`auto` vs. `manual`).** Every feature or issue task has an effective **PR mode** (`auto` by default, or `manual`), configured during `/add-project` onboarding or at any time via [configure-pr](.claude/skills/configure-pr/SKILL.md) (`/configure-pr`) at the project level, repository level, or per feature/issue task record (`templates/task-template.md`). When a task is verified `done` (section 4.4), finishing the task authorizes:

1. In each code repository the task touched:
   - If **PR mode is `auto`** *(default)*: commits on its task branch, pushes it, and opens its pull request to `staging` with `Closes #<issue>`, then checks CI. It never merges a code pull request; review and merge are done by people on GitHub.
   - If **PR mode is `manual`**: runs all required verification checks and records that the feature/issue branch is ready, but waits for the developer to explicitly run `/commit-pr-workspace` (or ask to open a PR) before pushing and opening the code pull request.
2. Runs the full library integration (section 15.1, step 8): opens the library pull request to
   `staging`, resolves safe conflicts, verifies CI, and auto-merges in project copies.

If checks failed, were skipped, or are blocked, the task is not `done`: the agent reports it and
opens nothing. So each finished task produces one pull request per code repository (automatically in `auto` mode, or on demand via `/commit-pr-workspace` in `manual` mode) and one
library pull request.

Apart from task completion, agents never commit, push, or open pull requests on their own, and
never merge outside a checkpoint. Editing documents never implies permission to commit them. An
explicit request at another time ("commit this and open a PR") also counts, for the repositories
and operations it names. Code pull requests and delivery to `main` are always merged by people,
manually on GitHub. Between checkpoints, edits stay uncommitted on the working branch.

### 15.1 Checkpoint procedure

The canonical procedure is the [checkpoint skill](.claude/skills/checkpoint/SKILL.md)
(`/checkpoint`); this section only summarizes it, so the steps are maintained in one place.

1. **Save task state:** each task's Status and resume point (section 4.4), and its linked
   issues' board status (section 11.9); an issue whose pull request merged into `staging` is closed.
2. **Write the report summary:** `report_summary/<github-username>/YYYY-MM-DD.md`, one per
   developer per day, project level only, updated in place by later checkpoints that day.
3. **Update project status** in the README if it changed.
4. **Code clones:** report each clone's branch and uncommitted work. For a completed task, run
   [commit-pr-workspace](.claude/skills/commit-pr-workspace/SKILL.md) in each repository it
   touched; otherwise commit only repositories the user named.
5. **Review the library diff** for secrets, and stop and ask when it deletes, moves, or renames
   a document another developer created (section 10.1).
6. **Check what's staged:** nothing inside an `active_workspace/` subdirectory.
7. **Check quality:** links resolve, no template placeholders remain, this document updated if
   conventions changed.
8. **Commit and integrate:** commit and push the developer branch. Only when a task completed or
   the user asked to integrate: open the pull request to `staging`, merge `origin/staging` into
   the branch under the conflict policy (merge automatically when changes don't overlap; stop
   and ask on conflicting decisions, product behavior, or delete-versus-modify), pass the CI gate
   (section 14), and auto-merge in project copies; core library pull requests are merged manually.
9. **Report** what was saved, the pull requests, merge and CI status, and where each task resumes.

`/commit-merge-library` is a shortcut for a checkpoint with integration forced (step 8) before
a task is done.

### 15.2 The sole integration trigger and separation of concerns

The architecture enforces a strict division of responsibility across development actions:

| Action | Behavior |
|---|---|
| Regular commit | Commit only |
| Git push | Push developer branch only |
| PR creation | Create PR targeting `staging`, but do not merge |
| PR update | Update PR, but do not merge |
| Conflict detection | Check and report |
| `/checkpoint` (mid-task) | Commit and push the developer branch only |
| Task verified `done` (`PR mode: auto`) | Open each touched code repository's PR (never merged), then run `/checkpoint` integration: fetch staging, resolve safe conflicts, validate, and auto-merge (project copies only; core library PRs merged manually) |
| Task verified `done` (`PR mode: manual`) | Verify code repository checks without auto-opening code PRs (wait for explicit `/commit-pr-workspace`), then run `/checkpoint` library integration |
| Manual PR creation (`/commit-pr-workspace`) | On-demand: open upfront Draft PR at task start ("PR first, then work") or open ready PR upon task completion |
| Manual PR merge | Governed by repository permissions and policy (code PRs, human delivery to `main`) |

**The Integration Axiom:**
> **"PR creation is for integration readiness; `/checkpoint` is for integration execution."**

`/checkpoint` is the **only integration trigger**. Ordinary commits, pushes, and PR creations or updates never trigger merging.

#### Enforcement rules:
- **No external auto-merge bots or workflows:** Disable external GitHub Actions, bots, or apps that automatically merge PRs independently.
- **Ordinary PR creation/updates remain unmerged:** PRs targeting `staging` wait for `/checkpoint` to execute integration.
- **Single point of integration:** `/checkpoint` is the sole authorized automation responsible for resolving safe conflicts and merging into `staging`.
- **Branch protection & CI checks:** Protected branches (`staging`, `main`) and required CI gates remain fully active.
- **Human release gate:** Delivery PRs from `staging` to `main` are strictly manual on GitHub by the human maintainer.

### 15.3 Checkpoint safeguards
1. Never force-push (`git push --force` or `--force-with-lease`).
2. Never discard another developer's commits.
3. Always fetch the latest staging before opening or updating a PR.
4. Merge the latest staging into the developer branch before merging to staging.
5. Run validation after conflict resolution.
6. Verify PR mergeability and CI again before merging.
7. If a conflict changes product behavior or architecture, require human approval.

### 15.4 Resuming

The canonical procedure is the [resume skill](.claude/skills/resume/SKILL.md) (`/resume`). It fetches the library, switches to the developer's `docs/<developer>-<project>-workspace` branch, merges `origin/staging` into it, and halts on library updates the developer has not acknowledged. In a project without an `agent-responsibilities.json`, it then reads the resume points of the developer's own open tasks, checks each clone, and continues from the next step.

Projects opt in to agent scheduling by adding that file. There, the skill identifies runtime agent separately from the human developer, restores the agent checkpoint, discovers local repositories/worktrees, classifies mode, ranks eligible tasks by assignment, responsibility, priority and dependencies, then executes and schedules again. A daily report is a context link, not task-selection authority. Offline work uses verified local revisions and local recovery checkpoints; it makes no remote-current claim.
### 15.5 Scope

The library and each clone are separate repositories with independent histories. Therefore:
- A bare checkpoint authorizes strictly the standard library workflow (section 15.1); it does not authorize code repository Git operations, except for a task verified `done` (section 15).
- Otherwise, code repository commits and pushes require the user request to explicitly name those repositories (e.g. "checkpoint and commit API and mobile", or `commit project`).
- A narrower request overrides the default library workflow to cover only the operations and repositories named. When the scope is ambiguous, the agent stops and asks before proceeding. Within a code repository, that repository's own workflow rules also apply.

### 15.6 Agent-aware execution

Project-specific agent responsibility and path ownership live in agent-responsibilities.json, based on templates/agent-responsibilities-template.json. Core rules define no project role. Task records may declare assigned_agent, priority and dependencies; the human owner remains accountable. Agent roles and priorities are configured per project.

Modes are NORMAL (verified remote and local state), OFFLINE (verified isolated local work), READ_ONLY (ownership/isolation uncertain; inspect only), and BLOCKED (no safe candidate). Remote probes have bounded retries; blocker fingerprints and no-progress counts prevent loops. Discovery reads actual Git roots and worktrees and never recreates or resets them. Unreadable locks block overlapping or unknown scope; a proven independent scope may continue. Task locks and session leases are distinct. Session leases prevent concurrent sessions with one agent identity.

Each agent has a versioned checkpoint under the project resume directory and a local recovery copy under .agents/resume/local/. Checkpoints include active/last-completed/next tasks, workspace and SHA evidence, PR/review/QA handoffs, blockers, sync state and execution mode. Implementation-to-QA and QA-to-implementation handoffs update assignment and use owner-authorized task-lock handoff. A PR, checkpoint or blocked task does not end continuous scheduling.

| File | Responsibility |
|---|---|
| tools/resume-workflow.mjs | Command line |
| tools/resume-scheduler.mjs | Scheduling passes and the continuous loop |
| tools/resume-agent-executor.mjs | Hands one task to the Claude Code or Codex CLI |
| tools/resume-engine.mjs | Modes and capabilities, authorization, selection, discovery, leases |
| tools/resume-scope.mjs | Repository identity and canonical lock scopes |
| tools/resume-checkpoint.mjs | Versioned checkpoints and reconciliation |

## 16. Security and confidentiality

Never store:

- API keys, passwords, access tokens, or private keys
- Connection strings containing credentials
- Sensitive production data or confidential customer information

Also:

- The repository is private and proprietary ([LICENSE](LICENSE)). Being private is appropriate
  for proprietary information but doesn't make storing secrets safe.
- `.gitignore` is not a security boundary; ignored files can still leak.
- Content about a client's or employer's project is stored only as far as that owner allows,
  and remains subject to the owner's confidentiality terms.
- Confidential details are removed before anything is promoted to `knowledge/`.
- If a secret is committed by mistake, rotate it immediately; removing it from the file does
  not remove it from Git history.

## 17. Document lifecycle and maintenance

| Action | Rule |
|---|---|
| Create | Search first. Create only for a distinct purpose, from a template where one exists |
| Update | Edit the canonical document in place and set `updated` |
| Move or rename | Update every link to it in the same change; mention it in the commit message |
| Deprecate | Set `status: deprecated` and link to the replacement |
| Archive | Set `status: archived`; content stays for history |
| Delete | Only for mistakes or duplicates, strictly governed by creator ownership: uncommitted mistakes created in the current session can be pruned freely; once committed, only a document's creator (`created_by`) may delete, move, or rename it (or with their explicit recorded authorization). Checkpoint safeguards (section 15.1) halt if any document created by another author is deleted, moved, or renamed without recorded authorization. Mention the deletion in the commit message |

General rules:

1. Update existing documents rather than creating duplicates.
2. Record lasting decisions in the project's documentation (section 5).
3. Mark unverified information as Pending rather than claiming it is complete.
4. Save discoveries selectively: discover, verify, classify, then save only what prevents
   future rediscovery, errors, or repeated investigation, in the project's documentation or,
   if genuinely reusable, in `knowledge/`. Temporary findings and routine observations are not
   saved.
5. Commit only on a library branch and when authorized, usually at a checkpoint (section 15).

## 18. Expanding the structure

Structure is added only to solve a problem that has actually occurred:

| Problem | Addition |
|---|---|
| A project README section is too long | A separate project document (section 4.3) |
| Work needs a specification or lasting record | A `tasks/` document (section 4.4) |
| A choice's reasoning needs preserving | A `decisions/` folder (section 5) |
| Chronological history becomes genuinely necessary | A `logs/` folder (section 9) |
| A feature has rules that must outlive one task | A `requirements/<area>.md` document (section 4.7) |
| A document type keeps being written by hand | A new template (section 8) |
| Reusable knowledge is identified | A `knowledge/` document (section 7) |
| A tool in use ignores `AGENTS.md` | A tool adapter (section 12) |
| A long procedure is needed only occasionally | A skill in `.claude/skills/`, linked from `AGENTS.md` (section 12) |
| A project fits no existing owner | A new `workspace_knowledge/<group>/` (section 4.1) |

Every structural addition is described in this document and in the checkpoint commit message.

## 19. Local retrieval (later)

No retrieval infrastructure is part of the current implementation. Once the library holds
enough useful material, a local retrieval system can index it using:

- Markdown parsing and front matter extraction
- Section-aware chunking
- Keyword, vector, and hybrid search
- Source paths for provenance
- Re-indexing when documents change

The Markdown files remain the source of truth. Any index or search database is derived data
and can be rebuilt from them at any time. Code clones in `active_workspace/` are excluded from
the index. The front matter and naming conventions in section 10 are what make this possible
later without restructuring.

## 20. Roadmap

1. **Foundation** *(done):* root files, `active_workspace/` with its rules,
   `workspace_knowledge/` with groups, optional `knowledge/`, and the project, decision, requirement, and task templates.
2. **Document projects:** fill in each project's README with verified facts and register its
   repositories. Start with the most active project; don't reconstruct all history at once.
3. **Work through the workspace:** clone repositories into `active_workspace/` as work begins,
   record substantial work in `tasks/`, and keep project documentation current as work ends.
4. **Refine from use:** add documents, templates, knowledge, and tool adapters as
   real work calls for them (section 18).
5. **Retrieval:** consider local retrieval once there is enough material (section 19).

## 21. Acceptance criteria

The library is working as intended when:

- The structure matches section 2 and the agent instructions are concise.
- Each active project has a useful README with verified repository references.
- Every known repository is registered and linked to its documentation.
- Code clones live in `active_workspace/` and are never committed to the library.
- Substantial work is recorded in `workspace_knowledge/`, not lost when it ends.
- Shared knowledge is reusable without duplication, and added only when genuinely reusable.
- Templates help with recurring documents without becoming paperwork.
- Agents find relevant context without loading every file.
- Sensitive information stays out.
- Changes reach `staging` only through reviewed pull requests from library branches, and
  `main` only through a developer's delivery from `staging`.
- The structure can grow without a redesign.
