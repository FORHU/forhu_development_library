---
title: Project name
status: draft
updated: YYYY-MM-DD
created_by: <github-username>   # who created this document
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
---

# Project name

This README serves as the Layer 2 routing document (target budget: 300–800 tokens).
Keep repository links, issue tracking, and current status concise. Link to dedicated
specifications (e.g. `architecture.md`, `requirements/`) for comprehensive documentation.

## Overview

- **Purpose:**
- **Main features:**
- **Intended users:**
- **Goals and constraints:**

## Technology stack

Use verified information. Mark uncertain items as Pending. Planned items are never described as
existing functionality.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend | | |
| Backend | | |
| Database | | |
| Infrastructure | | |
| Authentication | | |
| AI services | | |

## Repositories

This table is the project's repository registry. One row per repository; register only
verified names and URLs. Clones live in `active_workspace/<repository>/`.

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| | | | |

## Issue tracking

The GitHub Project board where this project's issues are tracked, used by `/create-issue`,
`/start-task`, and checkpoints. `Pending` until confirmed with the developer; `None` if the
project has no board.

- **Board:** `<owner>` project `<number>`, <board URL>
- **Status mapping** (the board's own option names): planned → `<option>`; in progress →
  `<option>`; done → `<option>`. Other options (such as QA states) are set by people, not
  agents.
- **Default repository for new issues:** `<repo-name>`, or the repository the work belongs to
- **Per-repository boards** (only if a repository also keeps its own open board): `<repo-name>`
  → `<owner>` project `<number>`. A board can link many repositories, and a repository can be
  on many boards; closed boards are not listed.

## Architecture summary

The main components, their responsibilities, and how they interact. Link to detailed
architecture documentation when needed.

## Constraints and conventions

Lasting project rules: authentication, permissions, API conventions, database requirements,
deployment, testing. Link to detailed specifications instead of duplicating them.

- **PR mode:** `auto` | `manual` (visibility: `ready` | `draft`) — controls whether verified `done` tasks automatically open code PRs to `staging` at `/checkpoint` (`auto`) or wait for an explicit `/commit-pr-workspace` request (`manual`). Overridable per repository or per feature/issue task via `/configure-pr`.

## Team

Everyone who works on this project, added by their agent the first time they start a session
here (`AGENTS.md` step 10). The GitHub login is what `created_by`, `updated_by`, and `owner`
use; the name and role come from the developer, never guessed from the login.

| GitHub login | Name | Role | Since |
|---|---|---|---|
| | | | |

## Related references

Include only relevant links; omit empty entries.

- Shared knowledge:
- Related projects:
- Requirements:
- Decisions:
- Tasks:

## Current status

Keep concise; update when the project's state materially changes.

- **Status:** active | paused | blocked | completed
- **Blockers:**
- **Current priorities:**
