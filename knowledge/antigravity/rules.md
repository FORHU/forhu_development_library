---
title: Antigravity - Workspace Rules
status: active
updated: 2026-10-28
---

# Workspace Rules

Rules are guidelines and constraints that the agent must follow when operating
within specific directories. They are useful for enforcing coding styles, API
usage restrictions, or safety protocols.

## Rule Locations

The system automatically discovers and applies rules from the following
locations:

*   **Directory-Based Rules (`GEMINI.md` / `AGENTS.md`)**: Placed directly in
    any directory. The system walks up from the current working directory to the
    repository root and loads these files. They apply to the directory they
    reside in and all its subdirectories.

## Rule Format

Rules are written in Markdown. Standalone `GEMINI.md` / `AGENTS.md` files do not
support frontmatter and are always active for their directory scope.

## Rule Merging and Deduplication

*   Rules are automatically deduplicated. Even if a rule is discovered via
    multiple paths (e.g., inherited from parent directories), it is only applied
    once per conversation.
*   If a rule is defined in a plugin, it is loaded when the plugin is enabled.

## Multi-Agent Consistency (Claude Code, Codex, Antigravity)

*   All agents operating in this library share the same canonical root rules in `AGENTS.md` (imported by `CLAUDE.md` via `@AGENTS.md`).
*   Before creating a worktree or editing code, Antigravity must follow the same **Claim-Before-Code** sequence as Claude Code and Codex (`node tools/task-lock.mjs claim`, worktree/PR collision check, remote GitHub visibility when online, and explicit owner-authorized handoff for stale locks). Local locks live in `<library-root>/active_workspace/.locks/` and are not cross-computer distributed locks.
*   When agents share one library checkout, Antigravity also wraps every library Git write and shared-file edit in `node tools/task-lock.mjs run --library ... -- <command>` (fail-closed; never a hand-chained `claim && ...`, never deleting a lock file), stages only its own paths (`verify-staged`), and follows the lock order in `AGENTS.md` (task locks first, then the library lock).
