---
title: Codex — finish the open defect fixes on the FoxPassport board
status: active     # active until every issue below is merged or handed back, then archived
updated: 2026-12-14
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez     # worked by Codex; see ide-work-split.md
agent: Codex
pr_mode: manual # Owner holds all pushes and merges until explicit instruction
---

# Codex — finish the open defect fixes on the FoxPassport board

## Status and resume point

- **State:** in progress. API #702 and Web #552/#553 merged to `staging`; their issues are closed and `Dev - Done`. API #707/#716 remain open draft PRs.
- **Owner instruction, 2026-12-14:** Controlled checkpointing and PR preparation approved. Never merge or deploy. Keep #707 and #716 incomplete and in draft PRs until their full-suite failures are resolved.
- **Next action:** Before any review or merge of #707/#716, repeat the local full-suite comparison against `staging` in an environment with the API test database available; keep both PRs as drafts. Wait for the owner to refresh the #531 Citizen session and decide the D9 waitlist policies. No production release or deployment is approved.
- **Done so far:** API #702 merged as [api#768](https://github.com/FORHU/fox-passport-republic-api/pull/768), staging merge `08d57c71`; post-merge CI passed migration, lint, architecture/RBAC validation, build, and 349 test files (4,480 passed, 18 skipped). Its issue is closed (`Dev - Done`). API #707: settlement focus 22 passed/build passed, isolated match-request cases 2 passed; commit `479b56fb`, draft PR [api#769](https://github.com/FORHU/fox-passport-republic-api/pull/769), local full suite had 3 failures plus hook timeouts; PR CI passes. Failure triage: the recorded match-request tests are outside the PR diff and passed in isolation; this suggests load/database contention, but no local staging-baseline comparison has been completed. API #716: focus 8 passed/build passed and isolated brute-force cases 2 passed; commit `cdf80913`, draft PR [api#770](https://github.com/FORHU/fox-passport-republic-api/pull/770), local full suite had 2 failures and a bidding cleanup hook timeout; PR CI passes. Failure triage: the brute-force failures are outside the PR diff and passed in isolation; the bidding cleanup hook timeout appears unrelated but was not isolated. Resource contention is plausible but not confirmed against a local staging baseline. Current local re-run is blocked because Docker access is denied and the test database is unavailable. Both draft PRs remain open and untouched. Web #552 merged as [app#561](https://github.com/FORHU/fox-passport-republic-app/pull/561), staging merge `29009409`; post-merge Web CI passed (275 test files, 1,989 tests); issue closed (`Dev - Done`). Web #553 merged as [app#562](https://github.com/FORHU/fox-passport-republic-app/pull/562), staging merge `b6c69062`; same combined Web CI passed; issue closed (`Dev - Done`). API #484 was not reproduced in 39 isolated checks; Web #557 passed four public dev checks. Web #531 has 13 passing local tests and waits for refreshed session confirmation. The overall waitlist remains partially implemented.
- **Issues:** [api#702](https://github.com/FORHU/fox-passport-republic-api/issues/702) and [app#552](https://github.com/FORHU/fox-passport-republic-app/issues/552), [app#553](https://github.com/FORHU/fox-passport-republic-app/issues/553) are closed (merged to staging, `Dev - Done`). Waitlist follow-ups remain open To-Do: [api#752](https://github.com/FORHU/fox-passport-republic-api/issues/752), [app#559](https://github.com/FORHU/fox-passport-republic-app/issues/559), [api#753](https://github.com/FORHU/fox-passport-republic-api/issues/753), [api#754](https://github.com/FORHU/fox-passport-republic-api/issues/754), [api#755](https://github.com/FORHU/fox-passport-republic-api/issues/755), [api#751](https://github.com/FORHU/fox-passport-republic-api/issues/751), [mobile#656](https://github.com/FORHU/fox-passport-republic-mobile/issues/656), [app#560](https://github.com/FORHU/fox-passport-republic-app/issues/560).
- **Blockers:** Product rules for later waitlist phases remain open under [D9](../../owner-decisions-and-actions.md).
- **Last verified:** 2026-12-14. All eight waitlist follow-ups are sub-issues of app#552, assigned to rmValdez on project 29 in To-Do; their descriptions record dependencies. Parent app#552 now states the approved Phase 1 scope. All five code PRs' GitHub CI checks pass; #707 and #716 still have local full-suite failures.

## Who you are and what you own

You are **Codex**, the third agent on FoxPassport, next to Claude Code (VS Code). Antigravity is no longer used (owner, 2026-12-14). Your column in [ide-work-split.md](ide-work-split.md) lists what you own: the queue below, nothing else. Board: FORHU project 29, https://github.com/orgs/FORHU/projects/29.

## Rules (read before any change)

1. **Library rules:** follow `AGENTS.md` at the library root. Skills live in `.claude/skills/<name>/SKILL.md`. Read them as procedures, especially `start-task`, `code-reviewer` and `checkpoint`.
2. **Repo rules:** before editing a repo, read its `AGENTS.md` (or `CLAUDE.md` only if `AGENTS.md` is absent). Its build, lint, typecheck and test commands are the gate.
3. **Your own worktrees only:** create `active_workspace/_wt-cdx-<slug>` from `origin/staging` with `git -C active_workspace/<repo> worktree add ../_wt-cdx-<slug> -b <branch> origin/staging`. Never switch branches in the shared clones `active_workspace/<repo>/`. Never touch `_wt-*` (Claude Code) or `_wt-agy-*` (Antigravity) worktrees, their branches or their task records.
4. **Database:** never run the API from `active_workspace/fox-passport-republic-api`, whose `.env` points at the shared dev database. For integration tests use the repo's test setup or a database you create for yourself (for example `foxpassport_cdx` in your own Docker container). Don't use `foxpassport_e2e`, which belongs to Claude Code's release-validation audit.
5. **Branches and PRs:** one issue, one branch (`fix/<issue>-<slug>`), one PR to `staging` with `Closes #<num>`. Push and open the PR once the repo's checks pass locally. **Never merge**, never push to `staging`, `main` or `master`, never delete branches, never force-push. Commits show only the human author: no AI co-author trailer, no "generated with" line.
6. **Surgical fixes:** fix the defect the issue describes with the simplest change, and add a regression test. No redesigns, no new features, no drive-by refactors. If the right fix needs a product decision, stop that issue and write the question here under **Questions for the owner**.
7. **Verify first:** reproduce or confirm each issue on current `staging` before fixing it. If it's already fixed, say so in an issue comment with the evidence and move on; don't close it yourself.
8. **Secrets:** never print or commit `.env` values, seed passwords or keys.
9. **Board:** add each issue you work to project 29 if it isn't there, and set its status (`In progress` while working, `Dev - Done` once its PR is open and green). Report CI with `gh pr checks <num>`: pass, fail, or `N/A (no CI)`.
10. **Records:** after each issue, update your row in the [release tracker](../../release-tracker.md) (status, PR, verification) and the resume point above and add a line to `report_summary/rmValdez/2026-12-13.md` (or today's date) under a **Codex** heading, keeping the other agents' sections. Commit library docs only on `docs/rmValdez-foxpassport-workspace` after fetching and merging `origin/staging`; never force-push.

## Queue, in order

| # | Issue | Severity | What to fix |
|---|---|---|---|
| 1 | api#702 | High (money) | **Simple v1 (owner, 2026-12-14: don't over-engineer):** when a completed Service/Gear item booking is refunded, a payout **not yet transferred** is cancelled or put on hold (the existing payout-hold mechanism); one **already transferred** is recorded as an amount the supplier owes, for an admin to handle by hand. No Stripe transfer reversals, no new screens. Unit tests for those two cases and for a repeated refund. The issue's longer checklist (insufficient balance, sandbox reversals) is follow-up, not this fix. |
| 2 | api#707 | Medium | Send the booking-confirmed notifications and email when the Stripe webhook confirms a paid booking, not only on `POST /bookings/:id/confirm`. Make it idempotent: a booking confirmed by both paths notifies once. |
| 3 | api#716 | Low | `GET /payouts/me?page=-1` and follow lists for an unknown user must return 400/404, not 500. Validate the input. |
| 4 | api#484 | Check first | Venue creation upload failure seen on `main` in November. Confirm whether it still happens on `staging`; fix only if it reproduces. |
| 5 | app#552 | Medium | Phase 1 approved 2026-12-14. Join, leave and check membership per template with loading, empty, success and error states. No unsupported requests or simulated claims. |
| 7 | app#557 | Check first | Login form on dev has no `method`/`action` without JavaScript, and 4 Playwright login checks fail. Find whether it's a real defect or a test expectation; fix whichever is wrong. Don't sign in on dev. |
| 8 | app#553 | Low | `/categories` calls `/venues/category/:slug`, which doesn't exist. Use the existing venue list filter. |
| 11 | app#531 (closed) | Check only | Moved from Antigravity by the owner on 2026-12-14: [sync-account-error-handling](../../repositories/fox-passport-republic-app/tasks/rmValdez/sync-account-error-handling.md). The fix (PR app#532) is merged and released. On `dev.foxpassport.com`, check that Sync Account shows a clear error toast on failure and keeps the signed-in user on success. Use your own test account; never change other users' data. Record pass or fail in that task; if it passes, set it to `archived`. |

**Trimmed (owner, 2026-12-14: only what the release needs):**
- app#550 dropped: web PR #551 already fixes it and is held by the owner.
- Later, not now: app#555 (accessibility labels), partners-app#12 (Partners app is paused), and the report on mobile issues #148–#259.

## Not yours

Leave these alone even if they look fixable:

- **Waiting on outside setup:** api#737 (private bucket), api#738 (Stripe Connect), mobile#44, #518, #650, #59, #61.
- **Features, epics and decisions:** api#355–#361, #568, #572–#576, #701, #724, #725, #532, #549; partners-app #1, #3–#6, #9.
- **Other people's issues:** anything assigned to eyyannnn, Justieean, yzaBellaSP, probablyFelix, EddaCelis or MisterMathCake (including api#536).
- **Mobile redesign:** Paul owns it. No mobile UI changes.
- **Claude Code's work:** the release-validation audit (`foxpassport-local-qa-security-audit`), its worktrees `_wt-e2e-api` and `_wt-e2e-web`, and the `foxpassport_e2e` database.

## Questions for the owner

See [D9](../../owner-decisions-and-actions.md) for pending waitlist policies. FIFO is proposed only.

## Log

- 2026-12-14: [API #484](https://github.com/FORHU/fox-passport-republic-api/issues/484#issuecomment-7687044549) did not reproduce on isolated staging 273daf3. The 39 checks covered uploads, rejection cases, stored WebP and venue association. No code change.

- 2026-12-14: [Web #557](https://github.com/FORHU/fox-passport-republic-app/issues/557#issuecomment-7686933974) passed four public checks on dev. No change needed. Web #531 passed 13 local tests and remains pending live verification.

- 2026-12-13: Task created by the owner (via Claude Code) and assigned to Codex.
