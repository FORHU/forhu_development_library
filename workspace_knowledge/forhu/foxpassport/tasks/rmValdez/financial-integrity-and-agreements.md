---
title: Financial integrity and Foxer agreements
status: in progress
updated: 2026-12-28
created_by: rmValdez
updated_by: []
owner: rmValdez
assigned_agent: codex
priority: 0
dependencies: []
pr_mode: auto
---

# Financial integrity and Foxer agreements

## Status and resume point

- **State:** in progress
- **Assigned agent:** codex, from claude, authorized by rmValdez on 2026-12-28 ("we will run checkpoint and let codex continue the tasks"). All task locks below were transferred.
- **Very next action:** read CI on api#957, #968 and #969, then build the Foxer's acceptance screen (step 1 below).
- **Working trees:** every worktree is clean and pushed. No code is uncommitted.
- **PR mode:** `auto`; open PRs to `staging`, never merge.
- **Last verified:** 2026-12-28

### Owner decisions (rmValdez, 2026-12-28)

- Investors share refunds: their part is worked out on net revenue. The owner doesn't bear it alone.
- A partial refund never cancels a whole payout, for gear, services, packages and events.
- All transactions are made in FoxPassport. The old manual refund and settlement endpoints go; admins refund through the official API and Stripe. A refund made in Stripe's dashboard is still found and reconciled.
- Every Foxer role signs an agreement with the company operating FoxPassport. Admins sign as its representatives.
- Stripe test mode only. No merge of financial PRs and no deployment without the owner's approval. Partners App deferred.

### Open pull requests, in merge order

| Order | PR | Closes | Branch | Head | CI at save |
|---|---|---|---|---|---|
| 1 | api#926 | #924 | `fix/924-admin-refund-replaced-line` | `fc9d1332` | passed |
| 2 | api#931 | #927 | `fix/927-failed-refund-reserved` | `a6cc321f` | passed |
| 3 | api#932 | #928, #929 | `fix/928-payout-deductions` | `6098faa8` | passed |
| 4 | api#933 | #930 | `fix/930-cancel-refund-lock` | `1f503120` | passed |
| 5 | api#948 | #934 | `fix/934-payout-single-send` | `f39f9b7a` | passed |
| 6 | api#952 | #937 | `fix/937-investor-net-share` | `07c7eac1` | passed |
| 7 | api#957 | #938, #955 | `fix/938-partial-external-refunds` | `45d0899f` | running |
| 8 | api#958 | #954 | `fix/954-missing-payouts` | `10c9b061` | passed |
| 9 | api#949 | part of #939 | `fix/939-retire-manual-refunds` | `000a93d0` | passed |
| 10 | api#960 | #939 | `fix/939-admin-booking-refund` | `a0ef43e4` | passed |
| 11 | api#950 | #935, #936 | `fix/935-refund-timing` | `6a4b0bee` | passed |
| 12 | api#961 | #956 | `fix/956-sponsorship-cancel` | `9061f2cb` | passed |
| 13 | api#968 | #965 | `fix/965-refund-review` | `4429ad7b` | running |
| 14 | api#962 | #953 | `fix/953-paid-during-cancel` | `cd0b0b3b` | passed |
| 15 | api#967 | #964 | `fix/964-late-payment` | `1a19ea5a` | passed |
| any | api#925 | #921 | `fix/921-replacement-search-limit` | `79b86e9e` | passed |
| any | api#951, then #963, then #969 | #942, part of #943, part of #944 | `feat/942-*`, `feat/943-*`, `feat/944-*` | `21e98783`, `ceb82298`, `890ceac2` | passed, passed, running |
| any | app#638 | part of api#943 | `feat/api-943-agreement-admin` | `de4d5802` | passed |
| any | app#636, mobile#818 | part of api#928 | `fix/api-928-payout-after-refunds` | `9ca47d8c`, `f0b2d98c` | passed |
| after 1 and 3 | app#637 | part of api#939 | `fix/api-939-no-manual-refunds` | `5e2c1dec` | passed |

- Every PR in rows 1 to 15 moves money and has had AI review at most. **A person must review each before it merges.**
- Release #926 with #932, and #968 with #957, #960 and #961.
- CI first failed on #957, #958, #960 and #961: one test file needed a webhook secret CI doesn't have. Fixed in the test: #958, #960 and #961 now pass, and #957 was still running at this save.

### Evidence

- Full API suite and build on `qa/integration-1228f` (local, `b2dae603`: rows 1 to 12 and 14, #925, #951, #963): 5,590 passed, 1 skipped, 0 failed. **It doesn't include #967, #968 or #969.**
- api#968: 10 new cases fail on the old code. Related suites: 1,424 passed. 22 cases in one file first failed because they called a removed helper; that file was updated and passes (31).
- api#967: 16 new cases, related suites passed after stubbing the new check in two older test files (22).
- api#969: 75 agreement tests passed.
- Real Stripe test mode, earlier today: refunds and payout reversals matched our records.

### Next steps

1. **api#944, the Foxer's agreement form** (asked for twice by the owner). Worktrees `_wt-cl-942-agreements` (API, `feat/944-agreement-acceptance`) and `_wt-cl-943-web` (Web, `feat/api-944-foxer-agreement`, no commits yet, starts from app#638).
   - Web: `/user/agreements` and `/user/agreements/[id]`, so an applicant can open them too. Add `agreements` to `USER_PAGES` in `src/proxy.ts`. Show the text and terms, an "I agree" box, Accept (send back the `contentHash` that was shown), Decline with an optional reason, the state, the signatures and the reason when FoxPassport closed it. On 409 load it again. Reuse the admin's `AgreementText.tsx` and `AgreementUi.tsx`; move them to a shared place first. Also offer "standard draft" for all four roles in `TemplateVersions.tsx:160` (today only Event Foxer).
   - API: `GET /agreements`, `GET /agreements/:id`, `POST /agreements/:id/accept` and `/decline` exist. **Nobody is told when an agreement is sent, countersigned, withdrawn or terminated:** add notices with a link (`src/utils/notification-links.ts`).
   - PDF: from `agreementDocument` (what the hash covers), with the hash and signatures; for the Foxer and the admin. `pdfkit` is already used in `invitation-letter.pdf.ts`; its built-in fonts have no peso sign.
   - Role activation after both signatures, and asking people who already have a role. Don't restrict existing Foxers until the owner answers question 1.
   - Mobile: the same screen, or a link to the web page.
2. **api#940, dry-run report of old wrong records.** Read-only, following `tools/audit-booking-changes.ts` (database holds the transaction read-only; `--expect-db`; ids and amounts only). Find: failed refunds still owed or given back since; rejected refunds that still count (audit action `refund.dispute.reject`, amount above 0); refunds recorded by hand, and ones Stripe also has; refunds above what was paid; payouts voided by a partial refund (`source_refunded`); old `itemRefundAmount` debts; completed bookings without payouts; paid payouts without a transfer; investor shares not adjusted; payment and invoice states that don't match their refunds. An optional part reads Stripe for duplicate or unknown transfers and refunds. Applying a correction is a separate step: by id, from a reviewed report, by a named admin, audited, safe to repeat. Base it on `fix/965-refund-review`.
3. **Web screens for admins:** assign a dashboard refund to an item (api#957), refund an event booking (api#960), and hide Approve and Reject on pending refunds the API won't accept.
4. **api#945**, then **#946** and **#947**: terms and agreement version on each transaction, amendments, termination, disputes, security review. The example in #941 is a test.
5. **api#966** (P2): a dashboard refund with a matching transfer reversal is taken off twice.
6. **Separate review passes** of #962, #967 and #968, and of #925, app#636 and mobile#818.
7. **Combined check:** a new local integration branch with every PR, the full API suite and build, the Web and Mobile suites, then live journeys in Stripe test mode for Citizen, Event Foxer, Venue Foxer, Provider Foxer, Investor and Admin.
8. **Consolidated financial readiness report** for the owner: PRs, test results, blockers, reconciliation needs, production readiness.

### Issues

In progress on the board: api#934 to #939, #942 to #944, #953 to #956, #964, #965. To-Do: api#940, #945, #946, #947, #966. Epic: api#941. None is closed, because nothing is merged.

### Blockers and what wasn't tested

- Sending a payout through the app with real Stripe: the test account settles in USD and has no peso balance.
- iOS; the earnings screens in a browser or on a device; a real late payment.
- The four Word forms weren't opened in Word on this PC. Only their contents were checked.
- People: review of the money PRs, api#917, api#794 part 3, api#796 (real phone).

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
