---
name: code-reviewer
description: Expert code review and quality auditor - inspects task branch diffs before checkpoints, checks for edge cases, error handling, performance regressions, security smells, test coverage, and adherence to repository coding conventions. Use when the user runs /code-reviewer [repo], or asks for a code review before committing.
---

# Code Reviewer

Usage: `/code-reviewer [repo-name]`.
If `[repo-name]` is omitted, it reviews all registered repositories in `active_workspace/` that have uncommitted changes or branch commits ahead of their base branch (usually `staging`).
Nothing is committed or pushed here.

## Review Steps

1. **Inspect the Diff**:
   - Run `git -C active_workspace/<repo> status -sb` and `git -C active_workspace/<repo> diff origin/<base>` (or uncommitted diff if no commits yet).
   - Read the repository's instructions (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`) to verify project-specific conventions.

2. **Evaluate Quality Dimensions**:
   - **Logic & Correctness:** Are there off-by-one errors, null/undefined reference risks, or unhandled promise rejections?
   - **Error Handling:** Are errors caught gracefully with clear, actionable error messages instead of failing silently?
   - **Minimal Change Principle:** Does the diff only touch what is necessary for the task? Flag any gratuitous reformatting or unrelated refactoring.
   - **Security Smells:** Check for SQL injection risks, unescaped user inputs, exposed secrets, or missing authentication/authorization checks.
   - **Performance:** Check for unintended N+1 queries, unindexed database lookups, memory leaks, or missing memoization/debouncing.
   - **Test Coverage:** Are unit/integration tests added or updated to cover the new logic and edge cases?

3. **Output Format**:
   Deliver a structured review report:
   - **Summary:** Quick pass/warn/block assessment.
   - **Blockers (Must Fix):** Critical bugs, security risks, broken types, or failing checks.
   - **Suggestions (Should Fix):** Code readability, minor performance improvements, or documentation gaps.
   - **Questions / Assumptions:** Anything unclear that needs developer confirmation.

