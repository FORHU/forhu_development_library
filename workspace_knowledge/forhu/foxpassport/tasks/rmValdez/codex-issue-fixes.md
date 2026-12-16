---
title: Codex — finish the open defect fixes on the FoxPassport board
status: in progress     # Codex: your queue; start at the first item not done (items 12–14 are new)
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez     # worked by Codex; see ide-work-split.md
agent: Codex
pr_mode: manual # Owner holds all pushes and merges until explicit instruction
---

# Codex — finish the open defect fixes on the FoxPassport board

## Status and resume point

- **Checkpoint (Codex, 2026-12-15): api#751 local implementation verified.** Branch `fix/751-waitlist-safeguards`, worktree `_wt-cdx-751-waitlist-safeguards`, based on latest `origin/staging` `cab46a29`. Repeat joins return the existing row; concurrent joins rely on the database unique key and re-read the winning row; leave queries remain owner-scoped and repeated deletes are harmless. Added regression coverage for spoofed user IDs, cross-account leave, retries, concurrent joins and repeated leave. No schema change.
  - Focused waitlist tests: 16/16 passed. Full API suite: 353 files, 4,522 passed (this run preceded a type-only narrowing adjustment); after that adjustment, the build and focused suite passed again. `validate` passed; `validate:rbac` found no banned guards (existing unguarded-route warnings remain); lint had 0 errors and 6 pre-existing warnings in `venue.controller.ts`; Prettier and `git diff --check` passed.
  - Published with owner authorization as [API PR #779](https://github.com/FORHU/fox-passport-republic-api/pull/779), commit `8fb4d93f`, targeting `staging` and closing #751. CI, preview comments and deployment passed; PR remains open and unmerged.
- **Checkpoint (Codex, 2026-12-15): api#752 local implementation verified.** Branch `feat/752-waitlist-list`, worktree `_wt-cdx-752-waitlist-list`, based on latest `origin/staging` `cab46a29`. Added authenticated `GET /api/v1/waitlist/me`, scoped to the session Citizen. Contract for the dependent dashboard: `200 { success: true, data: [...] }`; each item has `id`, `templateId`, `createdAt`, and `template` with `id`, `name`, `description`, `category`, `targetCity`, `targetState`, `targetCountry`, `images: [{ id, url, name, type }]` (first public image only), and `place: { id, name, city, state, country, archivedAt } | null`. Entries are ordered newest first. Empty membership returns `data: []`; removed rows are absent. No account ID, queue position, capacity or claim fields are returned; no schema change.
  - Focused waitlist tests: 16/16 passed. Full API suite: 353 files, 4,522 passed. `validate`, `validate:rbac`, build, lint (0 errors; 6 pre-existing warnings in `venue.controller.ts`), Prettier and `git diff --check` passed. The new ownership-scoped route is recorded in the RBAC allow-list.
  - Published with owner authorization as [API PR #780](https://github.com/FORHU/fox-passport-republic-api/pull/780), commit `c0e99652`, targeting `staging` and closing #752. CI, preview comments and deployment passed; PR remains open and unmerged.
- **Checkpoint (Codex, 2026-12-15): app#559 dashboard implemented and locally verified.** Branch `feat/559-personal-waitlist-dashboard`, worktree `_wt-cdx-559-waitlist-dashboard`, based on `origin/staging` `c046d88d`; commit `c8f03749`. The page lists memberships for the signed-in Citizen with loading, empty, success and retryable error states, package links/details, and leave controls. Queries are account-scoped; join/leave invalidates membership and per-template status. No claim actions were added. Architecture validation, type-check, changed-file ESLint and 10 focused tests passed; full lint passed with 0 errors and 85 repo-wide warnings. [App PR #569](https://github.com/FORHU/fox-passport-republic-app/pull/569) targets `staging`, closes #559, and remains open with all CI checks passed.
- **State:** in progress. All 20 previously open PRs targeting `staging` across API, Web and Mobile have merged, including API #769/#770 and Mobile #655/#658. Final staging CI passed in all three repositories. Staging-to-main review PRs [API #776](https://github.com/FORHU/fox-passport-republic-api/pull/776), [Web #567](https://github.com/FORHU/fox-passport-republic-app/pull/567), and [Mobile #666](https://github.com/FORHU/fox-passport-republic-mobile/pull/666) are open and all PR checks passed; they remain unmerged. Web #531 live verification still awaits the owner's refreshed Citizen session.
- **Owner instruction, 2026-12-14:** Owner authorized all open PRs into `staging`, including drafts and Claude-owned PRs, then authorized opening staging-to-main PRs after checks. Main PRs must remain unmerged; no production deployment. Claude worktrees were left untouched. Waitlist policy decisions remain open; later lifecycle work is not authorized. This supersedes the earlier instruction below to keep #769/#770 as drafts.
- **Owner instruction, 2026-12-15:** the waitlist follow-ups that don't depend on D9 are authorized: queue items 12–14 (api#751, api#752, app#559). The later phases (api#753, api#754, api#755) and app#560/mobile#656 stay unauthorized until D9 is decided.
- **Next action:** All three staging PRs have passing checks. Await the owner merge decision; do not merge. Keep API PRs [#779](https://github.com/FORHU/fox-passport-republic-api/pull/779) and [#780](https://github.com/FORHU/fox-passport-republic-api/pull/780) and app PR [#569](https://github.com/FORHU/fox-passport-republic-app/pull/569) open for the owner merge decision; do not merge. Web #531 live verification still awaits the refreshed Citizen session. The staging-to-main PRs were merged by Claude Code on 2026-12-15 under owner instruction.
- **Working branches:** Library branch `docs/rmValdez-foxpassport-workspace` holds the task, report and tracker updates for queue items 12–14. API branch `fix/751-waitlist-safeguards` (`_wt-cdx-751-waitlist-safeguards`) is pushed at `8fb4d93f` with PR #779; API branch `feat/752-waitlist-list` (`_wt-cdx-752-waitlist-list`) is pushed at `c0e99652` with PR #780; app branch `feat/559-personal-waitlist-dashboard` (`_wt-cdx-559-waitlist-dashboard`) is pushed at `c8f03749` with PR #569. All target `staging`, remain open and unmerged. Shared API/Web/Mobile clones were not switched or cleaned.
- **Done so far:** All 20 earlier staging PRs across API, Web and Mobile merged under owner authorization. Waitlist items 12–14 are implemented and submitted as staging PRs; all checks passed for PRs #779, #780 and #569. The overall waitlist remains partially implemented. Web #531 live verification still awaits the refreshed Citizen session. API #484 was not reproduced in 39 isolated checks; Web #557 passed four public dev checks.
- **Issues:** [api#702](https://github.com/FORHU/fox-passport-republic-api/issues/702), [api#707](https://github.com/FORHU/fox-passport-republic-api/issues/707), [api#716](https://github.com/FORHU/fox-passport-republic-api/issues/716), [app#552](https://github.com/FORHU/fox-passport-republic-app/issues/552), and [app#553](https://github.com/FORHU/fox-passport-republic-app/issues/553) are closed. Waitlist issues #751, #752 and #559 are In progress with open PRs #779, #780 and #569; #753, #754, #755, mobile#656 and app#560 remain To-Do.
- **Blockers:** Product rules for later waitlist phases remain open under [D9](../../owner-decisions-and-actions.md).
- **Latest checkpoint evidence:** 2026-12-15: API PRs [#779](https://github.com/FORHU/fox-passport-republic-api/pull/779) and [#780](https://github.com/FORHU/fox-passport-republic-api/pull/780) target staging; lint/build/test, preview comments and deployments passed. App PR [#569](https://github.com/FORHU/fox-passport-republic-app/pull/569) targets staging; local architecture, lint, type-check and focused tests passed, with CI passed. No waitlist PR was merged. Earlier API #769/#770, Web and Mobile staging CI passed; staging-to-main PRs were merged by Claude Code on the 2026-12-15 owner instruction. Phase 1 remains approved and the overall waitlist is partially implemented.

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
| 12 | api#751 | Medium (security) | Authorized 2026-12-15. Waitlist safeguards for the **Phase 1 operations only** (join, leave, check membership): the Citizen comes from the session and every operation checks ownership; one active entry per Citizen and template, enforced in the database (unique constraint or equivalent), not only in code; a repeated or concurrent join returns the existing entry or a clean 409, never a duplicate or a 500; leaving twice is harmless. Tests: cross-account attempts, retries, concurrent joins. Claims and capacity belong to api#754/#755 (D9): not now. |
| 13 | api#752 | Medium | Authorized 2026-12-15. `GET` endpoint for the signed-in Citizen's **active** waitlist entries, with enough package information for the dashboard (reuse existing package fields; no new data). Citizen taken from the session, never a parameter. Tests: signed out (401), account isolation, empty list, removed entries excluded. Document the response contract in the PR so app#559 can build against it. Apply api#751's checks. |
| 14 | app#559 | Medium | Authorized 2026-12-15. Depends on api#752 (start once its PR is open, build against its contract). Personal Citizen waitlist dashboard: loading, empty, success and recoverable error states; refresh after join and leave; clear stale data when the account changes; no claim buttons or anything Phase 1 doesn't support. Follow existing web patterns and components. |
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
