---
title: <repo-name>
status: active     # active | archived
updated: YYYY-MM-DD
created_by: <github-username>   # who created this document
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
---

# <repo-name>

Saved as `workspace_knowledge/<group>/<project>/repositories/<repo-name>/README.md`. What an agent needs
before working in this repository, beyond its own instruction files. Verified facts only;
everything else is Pending. Work spanning several repositories is documented at the project
level, not here.

## Role

- **URL:** <verified remote URL> (also in the project README's Repositories table)
- **Responsibility:** what this repository owns in the project
- **Depends on:** other registered repositories it calls or shares data with

## Setup and commands

The commands this repository defines (from its own instructions and package metadata), never
assumed: install, run, test, lint, build, and validate.

## Branch and pull request rules

From the repository's own `AGENTS.md` or `CLAUDE.md`: where task branches start, which branch
pull requests target, who approves, and what a merge deploys.

- **PR mode:** `auto` | `manual` (visibility: `ready` | `draft`; inherits from project README unless overridden via `/configure-pr`)

## Quirks and gotchas

Verified discoveries that prevent rediscovery or errors. Link to the repository's own docs
when they already explain it.

## Where its own docs live

Paths in the repository (relative to its root) for its instructions, architecture, decisions,
and open work. Outdated ones are marked as such, with the current source.

## Current state

Default and integration branches, open pull requests worth knowing, and anything blocked.
Updated when it materially changes.

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
