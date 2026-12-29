---
title: Financial integrity and Foxer agreements
status: in progress
updated: 2026-12-29
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: claude
priority: 0
dependencies: []
pr_mode: auto
---

# Financial integrity and Foxer agreements

## Status and resume point

- **State:** in progress
- **Assigned agent:** Claude, owner-authorized handoff from Codex on 2026-12-29; #946 lock transferred to Claude for the existing worktree.
- **Very next action:** review [the #946 dispute PR](https://github.com/FORHU/fox-passport-republic-api/pull/991). Its full suite passed on fresh databases, 5,826 passed and 1 skipped (Claude, 2026-12-29). The earlier failures came from a worktree without `.env`: set the dummy values from `.github/workflows/ci.yml` before running. Payout holds stay blocked on #945 terms (owner, lawyer).
- **Checkpoint 2026-12-29:** API #946 worktree active_workspace/_wt-cdx-api-946-agreement-lifecycle, branch feat/946-agreement-lifecycle, commit eacb9eb0 pushed as a mid-task checkpoint. It is based on the refreshed API staging line; the dispute schema, migration, API routes/service/repository and integration tests are committed, no PR is open, and the #946 lock remains active.
- **Implemented so far:** agreement disputes can be opened by either party on a fully signed agreement, read by the Foxer or agreement managers, and resolved or dismissed by an authorized manager. State and decision history are persisted; signed-agreement and immutable-history guards are in the migration.
- **Checks:** focused agreement integration suite passed (59/59); pnpm validate passed; pnpm validate:rbac passed at the existing 173-route baseline; pnpm lint passed with 6 existing warnings in venue.controller.ts; pnpm build passed. Full API Vitest run was interrupted after a long run without a summary; full-suite status is unverified.
- **Remaining acceptance gap:** dispute-linked payout holds are not implemented. #945 has no approved transaction-to-agreement linkage or legal terms, so no payout mapping or hold policy was invented.
- **Resume:** #945 remains blocked on owner/lawyer decisions; #946 remains in progress pending full-suite verification and payout linkage; #947's deadline fix is already in staging but role-by-role journeys remain unverified; #944 needs an owner-defined endpoint scope for its server-side commercial activity gate. #737 is in progress with the fail-closed API gate; AWS remains external.
- **Release to main:** API #981, Web #641 and Mobile #828 remain open; the owner handles release, API first. Nothing from this checkpoint is merged to main or deployed.
- **Legal/security queue checkpoint (2026-12-29):** Mobile #829 is PR #830 to staging, CI passed, lock released. API #983 is PR #985 to staging; focused tests 2/2, full suite 431 files / 5,805 passed / 1 skipped / 0 failed, CI passed, lock released. API #737 is PR #986 to staging: focused HTTP/S3 tests 7/7; full suite 430 files, 5,805 passed, 1 skipped; validate/RBAC/build passed; lint has 6 existing venue warnings; CI passed and implementation lock released. AWS remains blocked; dev CloudFront HEAD for a private ID path last returned 200 on 2026-12-15. API #982 waits for approved Terms/Privacy version identifiers and canonical URLs. #946 remains active.
- **Last verified:** 2026-12-29

### Owner decisions (rmValdez, 2026-12-28)

- Investors share refunds: their part is worked out on net revenue. The owner doesn't bear it alone.
- A partial refund never cancels a whole payout, for gear, services, packages and events.
- All transactions are made in FoxPassport. The old manual refund and settlement endpoints go; admins refund through the official API and Stripe. A refund made in Stripe's dashboard is still found and reconciled.
- Every Foxer role signs an agreement with the company operating FoxPassport. Admins sign as its representatives.
- Stripe test mode only. No merge of financial PRs and no deployment without the owner's approval. Partners App deferred.

### Merged to `staging` (2026-12-29)

- **Approved by:** rmValdez ("merge everything that can be merge today even at the work of eyan and justien or paul"). This replaced the rule that money PRs wait for a person's review. **Nobody has reviewed the money changes by hand yet; that is still needed before `main`.** Nothing went to `main` or was deployed.
- **Merged:** 27 API, 4 Web and 12 Mobile PRs, including eyyannnn's (api#972, #974, #978, #979; mobile#813 to #816, #825) and Justieean's (api#959, #970, #975; mobile#817, #819, #820, #821, #823).
- **`staging` now:** API `9ad4ad62`, Web `8b6948f3`, Mobile `1c00d547`. Each is identical to the combined code tested before merging.
- **Tests on that code:** API 5,806 passed, 1 skipped, 0 failed; types, lint, architecture and RBAC checks passed. Web 2,397 passed, 1 skipped; types and build passed. CI passed on the final `staging` commit of all three repositories. Mobile 3,123 passed, 1 failed: `voice_note_cache_test.dart` (mobile#823) compares folder paths written with `/`, so it fails on Windows only; it passes in CI. `flutter analyze`: 30 info notes.
- **Conflicts resolved:** api#958 with api#978 in `admin.repository.ts` (`ecc773d8`), and api#962 in `booking.service.ts` (`02b3384b`). Both changes were kept in each.
- **#917, fixed and merged later that day** by Claude on the owner's order (locks handed over from Codex, now released): api#980 (`e6b88c84`), app#640 (`573ddb39`), mobile#827 (`f94143a6`). `staging` is now API `08e47513`, Web `c5ffb56b`, Mobile `f7d0a792`.
  - The migration is now `20261229010000_retire_organizer_role_type`. It converts the role columns on `agreements` and `agreement_templates`, and any remaining holder becomes a Provider with the specialty.
  - Second mistake fixed: a Coordinator's event kinds would have become Provider services. They have an `eventCoordinator` tag, and the test that guards this is back.
  - Tried on a database built from `staging` with an old-role account and a sent agreement: the agreement was unchanged and stayed protected.
  - Tests: API 5,802 passed, 1 skipped, 1 failed; that test was corrected and its file rerun, not the whole suite. Web 2,398 passed. Mobile 3,124 passed, 1 failed on Windows only. CI passed on all three.
- **Issues closed, `Dev - Done`:** #921, #924, #927 to #930, #934 to #940, #942, #943, #953 to #956, #964 to #966. #944 stays open: a role isn't yet activated by signing, and people who already have a role aren't asked to sign.
- **Locks:** Codex still holds the locks of the closed issues and should release them.

### Pull requests at the 2026-12-28 checkpoint, in merge order

| Order | PR | Closes | Branch | Head | CI at save |
|---|---|---|---|---|---|
| 1 | api#926 | #924 | `fix/924-admin-refund-replaced-line` | `fc9d1332` | passed |
| 2 | api#931 | #927 | `fix/927-failed-refund-reserved` | `a6cc321f` | passed |
| 3 | api#932 | #928, #929 | `fix/928-payout-deductions` | `6098faa8` | passed |
| 4 | api#933 | #930 | `fix/930-cancel-refund-lock` | `1f503120` | passed |
| 5 | api#948 | #934 | `fix/934-payout-single-send` | `f39f9b7a` | passed |
| 6 | api#952 | #937 | `fix/937-investor-net-share` | `07c7eac1` | passed |
| 7 | api#957 | #938, #955 | `fix/938-partial-external-refunds` | `90af8f42` | passed |
| 8 | api#958 | #954 | `fix/954-missing-payouts` | `f627e289` | passed |
| 9 | api#949 | part of #939 | `fix/939-retire-manual-refunds` | `000a93d0` | passed |
| 10 | api#960 | #939 | `fix/939-admin-booking-refund` | `2d780814` | passed |
| 11 | api#950 | #935, #936 | `fix/935-refund-timing` | `6a4b0bee` | passed |
| 12 | api#961 | #956 | `fix/956-sponsorship-cancel` | `a2d07270` | passed |
| 13 | api#968 | #965 | `fix/965-refund-review` | `82861ee2` | passed |
| 14 | api#962 | #953 | `fix/953-paid-during-cancel` | `cd0b0b3b` | passed |
| 15 | api#967 | #964 | `fix/964-late-payment` | `1a19ea5a` | passed |
| any | api#925 | #921 | `fix/921-replacement-search-limit` | `79b86e9e` | passed |
| any | api#951, then #963, then #969 | #942, part of #943, part of #944 | `feat/942-*`, `feat/943-*`, `feat/944-*` | `21e98783`, `ceb82298`, `c368624c` | passed, passed, passed |
| any | app#638 | part of api#943 | `feat/api-943-agreement-admin` | `de4d5802` | passed |
| after app#638 | app#639 | part of #944 | `feat/api-944-foxer-agreement` | `3df2c589` | passed |
| after app#639 | mobile#822 | part of #944 | `feat/api-944-mobile-agreement-link` | `4765243b` | passed |
| after row 13 | api#976 | #940 | `audit/940-financial-reconciliation` | `7bd85f54` | passed |
| last | api#980, app#640, mobile#827 | #917 | `fix/917-*` | `e6b88c84`, `573ddb39`, `f94143a6` | passed |
| any | app#636, mobile#818 | part of api#928 | `fix/api-928-payout-after-refunds` | `9ca47d8c`, `f0b2d98c` | passed |
| after 1 and 3 | app#637 | part of api#939 | `fix/api-939-no-manual-refunds` | `8b8c4bcd` | passed |

- Every PR in rows 1 to 15 moves money and has had AI review at most. **A person must review each before it merges.**
- Release #926 with #932, and #968 with #957, #960 and #961.
- CI first failed on #957, #958, #960 and #961: one test file needed a webhook secret CI doesn't have. Fixed in the test; all pass.

### Evidence

- Combined API integration branch test/944-local-pr-integration, f65112cd: pnpm test passed, 421 files, 5,642 passed, 1 skipped, 0 failed; current #967, #968 and #969 heads were included. pnpm build passed (Prisma generate, TypeScript and agreement-font copy; exit 0).
- Combined Web branch test/944-local-pr-integration, 552cbb00: with API_REPO_DIR pointing at combined API, pnpm test passed, 330 files, 2,398 passed, 0 failed.
- Combined Mobile branch test/944-local-pr-integration, a9cb417c: dart format --output=none --set-exit-if-changed . passed (945 files, 0 changed); flutter test passed, 3,091 tests, 0 failed. flutter analyze exited 1 on local Flutter 3.44.9 with 30 repository info diagnostics in existing files; no agreement notification-test diagnostic remains. Mobile #822 CI passed at head 4765243b.
- API #957/#958/#960/#961/#968 current CI passed after the #957 test mock fix was stacked through dependent PRs. API #969 and #976 CI passed. App #637 and Mobile #822 CI passed. App #639 reports no CI checks; the combined Web suite passed. Human reviews remain pending.
- #944 API #969, Web #639 and Mobile #822 remain open and titled as parts of #944. PDF routes return PDF bytes for Foxer and admin; role rendering covers Event Foxer, Venue Foxer, Provider Foxer and Investor; hash verification and safe unexpected-error responses are covered by API tests.
- Reviewer guide: ../../audits/financial-pr-review-guide-2026-12-28.md, Library commit 16e877c.

### Claude's check of Codex's work (2026-12-28 to 2026-12-29)

Asked for by rmValdez. Run in separate clones and databases; no Codex branch or worktree was changed. AI review, not human approval.

**Confirmed**

- None of the commits handed over on 2026-12-28 was rewritten or removed. Codex added commits on top. `staging` is unchanged (`6b213d82`) and nothing is merged.
- Codex's first combined run (API `a98ff464`: 5,635 passed, 1 skipped; Web `d7ff76f6`: 2,389 passed, 1 skipped) was repeated with the same totals. Mobile was not repeated.
- api#966: the first version (`51191976`) had a bug. A second refund of the same size as one already matched to a dashboard reversal was never taken back: the Supplier kept 600 instead of 200, with no error for an admin. `90af8f42` on api#957 fixes it. The reproduction, a three-refund case and all 21 payout and refund test files pass on it (266 tests in those files).
- Full API suite on the latest combined code (Codex's local `3f42f364`, with #957 at `90af8f42` and #969 at `c368624c`, without #980): 5,644 passed, 1 skipped, 2 failed; types pass. The 2 failures are in `milestone.integration.test.ts`: the run crossed midnight, and the test fixes "today" when it starts. Both pass when run again, and fail the same way when a midnight crossing is simulated. It is a flaw in the test, not in the app.

**To fix, in this order**

1. **Done 2026-12-29.** api#980's migration works with the agreement tables.
2. **Settled 2026-12-29.** The migration converts anyone who still holds the role, and the API still accepts `organizer` from older apps. The number of production holders is unknown.
3. **Done 2026-12-29.** `staging` has the `90af8f42` fix from api#957.
4. **Done 2026-12-29.** The combined Web run was repeated with app#639 at `3df2c589`.
5. **Agreement PDF font:** some Vietnamese letters, and Chinese, Arabic and Cyrillic, are missing, so such a name prints wrong on a signed record. Handle it or refuse with a clear message. The page layout hasn't been looked at.

Smaller: app#637 shows "Booking refund submitted to Stripe" as a success even when the whole amount failed; the failed amount only appears in the line below.

### Next steps

1. **#945 (blocked):** wait for owner/legal approval of the financial terms and default behavior that determine how signed terms govern commission, revenue share and refund liability. Do not invent them. Existing checkout and payout snapshots remain unchanged.
2. **#946 (in progress):** inspect and complete amendment, termination and dispute lifecycle requirements on the stack above #969. Amendment/renewal and termination primitives already exist in #969; dispute records and payout-hold integration need assessment. Payout holds for affected transactions depend on #945 transaction-to-agreement linkage.
3. **#947:** continue security review and full role journeys after #946; the read-only AI pass found no reproducible defect in the reviewed agreement foundation, but no tests were run and human review is still required.
4. Repeat combined API/Web/Mobile verification after #945-#947 are actionable, run Stripe test-mode journeys, and write the readiness report. App payouts requiring a real Stripe transfer remain Blocked because the test account has no PHP balance.
5. After the initiative, propose the next five issues with reasons and owners; start only approved, unowned work.

### Issues

- #944: its PRs #969, app#639 and mobile#822 are merged; role activation is still to do.
- #940 is merged (api#976) and closed. The report hasn't been run on production data.
- #966 (api#957) and the admin refund screens (app#637) are merged.
- Next: #945, #946 and #947. Each issue is assigned to rmValdez; the owner directly ordered this sequence. No decision or legal question is being treated as resolved.
- The money PRs are on `staging` and still need a person's review before `main`.

### Blockers and what wasn't tested

- Combined Mobile flutter analyze is Failed under local Flutter 3.44.9: 30 info-level diagnostics in existing repository files. No agreement notification-test diagnostic remains. The #822 CI run on the pushed head passed. Full Mobile tests passed locally.
- App payouts through real Stripe remain Blocked: the test account has no PHP balance. No payout was called passed based on database-only changes.
- Final Stripe test-mode journeys for this initiative have not been run in this combined integration checkpoint. No live mode or production account was used.
- Human review of all 15 money PRs is still pending, now before `main`.

### Questions for the owner

1. How do people who already have a Foxer role get an agreement, and what are they stopped from doing until they sign?
2. Every `[TO BE DECIDED]` in the [four forms](../../deliverables/rmValdez/2026-12-28-foxer-agreements/deliverables.md), and the required clauses and terms for Venue Foxers, Provider Foxers and investors.
3. A lawyer's review, including whether taking investors needs registration with the Philippine SEC.
4. Do preparing and countersigning need two different admins?
5. api#967 refunds a late payment in full automatically. Before, a person decided. Keep it?
6. api#968: a refund an admin rejected can now be refunded by a later cancellation. Keep it?
7. Should the platform fee on a cancelled sponsorship go back too? Today it doesn't.

### Before production

1. Deploy #926 with #932, and #968 with #957, #960 and #961.
2. Subscribe the Stripe webhook to `transfer.reversed`.
3. Run the api#940 dry run on a copy of production, and settle what it finds. The fixes don't correct old rows. Payouts from before #934 aren't sent automatically.
4. Check on dev that `req.ip` is the person's address and not the web server's, before relying on it as evidence of a signature.

### Working notes

- Test scripts: [test-scripts](../../deliverables/rmValdez/2026-12-28-foxer-agreements/test-scripts/). Set `LOGS` to a folder. `parts.sh` and `shards.sh` copy the test database for each part, and rename `.env.test.local` while they run, so don't start a second run in the same worktree. Use a new tag each time.
- Run tests from the `C:/Users/...` path with a capital C; with `c:/` some mocks don't apply and requests answer 401.
- Test databases are named `foxpassportrepublic_claude_*_test`. Docker has to run.
- Never use a bare `git stash`: worktrees share it.
- When #962/#967 meet #939/#956, `booking.service.ts` conflicts in a comment: keep `reason,`.

## Continuous prompt for Codex

```text
Run /resume in foxpassport_library, on branch docs/rmValdez-foxpassport-workspace.

You take over from Claude. Your task record is
workspace_knowledge/forhu/foxpassport/tasks/rmValdez/financial-integrity-and-agreements.md.
Read its "Status and resume point" first. The task locks are already in your name.

Work through "Next steps" in order and keep going until all of them are done. After
each task, start the next one without asking me. A PR waiting for review is not a
reason to stop. If one task is blocked, write down why and continue with the next.

For each task:
1. Check open PRs, locks and the agent board, then claim the task lock.
2. Work in a worktree on a task branch. Read that repository's AGENTS.md first.
3. Write tests that fail on the old code. Run the related suites, types, lint,
   validators and build.
4. Get a separate review pass for changes to money, permissions or signatures. Fix what it
   confirms. AI review is not human approval.
5. Open a PR to staging with "Closes #<issue>". Wait for CI and fix failures.
6. Update the issue's board status, the task record and today's report. Commit and push
   the library branch at each checkpoint.

Never:
- merge a PR, push to staging or main, or deploy without my approval;
- use Stripe outside test mode, or call a payment tested when only the database changed;
- mark something passed that you didn't run. Write down the exact blocker instead;
- decide a [TO BE DECIDED] term, a business rule or a question listed for the owner;
- delete branches, other people's work or locks, or use a bare git stash;
- work on the separate Partners application;
- add AI attribution to commits or PRs.

Ask me only for a business decision, a credential or an approval that blocks every
remaining task. Finish with the consolidated financial readiness report.
```


## Codex checkpoint (2026-12-28)

- #944 API/Web/Mobile implementation is pushed and open: API #969, Web #639 (and admin #638), Mobile #822. Local integration checks passed: API 5,635 passed / 1 skipped; Web 2,389 passed / 1 skipped + type-check/build; Mobile 3,091 passed, analyze 0 errors/warnings (32 info lints). API lint 0 errors / 6 existing warnings.
- Separate AI review passes completed for #962, #967, #968, #925, app#636 and mobile#818; these are not human approval.
- #940 is on branch audit/940-financial-reconciliation, commit 7bd85f54, PR #976 open to staging. Read-only DB report and optional test-mode Stripe comparison. Focused suites 10 passed; build/types/validators passed; lint has 6 existing warnings. AI review findings fixed and retested. No financial corrections applied. CI pending at checkpoint.
- Next: #966, then admin refund screens, then #945/#946/#947, then repeat combined checks and Stripe test-mode journeys. App payouts with real Stripe remain Blocked (test account has no PHP balance).
- Keep #940 task lock active until human PR review/handoff is recorded.


### Codex checkpoint — 2026-12-28

- **#945 blocked:** #941 states that the accepted agreement decides refund liability. The Event Foxer requirements are still proposed, other role requirements are marked [TO BE DECIDED], and the records do not define approved per-role defaults that would supersede current transaction snapshots. No policy or code was changed. Blocker comment: https://github.com/FORHU/fox-passport-republic-api/issues/945#issuecomment-8146255345. Lock remains active at branch feat/945-agreement-financial-terms, worktree active_workspace/_wt-cdx-api-945-agreement-terms.
- **#946 claimed:** issue assigned to rmValdez, Codex label applied, project status In progress, branch feat/946-agreement-lifecycle at API #969 head d7a30761, worktree active_workspace/_wt-cdx-api-946-agreement-lifecycle. This stacks above #969 so API agreement foundation is present; no implementation changes yet.
- **#947 review:** read-only adversarial AI review of authorization, concurrent acceptance/countersignature, expiry/deadline, amendment chain, DB immutability and termination settlement effects found no code-supported reproducible defect. Reviewer ran no tests. This is not human approval.


### Codex backlog checkpoint — 2026-12-28

- Next five unowned candidates, ranked by priority and current actionability:
  1. API #917 — remove retired Organizer RoleType. Owner: unassigned. Approved predecessor api#564 says Event Coordinators are Providers with event_coordinators specialty. Started investigation; blocked because current Web/Mobile staging still expose/carry organizer, so removing the API enum is unsafe until compatibility is updated or builds/routes are retired. Evidence comment: https://github.com/FORHU/fox-passport-republic-api/issues/917#issuecomment-8146500352. No code change.
  2. API #724 — pending deletion for Foxers with obligations. Owner: unassigned. DEC-005 is approved, but the issue explicitly reserves account state/finalization questions and asks for design/sign-off; leave implementation for owner decisions.
  3. Mobile #650 — verify app card payment in Stripe test mode. Owner: unassigned. Existing payment verification only; requires the matching pk_test key and Android SDK licenses. Keep within the money review gate and do not claim verified until run.
  4. API #576 — overnight stays. Owner: unassigned. Draft requirements leave inventory, pricing, cancellation and relationship to events undefined; not approved for implementation.
  5. API #356 — Outdoor Games spec. Owner: unassigned. Its deliverable includes owner decisions on rewards, anti-cheat, safety and partner participation; prepare only after those requirements are authorized.
- GitHub Project status update for #917 could not be verified: the project API returned rate-limit exceeded. Issue claim label and blocker comment succeeded.
- #917 implementation is complete across API/Web/Mobile; PRs #980/#640/#827 are open and all current CI checks passed. No merge or deployment was performed. Production account inventory remains unverified because no production database was accessed.


### #946 handoff to Claude (2026-12-29)

- Owner-authorized task-lock handoff: Claude owns `fox-passport-republic-api#946`, branch `feat/946-agreement-lifecycle`, worktree `active_workspace/_wt-cdx-api-946-agreement-lifecycle`, checkpoint `eacb9eb06f2c62a2185a52ed6db54747c6ae9ef1`. The branch is pushed; working tree was clean.
- Implemented dispute open/read/decision lifecycle, persisted decision history and immutable-history guards. Focused agreement suite previously passed 59/59; validate, RBAC, lint (6 existing venue warnings), and build passed.
- Full-suite status is **blocked/unverified**, not passed: the initial run had no accepted test database and discovered suites with zero runnable tests; retrying with a temporary test config produced 247 failed files / 183 passed, 112 failed tests / 3,302 passed / 1,959 skipped. The local `foxpassportrepublic_test` database exists but its migrations/configuration were not successfully applied. Temporary `.env.test.local` was removed. First action is to configure/migrate that isolated test database and rerun.
- No PR was opened. Dispute payout holds remain dependent on approved #945 transaction-to-agreement linkage and terms; no payout policy was invented.
