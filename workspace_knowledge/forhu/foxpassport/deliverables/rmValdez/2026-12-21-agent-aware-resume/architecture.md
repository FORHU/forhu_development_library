---
title: Agent-aware resilient resume workflow
status: proposal
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# Agent-aware resilient resume workflow

## Decision requested

Approve the workflow design below for implementation first in the maintainer's `development_library`, then adaptation to the Development Library Template and downstream libraries. This document is a proposal; it does not change shared workflow rules or task ownership.

## Current failure analysis

The current `/resume` implementation has a serial path: identify developer, sync the Library branch, gate on library updates, select open tasks, inspect locks and recorded worktrees, then report and continue. A failed fetch or failed identity lookup has no mode transition, fallback, or partial-progress path. Task selection gives the newest report's resume pointer precedence over task eligibility. It reads only the current developer's task files and does not filter by agent responsibility or explicit agent assignment.

The December 21 report contains the generic pointer “Resume here: pricing task” and names B5/api#851 next. The same report separately records full-platform independent QA as in progress. The skill chose the pricing pointer because it is the highest-precedence task-list source; it did not consult the agent ownership map before selecting. The pricing task's `owner` is `rmValdez` and its status is active, but neither field says that Codex is assigned to implementation. The shared report and task metadata therefore overrode the FoxPassport board's role mapping, where Codex owns security and functional testing and Claude owns implementation work. No existing policy requires selecting api#851 after that classification.

Other fragility: recorded worktree names are treated as expected facts instead of discovery hints; local locks do not cover other machines, yet a local unavailable state is not distinguished from a conflict; one unreadable lock is reported without determining whether its scope is relevant; and `/checkpoint`'s task-completion behavior assumes network availability for code PRs, status updates, and integration. There is no persistent, agent-specific scheduler state.

## Design

### Inputs and authority

Use these sources in this order, keeping human ownership separate from agent assignment:

1. Repository and task safety rules (`AGENTS.md`, repo `AGENTS.md`, protected branch policy, permissions already granted).
2. Task record status, dependencies, task lock, GitHub issue/PR state when verified, and local workspace state.
3. Project agent board's area ownership and explicit claims/handoffs.
4. Task's explicit `assigned_agent` (optional at first; required for agent-specific work queues) and `owner` (human accountable person).
5. Agent responsibility profile in the project board or project README.
6. Per-agent resume checkpoint, used to restore context and evidence but never as sole authority to select a task.

If assignment and board responsibility conflict, mark the task as needing routing and select another task. Do not infer transfer from the human owner, recent activity, a report pointer, or a missing worktree.

### Agent responsibility profiles

- **Claude:** implementation, feature development, remediation, and Web-first development, limited by the project's ownership map.
- **Codex:** independent QA, code review, automated testing, actual live-application testing, security verification, and business-flow verification, limited by the project's ownership map.

Profiles are defaults for candidate matching, not permission to cross project boundaries or claim another agent's implementation task. Project board paths and exclusions remain authoritative (for example, Codex may own API and Web business logic in FoxPassport while QA stays its default queue when assigned).

### Candidate selection

Discover active tasks from task records, board claims, and the agent checkpoint. For each candidate, verify status, explicit assignment/area match, dependencies, priority, lock state, workspace availability, and whether the work is authorized. Rank eligible tasks by: required handoff/continuation already owned by this agent; explicit priority; dependency readiness; task age. A blocked high-priority task is recorded as blocked and skipped for this scheduling pass. A task assigned to another agent is never made eligible by priority.

Use the newest report for summary and links only. It must not replace candidate discovery. Keep each agent's checkpoint and resume index separate. Task records remain canonical for task detail; the board remains canonical for shared claims and responsibility mapping.

### Execution modes

| Mode | Meaning | Permitted work |
|---|---|---|
| `NORMAL` | Required local and remote facts were verified. | Full workflow within user authorization and lock policy. |
| `OFFLINE` | Remote verification failed, but local identity, ownership, lock scope, and revision are sufficient for isolated work. | Safe work on verified local revisions; no claims that remote state is current; no remote writes or operations requiring current ownership. |
| `READ_ONLY` | Local state can be inspected, but write authority, ownership, or isolation cannot be established. | Read, analyze, run non-mutating verification, prepare proposals, and queue tasks. |
| `BLOCKED` | No safe actionable work remains. | Report the exact unresolved gate and required owner/environment action. |

Mode is per environment/session and can be downgraded or upgraded after evidence changes. Fetch failure alone changes `NORMAL` to `OFFLINE`, not `BLOCKED`. GitHub unavailability blocks remote issue/PR/claim actions only. Permission failure on `.git` disallows Git writes and may force `READ_ONLY`; it does not prevent unrelated documentation analysis. Missing worktree triggers discovery and candidate substitution, never automatic recreation. An unreadable lock blocks any task whose conflict scope overlaps or cannot be ruled out.

### Dynamic workspace discovery

Enumerate known repository roots under `active_workspace`, identify Git roots, and use `git worktree list --porcelain` from each repository to discover registered worktrees. Record path, repository identity/remote, branch, HEAD SHA, status, and agent/task markers where available. Compare these to task records and lock claims.

Use a discovered worktree only when repository identity, branch/task, owner, lock, and revision compatibility agree and its status is safe for the intended operation. A stale recorded path is a hint, not authority. Never create, delete, reset, clean, or overwrite a worktree as part of discovery. If multiple compatible workspaces exist, prefer the exact claimed one; otherwise select only a clean and verified workspace with a matching task lock. Ask for authorized setup only when no existing compatible workspace can be used.

### Lock scope

Keep task locks fail-closed and acquire task lock before any library lock. Parse the lock inventory with per-lock outcomes: readable owned, readable other owner, unreadable, malformed, and stale candidate. Never repair, release, or take over another owner's lock without owner-authorized handoff. Determine scope from task/repository/path metadata; if unreadable metadata prevents proving non-overlap, treat it as potentially overlapping. Permit unrelated read-only or isolated work only when repository and path scope are positively independent. Local locks are not distributed locks; remote claims and project board visibility remain necessary when online.

### Continuous execution

After recovery, repeatedly: discover candidates; classify mode and blockers; choose the highest-ranked eligible task; verify its claim and workspace; execute; validate; checkpoint task/agent state; and, only when authorized, commit/push/open PR or hand off for review/QA. Then schedule again. Completion of a task or PR opening is a transition, not an end condition. If approval is required, record the concrete proposal and continue independent work. Stop only when the queue has no safe actionable task, all remaining tasks require owner decisions, or the user ends the session.

The loop preserves existing authorization: `/resume` alone does not grant merge, deploy, close-issue, issue-claim, commit, push, or PR permissions. Existing task-completion and checkpoint rules continue to govern those actions. Offline mode never silently converts unavailable remote verification into approval.

### Agent checkpoint

Maintain one compact checkpoint per agent in the project, for example `resume/<agent>.md`, with:

- agent identity and responsibility profile/version;
- active task, last completed task, and ranked next eligible tasks;
- repository identity, worktree path as last observed, branch, verified SHA, and dirty-state summary;
- open PRs, pending reviews, pending QA, blockers, dependencies, and required approvals;
- last successful Library and repository synchronization timestamps/revisions;
- current execution mode and evidence for that mode;
- checkpoint timestamp and links to canonical task/evidence records.

Checkpoints are recovery caches and must be reconciled against current task records, locks, boards, local Git metadata, and remote state when available. Never overwrite newer state from another agent; use per-agent files and atomic/lock-protected writes.

## Compatibility and rollout

| Library | Compatibility | Adaptation |
|---|---|---|
| Personal Development Library | High, subject to its actual ownership and repository layout. | Add generic scheduler, modes, discovery and checkpoint schema to core skills/tooling; keep user-specific role mappings in project configuration. |
| Development Library Template | High. | Propagate only after core workflow is reviewed and tested; preserve template conventions and migration notes. |
| FORHU Team Library | High with team-specific review and claims. | Retain human issue/PR conflict checks and maintainer approval; remote board visibility is required online. |
| FoxPassport Library | High, with project-specific adaptation required. | Keep the existing agent-board ownership matrix, repo/path ownership, ports, worktree conventions, and role split. Codex's independent QA task must rank ahead of Claude's B5 implementation task when eligible and assigned. |

Compatibility is a design review, not a claim that all four copies were inspected or changed. This checkout contains the FoxPassport library only; the other three implementations must be inspected by the maintainer before propagation.

## Security and failure boundaries

No mode bypasses sandbox permissions, repository rules, task locks, owner approval, or PR authorization. Unknown identity is not replaced by a guessed login for remote actions. A stale local snapshot is labeled with its exact SHA and age. If safety cannot be proven, downgrade mode and continue other independently verified tasks.
