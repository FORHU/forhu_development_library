---
title: Cross-Repository Contract Verification
status: active
updated: 2026-12-20
created_by: rmValdez
updated_by: []
---

# Cross-Repository Contract Verification

How to check what another repository really does (its API contract, schema, business rules or shared types) before relying on it, reporting it, or building against it.

- **Who reads it:** developers and AI coding assistants whose work or review depends on another repository's behavior.
- **Why:** a local clone stays on whatever branch was last used. Reading it as the contract gives confident, wrong answers, such as proposing work that has already been merged.

## Rules

1. **Choose the authoritative ref.** Pick it by the question, and say which one you used:

   | Question | Ref |
   |---|---|
   | What will my task integrate with? | The integration branch, normally `origin/staging` |
   | What is released? | The release branch, normally `origin/main`. It is not necessarily what is deployed |
   | What is running in an environment? | The commit or version deployed there, confirmed from the deployment record or the running service |
   | What will an unmerged change do? | That pull request's head commit, reported as **not merged** |

   The other repository's own instructions win if they name different branches. When investigating runtime behavior, verify the deployed commit or version; never infer it from a branch. If it can't be confirmed, say so.
2. **Fetch first.** Run `git fetch` and confirm it succeeded. An `origin/...` ref is only as fresh as the last successful fetch.
3. **Read from the ref, not the working folder.** Use `git show <ref>:<path>` and `git grep <pattern> <ref>`. Don't switch, pull or reset a clone to do it; it may hold someone's work.
4. **Identify the source.** Every finding states the repository, branch and exact commit. If the branch moves before you act on the finding, check again.
5. **Keep local changes apart.** Uncommitted, unpushed or unmerged code is never the contract. If it matters, report it separately and label it.
6. **Say when you could not verify.** If the remote can't be reached (network, sandbox or credentials), report that, the local commit you read and, if known, when it was last fetched. Mark the finding **Unverified**. Don't propose, close or implement work because of it until it has been verified.
7. **Settle conflicts with evidence.** When two findings disagree, compare their commits first, then check the authoritative ref again. Neither is assumed right.

## Commands

```bash
git -C active_workspace/<repo> fetch origin
git -C active_workspace/<repo> log -1 --format='%H %cI %s' origin/staging
git -C active_workspace/<repo> grep -n "<pattern>" origin/staging -- <path>
git -C active_workspace/<repo> show origin/staging:<path>
```

In Git Bash on Windows, prefix `git show <ref>:<path>` with `MSYS_NO_PATHCONV=1` if it fails with "ambiguous argument"; the shell can rewrite the colon.

## Reporting format

```text
Source:  <owner>/<repo> <branch> @ <commit>
Fetched: <date and time>, or "Unverified: <why the remote was unavailable>"
Finding: <what the code does> (<path>:<line>)
Local-only differences: <none, or what they are>
```
