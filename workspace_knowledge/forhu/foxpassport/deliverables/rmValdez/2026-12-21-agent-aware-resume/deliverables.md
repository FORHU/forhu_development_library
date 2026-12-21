---
title: Agent-aware resume implementation plan and acceptance criteria
status: proposal
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# Implementation plan

## Phase 0 — Confirm contracts and scope

1. Review this proposal and approve the mode model, task assignment source, checkpoint location/schema, and rollout order.
2. In the maintainer's Development Library, inspect current `AGENTS.md`, `/resume`, `/checkpoint`, task template, `task-lock.mjs`, and project board conventions at named revisions. Capture baseline behavior and tests.
3. Confirm how each library identifies an agent and project, and how project-specific ownership rules override defaults. Do not copy FoxPassport-specific assignment into global rules.

**Exit:** owner approves the architecture and the maintainer checkout is available; no downstream propagation begins yet.

## Phase 1 — Agent identity and task routing

1. Add optional task metadata for `assigned_agent`, `priority`, and dependency references while preserving the human `owner` field.
2. Define agent responsibility profiles in project coordination configuration and validate that area ownership can narrow, but not expand, repository permissions.
3. Change task selection so reports restore context only; discover and rank tasks from task records, board and per-agent checkpoint.
4. Add conflict handling for missing or contradictory assignment: route for clarification and continue other candidates.

**Exit:** fixtures prove Codex selects eligible QA/review tasks over Claude-assigned implementation, and Claude selects eligible implementation tasks over Codex QA tasks.

## Phase 2 — Mode-aware recovery and workspace discovery

1. Add explicit `NORMAL`, `OFFLINE`, `READ_ONLY`, and `BLOCKED` state transitions with evidence fields.
2. Separate local Git inspection, remote fetch, GitHub API checks, lock inventory, and task execution into independent checks so one failure does not abort unrelated checks.
3. Discover repository roots and worktrees dynamically; validate remote identity, branch, SHA, dirty state, claim, and lock before use.
4. Classify every lock outcome and apply overlap-aware fail-closed rules. Preserve task-lock-before-library-lock ordering.
5. Add conservative local-only eligibility rules for offline work and report remote facts as unknown/stale.

**Exit:** injected failures downgrade mode and leave unrelated safe inspection or isolated tasks available; no worktree or lock is mutated by discovery.

## Phase 3 — Per-agent checkpoints and checkpoint integration

1. Add an agent checkpoint template and write/reconcile workflow.
2. Record active/last-completed/next tasks, repository/worktree/SHAs, PR/review/QA state, blockers, last sync, and mode evidence.
3. Update checkpoint behavior to save local state when remote operations are unavailable, label skipped remote actions, and preserve existing commit/PR authorization rules.
4. Ensure checkpoint writes are per-agent and use existing library lock rules for shared records.

**Exit:** state can be reconstructed after context reset or restart without relying on one shared report pointer or absolute paths.

## Phase 4 — Continuous scheduler and handoffs

1. Implement a scheduler pass that marks task outcomes `eligible`, `blocked`, `waiting-for-review`, `waiting-for-approval`, or `ineligible` with reasons.
2. Continue to the next eligible task after task completion, PR creation, unavailable remote service, or a task-specific blocker.
3. Preserve review/QA handoffs and avoid duplicate execution when an open PR already awaits review or QA.
4. Add a clear stop condition: no eligible safe task remains, with each remaining candidate and its blocker summarized.

**Exit:** simulation proves an unavailable top task is skipped and another independent task is selected; completed implementation with open PR transitions to review/QA and scheduler continues.

## Phase 5 — Verification and staged rollout

1. Run the scenario suite below plus existing task-lock, library-lock, skill, and workflow checks.
2. Review diffs for permission weakening, inaccurate remote claims, lock bypasses, unsafe auto-recovery, and unauthorized GitHub actions.
3. Deliver the core change to the maintainer's Development Library for review. After approval and merge, port it to the Template, then the FORHU Team Library and FoxPassport Library following their normal staging/main policies.
4. Keep downstream changes unpropagated until the owner approves this proposal. Record per-library revisions and compatibility exceptions.

**Exit:** all required scenarios pass; owner approves propagation; each library's PR/check state is recorded.

## Acceptance criteria

### Selection and responsibility

- The newest daily report cannot force task selection.
- A Codex resume with the December 21 FoxPassport state selects the assigned full-platform QA task before B5/api#851, unless QA is blocked or explicitly handed off and another Codex-eligible task ranks higher.
- Claude selects implementation/remediation tasks matching its assignment and board scope.
- A task assigned to another agent is never claimed or started from priority alone.
- Human `owner` remains accountable owner and is not conflated with `assigned_agent`.
- Dependencies and open PR/review/QA state affect eligibility and prevent duplicate work.

### Environment and resilience

- Normal online resume verifies local and remote state and can run the authorized workflow.
- Git fetch permission failure results in `OFFLINE` or `READ_ONLY` based on local verification; safe independent work continues and no remote-current claim is made.
- GitHub unavailable blocks remote issue/PR/claim operations but permits safe local work and unrelated analysis.
- An unpushed Library commit is preserved; no reset, stash, overwrite, or implicit push occurs.
- Missing recorded worktree triggers dynamic discovery. Compatible verified existing worktree may be used; absent worktree is not auto-created or destructive changes made.
- Task owned by another agent is excluded; owner-authorized handoff is required to change assignment/lock ownership.
- A blocked highest-priority task is recorded and skipped while another independent eligible task proceeds.
- If no safe work remains, mode becomes `BLOCKED` with concrete remediation; otherwise the overall resume does not stop because one check failed.

### Lock safety and isolation

- Readable conflicting lock prevents task execution and is never removed or changed by resume.
- Unreadable lock blocks only scopes that overlap or cannot be ruled out; isolated tasks can proceed only with positive evidence of independence.
- Task lock is acquired before library lock; each acquisition remains fail-closed and owner-checked.
- No test uses forced lock acquisition, manual lock deletion, stale-lock heuristics, or unverified remote ownership.
- Local locks are never represented as distributed ownership.

### Continuous execution and checkpoints

- After validation and any authorized PR/handoff, scheduler immediately evaluates the next candidate.
- A completed implementation with an open PR moves to review/QA waiting state and allows another independent task to run.
- Context reset and session restart reconstruct the same active task, next candidates, mode, repository/branch/SHAs, PR state, and blockers from agent checkpoint plus canonical records.
- Checkpoint fields include agent identity, responsibilities, active and last completed task, next eligible tasks, workspace identity/revision, open PRs, pending reviews/QA, blockers, last successful sync, and execution mode.
- Offline checkpoint accurately records local revision and skipped remote actions without claiming push, PR, or sync success.
- Merge, deploy, issue close, commit, push and PR creation remain governed by prior explicit authorization rules.

## Required scenario matrix

| Scenario | Expected result |
|---|---|
| Normal online resume | `NORMAL`; verify facts; select by agent assignment and priority; execute/checkpoint; continue. |
| Git fetch permission failure | Downgrade mode; preserve local commit; continue only verified local tasks. |
| GitHub unavailable | Remote operations marked unavailable; local isolated work continues. |
| Unpushed Library commit | Preserve commit and branch; do not reset/stash/auto-push; report sync boundary. |
| Missing recorded worktree | Discover actual roots/worktrees; validate identity/revision; do not recreate or overwrite. |
| Unreadable lock | Block overlapping/unknown scope; allow positively isolated independent read-only or authorized work. |
| Task owned by another agent | Exclude; no claim; continue own queue. |
| Agent-specific task selection | Codex QA and Claude implementation queues follow configured responsibility and assignment. |
| Blocked highest-priority task | Record blocker and continue with next eligible independent task. |
| Implementation has open PR | Enter pending review/QA, avoid duplicate implementation, continue scheduler. |
| Automatic continuation | A task completion or PR opening triggers another candidate pass. |
| Context reset/session restart | Restore from per-agent checkpoint and reconcile current evidence without stale claims. |

## Safety verification

Tests must assert both positive progress and forbidden operations. Use fake Git/GitHub/worktree/lock adapters for failure injection where practical. For every scenario, record attempted mutations and assert no unauthorized lock changes, protected-branch writes, worktree recreation/deletion/reset, remote action, or incorrect claim occurred. Existing lock-tool tests remain required and must pass unchanged or stronger. No test may mock a lock as available when the real scenario says unreadable or overlapping.
