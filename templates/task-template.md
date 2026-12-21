---
title: <Task title>
status: active     # active until State is done, then archived
updated: YYYY-MM-DD
created_by: <github-username>   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: <github-username>        # accountable human developer; not the agent identity
assigned_agent: <agent-name>  # optional agent assignment; update only on explicit handoff
priority: 0                    # project-configured scale; higher values rank earlier
dependencies: []              # task IDs that must be done first
# Optional, read by the resume scheduler (delete what you do not use):
# responsibilities: [<id>]      # from the project's agent-responsibilities.json
# repo: <owner>/<repo>          # must match the clone's origin; "library" when omitted
# paths: [src/feature]          # files this task may touch; the whole repository when omitted
# worktree: <path>
# branch: <branch>
# verified_sha: <commit>
# pr_mode: auto                 # auto | manual | none (none: review or QA work without commits)
# handoff_to: <agent-name>      # next agent once this one's work is validated
# handoff_responsibility: <id>
# delegated_agent: <agent-name> # or delegated_developer: <github-username>
# delegation_authorized_by: <owner>
# delegation_expires: YYYY-MM-DD
---

# <Task title>

Saved in the owner's own folder: `workspace_knowledge/<group>/<project>/tasks/<github-username>/<task>.md`
when the task spans two or more repositories, or
`workspace_knowledge/<group>/<project>/repositories/<repo-name>/tasks/<github-username>/<task>.md`
when it involves one repository only.

## Status and resume point

Kept first so resuming only needs this section. Update when pausing work or reaching a
meaningful checkpoint, not after every minor action. Keep compact (target: 300–800 tokens);
link to historical details rather than copying them.

- **State:** planned | in progress | blocked | done
- **Assigned agent:** <agent-name>; responsibility from project configuration
- **Priority / dependencies:** <project priority>; <task IDs or none>
- **Handoff:** from/to agent, authorization, PR/head SHA/checks or QA evidence; or none
- **Done so far:** each item ends with who did it and when: `(<github-username>, YYYY-MM-DD)`
- **Next steps:** ordered actions, starting with the very next action
- **Working branches:** library: `<branch>` (pull request: <link or none>); `<repo-name>`:
  `<branch>`; working tree clean or uncommitted changes
- **PR mode:** `auto` | `manual` (visibility: `ready` | `draft`; inherits from repository/project README unless overridden for this feature/issue via `/configure-pr`)
- **Issues:** `<repo-name>#<number>` (<issue URL>), board status `<option>`; or none
- **Blockers and open questions:**
- **Last verified:** YYYY-MM-DD

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

What needs to be achieved and why.

## Affected repositories

Only repositories involved in this task, registered in the project README's Repositories table.

- `<repo-name>`: responsibility in this task

## Deliverables & Architecture Reference

Every task generates a dedicated feature deliverable package via `/deliverables` (`deliverables/<developer>/YYYY-MM-DD-<name>/`):

- **Architecture:** [`architecture.md`](../../../../deliverables/<developer>/YYYY-MM-DD-<name>/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/<developer>/YYYY-MM-DD-<name>/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/<developer>/YYYY-MM-DD-<name>/diagrams.md)

## Requirements

Task-specific functional and technical requirements. Link to the project's requirement
documents instead of copying them.

- **In scope:**
- **Out of scope:**

## Acceptance criteria

Observable conditions that define completion.

## Testing requirements

Required tests, builds, and checks.

## Dependencies and open questions

External dependencies, unresolved decisions, and questions that could affect implementation.

## Implementation notes

Important task-specific implementation details across repositories. Link to existing
documentation in the repositories rather than duplicating it.

## QA outcomes

Only tests, builds, and checks actually run, with observed results: passed, failed, skipped, or
pending.

## Known limitations

Confirmed limitations or unresolved issues resulting from the work.

## Permanent documentation updated

Links to the project README, architecture, requirement, or decision documents updated by this
task. A task record is never the only record of a lasting decision or rule.
