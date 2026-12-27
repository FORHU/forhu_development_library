---
title: FoxPassport worktree and lock audit, 2026-12-27
status: active
created_by: rmValdez
updated_by: [rmValdez]
agent: Claude (at rmValdez's request)
---

# Worktree and lock audit, 2026-12-27

Read-only audit of every `active_workspace/_wt-*` entry: 57 at the library level and 6 nested inside clones. Each was checked against its repository, branch, HEAD, dirty state, unpushed commits, GitHub PR state and task locks. **Nothing was deleted, reset or cleaned.**

## Locks

| Lock | Action | Evidence |
|---|---|---|
| Codex `fox-passport-republic-mobile#768` / `#770` | Handed off to Claude, then released, under rmValdez's authorization | PR #768 merged 2026-12-23 08:04 UTC and #770 merged 08:06 UTC. The recorded paths `active_workspace/_wt-cdx-qa-pr-76{8,70}` do not exist; the real worktrees are nested in `fox-passport-republic-mobile/active_workspace/`. Both are clean, detached, and their HEADs (`990ba098`, `eec21966`) are on remote branches. No local `qa/codex-pr-*` branch exists. |
| 12 Claude locks (api#856, app#620, app#621, api#572, api#821, api#839, api#850, app#555, app#615, app#618, mobile#656, mobile#741) | Released by Claude after verified completion | Each worktree is clean with 0 unpushed commits, and its PR is MERGED (#861, #622, #623, #855, #853, #854, #852, #617, #616, #619, #740, #742). |

The lock inventory is now empty.

## Worktrees needing owner attention (kept)

| Worktree | State | Why kept |
|---|---|---|
| `_wt-private-passport` (api, `fix/private-passport-balance` `e7f5beb2`) | **290 uncommitted changes, no remote branch** | Unpushed work. Its owner must decide. |
| `fox-passport-republic-app/active_workspace/_wt-cdx-qa-web-606` | Detached `33eb0d5d`, 152 dirty | Codex QA evidence and runtime. Codex or the owner must decide. |
| `fox-passport-republic-mobile/active_workspace/_wt-cdx-qa-mobile-737` | Detached `0c9b7144`, 33 dirty | Codex QA. Same as above. |
| `fox-passport-republic-api/active_workspace/_wt-cdx-qa-api-841` | Detached `34f46514`, 7 dirty | Codex QA. Same as above. |
| `_wt-cdx-mob-item-cancel` (mobile, `fix/mobile-732-review-followups`) | 1 dirty file; PR #736 merged | Review the dirty file before any removal. |
| `_wt-cl-merge-791` (mobile, detached at `staging` `d7149021`) | 1 dirty file (generated l10n) | Current Mobile QA build worktree. |
| `_wt-cl-843-journey`, `_wt-cl-843-journey-web`, `_wt-e2e-fixes` | Detached; **HEAD is on no remote branch** | Commits exist only locally. |
| `_wt-cl-preview` (app, `preview/claude-wuix-01-07`) | Clean; no remote branch | Local-only branch. |
| `_wt-cl-merge-769/777/781/784/786/789` (mobile, `merge/<n>-staging`) | Clean; branch not on the remote under this name | The 12-23 merge resolutions were pushed to the PR branches and merged; local merge branches remain. |

## Redundant (clean, merged): candidates for owner-approved removal

The remaining clean worktrees on merged PR branches:

- **app:** `_wt-cl-555/605/607/608/609/610/615/618/620/621` and every `_wt-cl-wuix*`
- **api:** `_wt-cdx-837-local-isolation`, `_wt-cl-572/821/839/840/842/844/850/856`
- **mobile:** `_wt-cdx-mob-d5-supplier-withdrawal`, `_wt-cl-656/733/738`, `_wt-cl-mob-725/729/741`
- **nested Codex, detached and clean:** `_wt-cdx-qa-pr-768/769/770`

Also kept, as QA runtimes: `_wt-cl-db-setup`, `_wt-cl-evidence` and `_wt-cl-qa-api-staging` (detached and clean; the last one is the current QA API).

**Not worktrees:** `_wt-auth-form-fallback`, `_wt-foxer-score-prefix`, `_wt-policy-snapshot` and `_wt-refund-foreign-keys` are empty folders, which Git resolves to the library checkout.

Branches are never deleted (library rule). Removing a worktree directory needs the owner's go-ahead.

## `_wt-private-passport` investigated and preserved (2026-12-27 afternoon, Claude)

- The 290 "changes" aren't original work. They are an **unfinished merge** of API `staging` (`49fb7c64`) into local branch `fix/private-passport-balance`: 289 staged files from `staging`, plus one unresolved conflict in `src/modules/passport/passport.controller.ts` (raw conflict markers, no hand edits).
- The branch's only own commit, `e7f5beb2` (api#711, private Token balance), is **superseded**. api#711 is closed via api#731, which is merged and on `staging` with its own test, `tests/passport.balance-privacy.integration.test.ts`.
- Preserved anyway: `e7f5beb2` was pushed to `origin/backup/private-passport-balance-e7f5beb2`. The worktree and its merge state are untouched. Removing it is the owner's decision.

## Cleanup done (2026-12-27 night, Claude, owner-authorized)

Removed 34 clean, pushed and merged worktrees; branches kept. The private-passport backup branch was verified equal to `e7f5beb2`; that worktree is kept (290 uncommitted files). Details: [staging integration audit](staging-integration-2026-12-27.md#worktrees).
