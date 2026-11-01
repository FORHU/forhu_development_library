---
name: commit-merge-library
description: Integrates library documentation into staging right now, before a task is done - runs the checkpoint skill with its full library integration forced (commit, push, PR to staging, safe conflict resolution, CI gate, and auto-merge in project copies; core library PRs stay manual). Use when the user runs /commit-merge-library or wants library docs on staging without waiting for task completion.
---

# Commit and Merge Library

Usage: `/commit-merge-library` or `/commit-merge-library "<commit-message>"`.

A shortcut, not a separate procedure: run the [checkpoint skill](../checkpoint/SKILL.md) as if
the user had said "checkpoint and merge", so its step 8 runs all of Steps 1–10 even though no
task completed. Every checkpoint safeguard applies: the diff review, the creator check for
moved or deleted documents, the conflict policy, the CI gate, and no auto-merge in core
library copies (`development_library`, `development_library_template`). A given commit message
replaces the checkpoint's summary message.

Library only: code repositories in `active_workspace/` are never committed by this shortcut
(use [commit-pr-workspace](../commit-pr-workspace/SKILL.md)).
