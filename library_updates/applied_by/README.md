# Developer Update Acknowledgments

This directory tracks explicit acknowledgments of library updates and project specifications by each developer.

## Purpose

A published library update is not considered successfully communicated until every relevant developer has been notified and has explicitly acknowledged it.

Synchronizing files via `git pull` or `/sync-library` does not constitute acknowledgment. Each developer must explicitly confirm they have reviewed the update, understand its impact on their tasks, and are aware of the canonical specification.

## Ledger Structure

Each developer has a personal acknowledgment file: `library_updates/applied_by/<github-username>.md`.

Format:
```markdown
---
developer: <github-username>
updated: YYYY-MM-DD
---

# Library Update Acknowledgments — <github-username>

| Update ID | Project | Acknowledged Date | Status |
|---|---|---|---|
| 2026-11-05-gamification-xp-coins-rollout | foxpassport | 2026-11-05 | acknowledged |
```

## How It Works

1. **Mandatory Detection:** Whenever `/resume`, `/sync-library`, or `/start-task` is invoked, the agent inspects active updates in `library_updates/` and compares them against `library_updates/applied_by/<github-username>.md` and the update file's `applied_by` front matter.
2. **Notification Banner:** If an update is unacknowledged, the agent halts task progress and displays the mandatory **NEW PROJECT UPDATE** notification banner containing the affected project, what changed, the canonical specification link, relevant GitHub issues by role, dependencies, and required actions.
3. **Explicit Confirmation:** The developer confirms they have reviewed the specification and instructions.
4. **Recording:** The agent appends the record to `library_updates/applied_by/<github-username>.md` and adds the developer's login to `applied_by` in the update file.
5. **Archiving:** Once every developer in all active project **Team** tables is listed in `applied_by`, the update creator moves the file to `library_updates/applied/`.

