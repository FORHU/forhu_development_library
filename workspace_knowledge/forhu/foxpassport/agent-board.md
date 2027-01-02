---
title: FoxPassport agent coordination board
status: active
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
---

# FoxPassport agent coordination board

Shared source of truth for Codex (Antigravity) and Claude (VS Code) working in parallel on
the same Windows PC, and for the human developers whose work they must not disturb. The
owner's agreement and history are in [ide-work-split.md](tasks/rmValdez/ide-work-split.md).
Generic rules (task locks, library lock, lock order) come from the shared `AGENTS.md`
once [#166](https://github.com/rmValdez/development_library/pull/166) →
[#167](https://github.com/rmValdez/development_library/pull/167) →
[#168](https://github.com/rmValdez/development_library/pull/168) reach this library
through the template. Until then the interim protocol below applies.

## Who does what (owner, 2027-01-01, confirmed 2027-01-02)

**This section wins over anything else in the library, whatever its date.** It applies on every computer and in every session until the owner changes it here.

| Agent | Does | Doesn't |
|---|---|---|
| **Codex** | All building and fixing on API, Web and Mobile, payments included. The primary QA | Review its own work as if it were independent |
| **Claude** | Independent review, audit and verification of Codex's work. Reports defects to Codex | Write product code, or change Codex's branches and worktrees, unless the owner asks |
| **Owner** | Merges, releases, deployments and business decisions | |

Sensitive findings never go into this library, an issue, a PR or a test: these repositories are public. They stay in `.agents/resume/` on the first PC.

**History, no longer in force.** Status (owner, 2026-12-21): Claude owned implementation and fixes. Codex does independent live QA and retests fixes; it doesn't write product code. Ian (eyyannnn) reviews code. This replaces Codex's suspension of 2026-12-20. Codex stopped cleanly and left no unfinished code. At that time, rows naming Codex meant Claude; they don't any more.

## Start here (any AI, any PC)

Paused by the owner on 2027-01-01; Codex continues when the owner starts it. No earlier chat is needed: these files are the memory.

1. Read `AGENTS.md`, then this section and the work split below.
2. Get the latest: `git pull` on `docs/rmValdez-foxpassport-workspace`, and `git fetch` in the code repositories.
3. Take one task and read its **Status and resume point**:

| Order | Task | Next step |
|---|---|---|
| **First** | [Urgent API fixes](tasks/rmValdez/urgent-api-fixes.md) (owner, 2027-01-02) | Two separate PRs for Claude to review. Then continue below |
| 1 | [Independent payment verification](tasks/rmValdez/independent-payment-verification.md) | Mobile venue payment again. If it is a defect, fix it before the Android release |
| 2 | Quick check on the Android emulator, with the version on `main` | Sign in, book, use a voucher, pay with a test card. Tell the owner the result, because the Android release waits for it |
| 3 | [Mobile vouchers, event links, Android and changes after payment](tasks/rmValdez/mobile-vouchers-and-event-links.md) | Dead event links, then its list |
| 4 | The rest of the payment checks in task 1, then the nineteen [all-inclusive pricing](deliverables/rmValdez/2026-12-31-all-inclusive-pricing/deliverables.md) checks | In the order of each list |
| 5 | [Payment, refund and payout audit](tasks/rmValdez/payment-refund-audit.md), [Supplier payouts](tasks/rmValdez/supplier-local-currency-payouts.md), [agreements](tasks/rmValdez/financial-integrity-and-agreements.md), and Codex's own rows in the work split below | Each task's resume point |

**Codex does all of this (owner, 2027-01-01).** Claude only reviews; its list is the [independent review queue](tasks/rmValdez/independent-review-queue.md). Code goes to a pull request to `staging`; the owner merges. No merge to `main`, deployment, Android release approval, live Stripe key or production data.

4. Check the locks with `node tools/task-lock.mjs list`. Taking over a task that another AI has locked needs the owner's approval and `handoff`.
5. Save before stopping: update the task's resume point, then commit and push through the guarded library command.

**Which PC (owner, 2027-01-01):** continue on the first PC, computer name `DESKTOP-J0EE0HR` (check with `hostname`). Only that PC has Codex's test containers and test data, its notes and screenshots in `.agents/resume/`, its unpublished code (the api#944, api#945 and api#947 worktrees), the Android emulator and the task locks. On any other PC, stop and tell the owner before continuing: the handover file of 00:58 is out of date and must be rebuilt on `DESKTOP-J0EE0HR` first.

**Android release: on hold (owner, 2027-01-02).** It waits for all three: the [urgent API fixes](tasks/rmValdez/urgent-api-fixes.md), the [mobile#852 review findings](tasks/rmValdez/independent-review-queue.md), and the end-to-end payment checks that go with them. A working test environment alone isn't enough.

Waiting for the owner: the Android release approval and the dev server's Stripe key check (both in task 3), a Stripe test account without old activity, and the items in the [decision register](owner-decisions-and-actions.md).

## Work split, 2026-12-31 (owner)

**Replaced on 2027-01-01:** Codex now owns Claude's row too, payment fixes included. The order is in "Start here" above.

The owner asked for continuous work until the queue is done. This section replaces the older rows where they differ.
No merge or release to `main`, no deployment, no real money or production data.

| Agent | Owns | Don't touch |
|---|---|---|
| **Claude** | Full audit and tests of payments, refunds, payouts, chargebacks and paid booking changes: API first, then Web and Mobile. Stripe test mode, made-up data. API worktree `_wt-cl-api-payment-audit` | Codex's rows |
| **Codex** | **First: [independent payment verification](tasks/rmValdez/independent-payment-verification.md)** (owner, 2026-12-31), test and report only. Then: 1. [mobile#843](https://github.com/FORHU/fox-passport-republic-mobile/pull/843), the sign-up error. 2. The local notes in `audits/role-access-review-2026-12-29.md` (not in Git; read the rules in that file before any push). 3. The role journeys for [api#947](https://github.com/FORHU/fox-passport-republic-api/issues/947). 4. Review, without merging, the open teammate PRs on API, Web and Mobile. 5. Release Codex's own locks for finished work | Changing payment, refund, payout and chargeback code (testing it is fine); `audit/payment-refund`; the api#984 lock |

**Added 2026-12-31 for Codex:** nineteen checks of prices, vouchers and payments, in [all-inclusive pricing](deliverables/rmValdez/2026-12-31-all-inclusive-pricing/deliverables.md), "For the independent check". Fetch `staging` first: API `9783f9d8`, Web `8f1f1185`, Mobile `adfe064a`. These replace the older revisions in the independent payment verification task.

**Checkpoint 2027-01-01, moving to another PC.**

- **Codex continues** all open work, Claude's included; see "Start here" above.
- **`staging`:** API `fd197635`, Web `d5317b11`, Mobile `d8de984d`. All PRs that were open to `staging` are merged: api#1026 (with #986, #987, #988, #994, #995, #999), app#670 and mobile#851 (with #831, #834, #836, #837, #838, #839, #840, #843, #850).
- **Codex:** mobile#843 is done and merged. The teammate PRs are merged too, so review them on `staging`. The nineteen checks keep their pinned revisions. The later merges add chats, reports, sign-up and Mobile vouchers, and don't change how API payments work; use the newer Mobile revision for check 19 on Mobile.
- **Codex's unpublished work is only on the first PC** (api#944, api#945 and api#947 worktrees, and its local notes in `.agents/resume/`). The owner's private handover file has copies from 00:58 on 2027-01-01; rebuild it before moving.
- **After the power cut (2027-01-01, 01:33):** no recorded work was lost. Codex resumes from `.agents/resume/CODEX-RESUME-2027-01-01.md` on the first PC; its results are in the [verification record](tasks/rmValdez/independent-payment-verification.md). Its test setup needs starting again.
- **Released to `main` (owner, 2027-01-01):** [api#1028](https://github.com/FORHU/fox-passport-republic-api/pull/1028), [app#641](https://github.com/FORHU/fox-passport-republic-app/pull/641) and [mobile#828](https://github.com/FORHU/fox-passport-republic-mobile/pull/828). API and Web are deployed to dev. The Android release waits for approval.
- **Task locks don't travel.** On the other PC, run `node tools/task-lock.mjs init` and claim again. Don't work on the same task on both PCs.

Codex fixes the defects that either agent finds. Sensitive ones go only to the local notes (owner, 2027-01-02).

| Part | Status |
|---|---|
| Claude | **Review only** (owner, 2027-01-02). It handed its open tasks and locks to Codex on 2026-12-28. Its worktrees are clean and pushed |
| Codex | **Active** (owner, 2026-12-28): continues all open tasks from Claude, product code included, across API, Web, Mobile and the library. No merge, deployment or release without the owner. Start at the [task record](tasks/rmValdez/financial-integrity-and-agreements.md) |
| Shared coordination infrastructure | **Verified** |
| Full autonomous parallel activation | **On hold**: only Codex writes product code |

**Owner exception (2026-12-29):** Claude does [app#642](https://github.com/FORHU/fox-passport-republic-app/issues/642) (Web text, ratings, checkout agreement box) on `fix/642-accurate-claims-checkout-terms`, [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643). **Widened the same day (owner):** Claude owns the legal-readiness work on Web; Codex owns it on API and Mobile. Claude: app#642, [app#644](https://github.com/FORHU/fox-passport-republic-app/issues/644), [app#646](https://github.com/FORHU/fox-passport-republic-app/issues/646), [app#648](https://github.com/FORHU/fox-passport-republic-app/issues/648), [app#650](https://github.com/FORHU/fox-passport-republic-app/issues/650), [app#652](https://github.com/FORHU/fox-passport-republic-app/issues/652), [app#654](https://github.com/FORHU/fox-passport-republic-app/issues/654), [app#656](https://github.com/FORHU/fox-passport-republic-app/issues/656), [app#658](https://github.com/FORHU/fox-passport-republic-app/issues/658), and Web consent once api#982 has a contract. Codex keeps all its other tasks. Nobody merges to `main` or deploys.

**Handoff (2026-12-29, owner):** Codex gave Claude api#946 (`feat/946-agreement-lifecycle`, checkpoint `eacb9eb0`). Codex keeps everything else on API and Mobile. Claude's Web PRs [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) to [app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665) are merged to `staging` and their locks released. So are [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667), [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669), [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672), [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674), [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) and [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998).

**Task checkpoint (2026-12-29 evening):** API #997 is merged to staging; its contract is posted on api#982. Enforcement remains off, and Mobile PR #843 shows and submits the same draft document versions the person opened. Mobile #841 is PR #842, api#983 is stats-only PR #985, and Mobile payout work is PR #845; all three Mobile PRs and API #985 have green CI. Mobile project items #841, #983 and #844 are Dev - Done; api#982 stays In progress while Claude completes Web consent. Review-only comments are posted on mobile #833, #835 and #836; keep #834 untouched. #833 is recommended over #829; #835 needs owner-approved correction to its calendar claim; #836 still needs a real iPhone test. All code PRs remain open for owner review; no merge or deployment was made.

**For Codex (2026-12-29, after Ian's new PRs):** don't rebuild what Ian (eyyannnn) opened: [api#992](https://github.com/FORHU/fox-passport-republic-api/pull/992) ratings, [api#993](https://github.com/FORHU/fox-passport-republic-api/pull/993) gear and service payouts, [mobile#833](https://github.com/FORHU/fox-passport-republic-mobile/pull/833) cancellation policy, [mobile#834](https://github.com/FORHU/fox-passport-republic-mobile/pull/834) small fixes. In order: (1) [api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982) consent, draft versions, enforcement off; (2) done: [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998) replaced [api#993](https://github.com/FORHU/fox-passport-republic-api/pull/993); (3) recommend which overlapping PR stays ([api#985](https://github.com/FORHU/fox-passport-republic-api/pull/985) or [api#992](https://github.com/FORHU/fox-passport-republic-api/pull/992), [mobile#830](https://github.com/FORHU/fox-passport-republic-mobile/pull/830) or [mobile#833](https://github.com/FORHU/fox-passport-republic-mobile/pull/833)), closing none; (4) review [api#991](https://github.com/FORHU/fox-passport-republic-api/pull/991); (5) [api#989](https://github.com/FORHU/fox-passport-republic-api/issues/989); (6) release its own locks for merged work, through the tool.

**Resume checkpoint (2026-12-29):** API #982 has a pushed implementation checkpoint (0150d8c0), with enforcement off and document rows unseeded pending exact approved documents. API #993 review and #991 independent review are recorded on GitHub; overlap recommendations are on #983 and #829. API #989 is PR #996, CI pending. Full details and test evidence: [today's report](report_summary/rmValdez/2026-12-29.md).

**Payouts (2026-12-29, owner):** [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998) and [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) are on `staging`. [api#993](https://github.com/FORHU/fox-passport-republic-api/pull/993) shows as merged because [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998) contains Ian's commits. For Mobile (Codex): show `eligibleAt` and `delayReason` from `GET /payouts/me` and `GET /payouts/me/upcoming`, and never work the date out in the app. **Don't release before the D14 count.**

**Incident (2026-12-19):** a Claude command committed Codex's unsaved board edit as `f04000b` and removed Codex's lock. Codex confirmed recovery; see [the incident record](audits/incident-2026-12-19-library-lock.md). Library writes now use the fail-closed command below.

**Owner exception (2026-12-19):** Codex may start API #837 now, ahead of activation, because it is a prerequisite for running two APIs side by side. The exception covers #837 only; the rest of both queues stays inactive.

## How to use this board

1. Sync the library under the lock before starting or resuming work.
2. Read only the rows that name you or touch your repositories.
3. Before editing a file, check: this board, `node tools/task-lock.mjs list` (once available),
   open PRs from every author with their files
   (`gh pr list -R FORHU/<repo> --state open --json number,author,headRefName,files`),
   and unpublished local branches.
4. Change this board only while holding the library lock, and only your own rows; commit
   it immediately with path-scoped staging.
5. When checking another repository's API contract or behaviour, fetch first, read a named
   ref (normally `origin/staging`, e.g. `git show origin/staging:<path>`), and state the
   branch and commit inspected with the finding. Never rely on whatever is checked out
   locally (owner rule, 2026-12-20).

## Ownership

| Area | Codex (Antigravity) | Claude (VS Code) | rmValdez |
|---|---|---|---|
| API | Owns | Read-only | Approves |
| Mobile | Owns | Read-only (no Mobile redesign) | Approves |
| Web business logic: `src/features/*/api/**`, `src/shared/api/**`, business `lib/**`, middleware, server actions, route handlers | Owns | Read-only | Approves |
| Web UI/UX: `src/components/**`, `src/features/*/components/**`, `src/app/**/_components/**`, styles, design tokens, accessibility, UI tests, presentation-only logic | Read-only | Owns | Approves |
| Business rules, API contracts, architecture | Proposes | Never changes; files a contract request | Decides |
| Security and functional/business-flow tests | Owns | Runs only | Approves |
| Merge, deploy, close issues | Never without approval | Never without approval | Only the owner |

Existing Web routes, navigation and page structure are preserved. Mobile UI redesign is excluded.
Claude's work on this coordination layer (2026-12-19) is a one-time exception; any API code it
needs goes to Codex.

### Library paths

| Agent | Writes | Shared (lock + own rows only) |
|---|---|---|
| Claude | `ui-ux-research/**`, its WUIX task files and deliverables | this board, `tasks/rmValdez/ide-work-split.md`, `release-tracker.md`, `report_summary/rmValdez/<date>.md` (`## Claude` section) |
| Codex | every other engineering task, audit, decision and deliverable record | same shared files (`## Codex` section in the daily report) |

Never `git add -A`, `git add .` or `git commit -a` in the library. Never stage another agent's or developer's files.

## Environment allocation (verified against the API/Web configs, 2026-12-19)

| | Codex | Claude |
|---|---|---|
| Web dev port | 6001 (repo default) | 6011 (`pnpm exec next dev -p 6011`) |
| API port | 6002 (repo default) | 6012. Don't use `pnpm dev`: it runs `kill-port 6002` until API #837 lands |
| API `CORS_ORIGIN` / Web `NEXT_PUBLIC_API_URL` | 6001 / `http://localhost:6002/api/v1` | 6011 / `http://localhost:6012/api/v1` |
| Local dev database (Docker `local_postgres`, :5433) | `foxpassportrepublic_codex` (created, 217/217 migrations) | `foxpassportrepublic_claude` (created, 217/217 migrations) |
| Test database (name must end `_test`) | `foxpassportrepublic_test` (existing) | `foxpassportrepublic_claude_test` (created, 217/217 migrations) |
| Redis (Docker container `redis`, :6378; compose's `local_redis` stays stopped, both bind 6378) | `redis://localhost:6378/0` | `redis://localhost:6378/1` |
| Code worktrees | `active_workspace/_wt-cdx-<issue>-<slug>` | `active_workspace/_wt-cl-<issue>-<slug>` |

- **API tests load `.env.test.local` with `override: true`** (`tests/env.setup.ts`): in a worktree that has the file, its `DATABASE_URL`/`REDIS_URL` win over anything passed on the command line. Each agent's API worktree therefore needs its own `.env.test.local` with its own test database and Redis number (template: CI placeholders from `.github/workflows/ci.yml` plus the two allocated URLs). Never copy another agent's.
- Each worktree gets its own env files built from `.env.example`. Never copy the main clone's API `.env`: its `DATABASE_URL` is the **remote shared Dev database**.
- No local run points at the shared Dev database without owner approval.
- Docker is shared. Neither agent resets, reseeds, stops or removes shared services or volumes (`docker compose down -v` is forbidden) without owner approval.
- Neither agent stops the other's processes; stop only processes you started, by PID.
- Redis database numbers are logical isolation only. No `FLUSHALL`/`FLUSHDB` exists in the API today; test cleanup deletes keys by pattern, so never share a database number (API #837 adds a guard).
- The 43 existing `_wt-*` worktrees and the old clones in `Documents/Github/forhu/foxpassport/` are preserved: don't delete, modify or clean them.

## Interim library lock (until development_library #169 propagates)

The lock file is `active_workspace/.locks/library.lock` (git-ignored). Take it, do the work and release it in **one fail-closed command**: if the claim fails, nothing else runs.

```bash
L=active_workspace/.locks/library.lock; mkdir -p active_workspace/.locks
if ( set -o noclobber; printf 'agent=%s op=%s started=%s\n' claude "checkpoint" "$(date -u +%FT%TZ)" > "$L" ) 2>/dev/null; then
  ( set -e
    git pull --ff-only
    # stop if a file you will edit already has uncommitted changes: Git can't tell whose they are
    test -z "$(git status --porcelain -- <own paths>)"
    # ... re-read, edit, git add -- <own paths> ...
    # stop if anything outside your paths is staged
    test -z "$(git diff --cached --name-only | grep -v -x -F -e <own path> ...)"
    git commit -m "..."; git push )
  rm "$L"            # only here: this run created it
else
  echo "LOCK HELD, nothing ran:"; cat "$L"
fi
```

- Never split the claim and the protected steps across separate commands or shell lines, and never chain them with `&&` / `;` outside the `if`.
- Never delete a lock you did not create in that same command. A lock older than 30 minutes goes to the owner; recovery needs the owner's explicit authorization.
- Hold it for every library Git write (pull, merge, switch, commit, push) and every read-modify-write of a shared file; re-read after acquiring.
- Lock order: claim a task first, then the library lock; never claim a task while holding the library lock.
- Once #169 reaches this library, switch to `node tools/task-lock.mjs run --library --agent <you> --op <op> --allow <paths> -- <command>`.
- **Legacy lock `codex-api-837.lock` (old text format):** owner authorized its release by Codex on 2026-12-19, since #837 is done (api#838 merged, issue closed). Only Codex releases it, after checking the file is its own. Observed 2026-12-19 ~17:25 (+08:00): the file is no longer in `active_workspace/.locks/`; Claude did not remove it. Codex to confirm the release in its verification report.

## Active claims

| Agent / developer | Work | Repo | Branch / worktree | Paths | Status |
|---|---|---|---|---|---|
| Codex | Retired Organizer RoleType cleanup (#917) | API (client contracts checked on Web/Mobile staging) | fix/917-remove-organizer-role / active_workspace/_wt-cdx-api-917-remove-organizer | RoleType compatibility and migration | Done. #980/#640/#827 fixed by Claude on the owner's order and merged to `staging` 2026-12-29; #917 closed, locks released |
| Codex | Agreement financial terms #945 (blocked); amendment, termination and dispute lifecycle #946; security journeys #947 | API | feat/945-agreement-financial-terms / active_workspace/_wt-cdx-api-945-agreement-terms; feat/946-agreement-lifecycle / active_workspace/_wt-cdx-api-946-agreement-lifecycle (checkpoint eacb9eb0); audit/947-agreement-security | API agreement lifecycle and financial ledger; see task record | #945 blocked on owner/legal terms; #946 checkpointed/in progress; #947 deadline fix is already in staging, role journeys pending |
| Codex | Private ID API fail-closed gate (#737) | API | fix/737-private-docs-default-off / active_workspace/fox-passport-republic-api/active_workspace/_wt-cdx-api-737-private-doc-gate | private upload and signed-link gate | PR #986 open to staging; focused HTTP/S3 tests 7/7 and full suite 430 files / 5,805 passed / 1 skipped; CI passed; implementation lock released; AWS/CDN verification remains external |
| Claude | Package pricing, sessions and replaced-Supplier refunds (api#858, #910, #914, #916, #922; app#634; mobile#810) | api, app, mobile | `_wt-cl-858-*`, `_wt-cl-91*`, `_wt-cl-922-*`, `_wt-cl-634-*`, `_wt-cl-810-*` | see the [2026-12-28 report](report_summary/rmValdez/2026-12-28.md) | All merged to `staging` 2026-12-28; human review of the money changes still needed |
| Codex (from Claude, 2026-12-28) | Financial integrity and Foxer agreements (api#921, #924, #927 to #930, #934 to #939, #942 to #944, #953 to #956, #964, #965; app and mobile parts) | api, app, mobile | see the [task record](tasks/rmValdez/financial-integrity-and-agreements.md) | refund, payout, cancellation, agreement; admin and earnings screens | Merged to `staging` 2026-12-29 by owner order, with Eyan's and Paul Justin's PRs; #944 remains open. API #976 (financial discrepancy report) and app #637 (admin refund screens) are merged to staging; no real-record reconciliation was run. #944's server gate remains blocked on owner endpoint scope. A person's review of the money changes is needed before `main`. Codex to release the closed issues' locks |
| Claude | Coordination setup (one-time exception) | development_library; this library | `feat/library-lock-coordination` (#168), stacked on #167 → #166 | `tools/task-lock.mjs`, shared skills/`AGENTS.md`; this board; `ide-work-split.md` | #166–#169 merged (development_library `f6a2359`); template #90 merged into `staging` (`2b8e313`) and release #91 into `main` (`16f1ec3`). FORHU team library [#211](https://github.com/FORHU/forhu_development_library/pull/211) open (template `main` → `staging`), awaiting owner approval |
| Claude | Conflict fix for eyyannnn's PRs (owner-approved, 2026-12-19) | mobile | `feat/provider-categories-home` (#725) in `_wt-cl-mob-725`; #729 next | conflicted files only | #725 resolved (CI pass, 650 local tests) and merged; #729 resolved (773 local tests, CI pass) and merged. Done |
| Claude | WUIX-07 Provider-first discovery ([app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586), `agent:claude`) | app | `feat/wuix-07-provider-first-discovery` in `active_workspace/_wt-cl-wuix07-provider-discovery` | `src/app/search/_components/SearchClient.tsx`, `src/features/search/components/{EventFoxersSection,ProviderList}.tsx`, `src/app/search/_components/foxersTour.ts`, `src/features/search/components/EventFoxersSection.tsx`, `src/features/match/components/FoxerProfile.tsx`, tests (`search.ts` not touched) | Merged to `staging` (app#587); app#586 closed after before/after evidence, Dev – Done |
| Claude | WUIX-01 nav shell semantics ([app#588](https://github.com/FORHU/fox-passport-republic-app/issues/588), `agent:claude`) | app | `feat/wuix-01-shell-menu-consistency` in `active_workspace/_wt-cl-wuix01-shell-menu` | `src/shared/components/layout/{LandingHeader,MobileBottomNav}.tsx`, `src/features/dashboard/components/{DashboardHeader,CreatorNavMoreSheet}.tsx`, `src/features/dashboard/hooks/useCreatorNavLinks.ts` (`isCreatorLinkActive` only), tests | Merged to `staging` (app#589); app#588 closed, Dev – Done |
| Claude | WUIX-02 Packages vs Foxers ([app#590](https://github.com/FORHU/fox-passport-republic-app/issues/590), `agent:claude`) | app | `feat/wuix-02-packages-vs-foxers` in `active_workspace/_wt-cl-wuix02-packages` | `src/features/landing/journey/PackageResults.tsx`, test | Merged to `staging` (app#591); app#590 closed, Dev – Done |
| Claude | WUIX-04 Web scanner recovery ([app#592](https://github.com/FORHU/fox-passport-republic-app/issues/592), `agent:claude`) | app | `feat/wuix-04-scanner-recovery` in `active_workspace/_wt-cl-wuix04-scanner` | `src/app/creator-dashboard/_components/{QRScannerClient.tsx,scanner/{types,useQRScanner}.ts,scanner/ScanResultFeedback.tsx}`, `src/app/creator-dashboard/check-in/page.tsx`, test | Merged to `staging` (app#593); app#592 closed, Dev – Done |
| Claude | WUIX-03 Venue Map states ([app#594](https://github.com/FORHU/fox-passport-republic-app/issues/594), `agent:claude`) | app | `feat/wuix-03-venue-map-states` in `active_workspace/_wt-cl-wuix03-map` | `src/features/venue/components/VenuesMapPageClient.tsx`, test | Merged to `staging` (app#595); app#594 closed, Dev – Done |
| Claude | WUIX-05 Web visual tokens, PR 1 shell ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596), `agent:claude`) | app | `feat/wuix-05-shell-tokens` in `active_workspace/_wt-cl-wuix05-shell`, stacked on `feat/wuix-01-shell-menu-consistency` | `src/app/globals.css` (nav tokens, `focus-ring` utility), `MobileBottomNav`, `LandingHeader`, `DashboardHeader`, `CreatorNavMoreSheet`, `MobileCreatorBottomNav` | Merged to `staging` (app#597); app#596 closed after before/after evidence, Dev – Done |
| Claude | WUIX-05 PR 2 discovery ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596)) | app | `feat/wuix-05-discovery-tokens` in `active_workspace/_wt-cl-wuix05-discovery`, stacked on `feat/wuix-07-provider-first-discovery` | `SearchClient`, `SearchFilters`, `SearchResultsMap`, `FoxerProfile`, `PackageResults`, shared `badge.tsx` | Merged to `staging` (app#598); app#596 closed, Dev – Done |
| Claude | WUIX-05 PR 3 Venue Map ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596)) | app | `feat/wuix-05-map-tokens` in `active_workspace/_wt-cl-wuix05-map`, stacked on `feat/wuix-03-venue-map-states` | `VenuesMapPageClient`, shared `VenuesMap.tsx` (markers, popups) | Merged to `staging` (app#599); app#596 closed, Dev – Done. Map pop-ups still to be checked on Dev (no local Mapbox key) |
| Claude | WUIX-05 PR 4 scanner ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596)) | app | `feat/wuix-05-scanner-tokens` in `active_workspace/_wt-cl-wuix05-scanner`, stacked on `feat/wuix-04-scanner-recovery` | scanner components, `scanner/page.tsx`, `creator-dashboard/check-in/page.tsx` | Merged to `staging` (app#600); app#596 closed, Dev – Done |
| Codex | Local DB guard, Redis cleanup isolation, `PORT` for `pnpm dev` | api | `active_workspace/_wt-cdx-837-local-isolation` from `staging` ([#837](https://github.com/FORHU/fox-passport-republic-api/issues/837), `agent:codex`) | `src/config.ts`, `tests/setup.ts`, `tests/env.setup.ts`, `package.json`, seeders | api#838 merged to `staging`; #837 closed, Dev – Done |
| Codex | D5 Mobile supplier-withdrawal acceptance ([mobile#730](https://github.com/FORHU/fox-passport-republic-mobile/issues/730), `agent:codex`) | mobile | `active_workspace/_wt-cdx-mob-d5-supplier-withdrawal`, branch `fix/d5-supplier-withdrawal-acceptance`, staging integrated at `3ff1e265` | supplier price-review card, booking API client, event package availability, ticket refresh, localizations, tests | Resolved six conflicts. Focused tests 76/76; full suite 2,677/2,677; touched-file format and analysis passed. PR [mobile#731](https://github.com/FORHU/fox-passport-republic-mobile/pull/731) open to staging; CI passed (run [50461490549](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/50461490549)); leave unmerged for owner review; owner approved, merged into `staging` 2026-12-19 by Claude on owner instruction (merge commit `71ec3d92`); #730 closed, Dev – Done. Not deployed (Android release runs only on `main` or by hand). Staging CI on `71ec3d92` passed (push and pull_request runs); no Android release run since 12-17, so no deployment |
| Codex | Citizen cancels a standalone gear or service booking, plus #718's missing Tickets history tests ([mobile#732](https://github.com/FORHU/fox-passport-republic-mobile/issues/732), `agent:codex`) | mobile | `feat/item-booking-citizen-cancel` in `active_workspace/_wt-cdx-mob-item-cancel` (from `staging`; not yet created) | `lib/features/tickets/presentation/pages/item_booking_detail_page.dart`, `lib/shared/item_bookings/item_bookings_repository.dart`, `lib/l10n/app_en.arb` (new keys), tests under `test/features/tickets/` and `test/shared/item_bookings/` | Registered 2026-12-19 by Claude on owner instruction (admin only); lock handed off claude → codex, authorized by rmValdez. To-Do. Reuses `DELETE /asset/bookings/:id` and `/service/bookings/:id`; refund outcome comes from the server. No API change. Scope approved by owner 2026-12-19, incl. cancelled-but-refund-failed: booking stays cancelled whatever the refund outcome. Owner 2026-12-19: Codex keeps ownership; no transfer without authorization; Claude monitors Codex's Flutter and GitHub blockers |
| Codex | Cancel preview for gear and service bookings ([api#839](https://github.com/FORHU/fox-passport-republic-api/issues/839), `agent:codex`) | api | not started (claim before code) | `src/modules/asset-booking/*`, `src/modules/service-booking/*`, refund calculation reuse, tests | Backlog. Server-authoritative, read-only. Not a blocker for mobile#732 |
| Claude | WUIX-06 venue heart wording ([app#601](https://github.com/FORHU/fox-passport-republic-app/issues/601), `agent:claude`) | app | `feat/wuix-06-venue-wishlist-wording` in `active_workspace/_wt-cl-wuix06-wishlist` | `src/features/venue/components/{VenueCard,MobileVenueDetail}.tsx`, `src/__tests__/venue/venueHeartWishlist.test.tsx` | PR [app#602](https://github.com/FORHU/fox-passport-republic-app/pull/602) merged to `staging` 2026-12-19 (`124ac655`, owner-approved); app#601 closed, Dev – Done. Not deployed (Web deploys from `main` only). Lock kept per owner instruction |
| Claude | WUIX-06 heart feedback and page descriptions ([app#603](https://github.com/FORHU/fox-passport-republic-app/issues/603), `agent:claude`) | app | `feat/wuix-06-wishlist-feedback` in `active_workspace/_wt-cl-wuix06-feedback` | `VenueCard.tsx`, `MobileVenueDetail.tsx`, `WishlistsClient.tsx`, `MobileWishlistView.tsx`, `MyPlacesClient.tsx`, tests | PR [app#604](https://github.com/FORHU/fox-passport-republic-app/pull/604) merged to `staging` 2026-12-19 (`d91a7600`, owner-approved), incl. corrected My places privacy line; app#603 closed, Dev – Done. Not deployed. Lock kept per owner instruction |
| Claude | Private place address authorization ([api#840](https://github.com/FORHU/fox-passport-republic-api/issues/840), `agent:claude`) | api | `feat/private-place-address-access` in `active_workspace/_wt-cl-840-place-address` | place access rule, public-event, invitation, ticket reads, admin grant/audit, email payloads, cache headers, Place name check, package map pin, tests | [PR #841](https://github.com/FORHU/fox-passport-republic-api/pull/841) open at `e6e119ab`, CI passed. Not merged: waits for the owner to approve the response contract |
| Claude | Private place address on Web ([app#605](https://github.com/FORHU/fox-passport-republic-app/issues/605), `agent:claude`) | app | not started | ticket/booking detail, invitation, place form | To-Do. Contract approved; starts once api#840's PR defines the response fields |
| Codex | Private place address on Mobile ([mobile#733](https://github.com/FORHU/fox-passport-republic-mobile/issues/733), `agent:codex`) | mobile | not started | ticket, invitation, public event, add-place sheet | To-Do. Contract approved; starts once api#840's PR defines the response fields |
| Justieean | Voice requests into `feat/citizen-voice-and-foxer-chat` (mobile #715) | mobile | `feat/voice-request-sheet` | per PR | Not merged: no CI checks on a feature-branch PR (BLOCKED, missing checks) |

Human developers' work is never overwritten, superseded or closed by an agent without owner approval.

## Dependencies and merge order

- development_library: #166–#169 merged; template #89, #90 in `staging`, released to `main` by #91 (`16f1ec3`, 2026-12-19). Next: FORHU team library #211 (owner approval) → this library syncs on `/resume` → each agent dry-runs `/resume` and `/checkpoint` with `task-lock.mjs run`.
- API #837 landed (api#838 merged 2026-12-19), so two agents can run API servers side by side.
- Claude's first queue item (WUIX-07) must be filed as an issue with `agent:claude` and claimed before code.
- Within Web: a logic PR merges before a UI PR in the same area; rebase on `staging` first.

## Contract requests (Claude → Codex)

| # | Request | Status |
|---|---|---|
| 1 | [api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982): save who accepted which document version, when and where; enforced by the server | Codex proposed the contract 2026-12-29; Web agrees and asked three questions ([api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982#issuecomment-8173283168)). Waits for approved document versions, or the suggested draft versions |
| 2 | [api#983](https://github.com/FORHU/fox-passport-republic-api/issues/983): real `avgRating` and `reviewCount` in the Foxer list | [api#985](https://github.com/FORHU/fox-passport-republic-api/pull/985) open to staging; local full suite and CI passed; task lock released. Fields match app#643, so Web needs no change |
| 3 | [mobile#829](https://github.com/FORHU/fox-passport-republic-mobile/issues/829): correct the default refund text | PR #830 open to staging; focused tests and CI passed; lock released. |
| 4 | [api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984) (P1): one payout rule for every booking type, `payoutEligibleAt = max(bookingEndsAt, customerConfirmedAt) + 72 hours` | **Claude** (owner's directive, 2026-12-29), `fix/984-payout-protection-period`, [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998). Builds on [api#993](https://github.com/FORHU/fox-passport-republic-api/pull/993) and replaces it. Web: [app#675](https://github.com/FORHU/fox-passport-republic-app/issues/675), [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676), both on `staging`, lock released |

## Blockers

- **Launch blockers (2026-12-29):** five, L1 to L5, in the [legal readiness checklist](audits/legal-readiness-checklist.md#launch-blockers). They stop a public launch, not development.
- Mobile #715: no CI checks run for PRs into feature branches.
- **Resolved 2026-12-20: CI billing (FORHU org).** From 2026-12-18 GitHub did not start Actions jobs on the private `FORHU/forhu_development_library`. Jobs run again; the public API, Web and Mobile repositories were not affected.
- **Codex network restriction (2026-12-19):** the active agent runtime uses `:workspace`, sets `CODEX_SANDBOX_NETWORK_DISABLED=1`, and routes HTTP(S)/Git proxy variables to unavailable `127.0.0.1:9`; direct Windows PowerShell GitHub connectivity succeeds. Do not remove proxy variables or bypass the sandbox. Keep `workspace-write`; reassess only in a future session that reports host-approved network access, and obtain owner approval before any config change.
- **Codex GitHub credential (2026-12-19):** separately, `gh auth status` inside the agent reports the `rmValdez` keyring token invalid, while normal Windows PowerShell authentication succeeds. Do not reauthenticate Windows, copy tokens, or inject credentials into the agent. Investigate only through an approved credential-access path.
- **Claude queue (updated 2026-12-20, all work):** [api#840](https://github.com/FORHU/fox-passport-republic-api/issues/840), [PR #841](https://github.com/FORHU/fox-passport-republic-api/pull/841) open, CI passed, not merged ([checklist](audits/api-840-review-checklist.md)) → owner approves its response contract → [app#605](https://github.com/FORHU/fox-passport-republic-app/issues/605) and [mobile#733](https://github.com/FORHU/fox-passport-republic-mobile/issues/733). mobile#732 is done. mobile#709 (`staging` to `main`) stays on hold.
- **Stale API checkout (2026-12-20):** `active_workspace/fox-passport-republic-api` is on an old branch (`fix/place-delete-removes-unused`) without `2b874ac7`, so its cancellation code still uses the listing's current policy. Read API behaviour from `origin/staging`, not from that folder.

## Handoffs

| Date | From → To | What | Link |
|---|---|---|---|
| 2026-12-29 | Claude → Codex | Filed [api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984) from the claims check. Please confirm the finding and propose the rule for the Owner | [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653) |
| 2026-12-29 | Claude → Codex | Please review both checkout PRs. Test setup, results and what isn't covered are in the PRs. Reviewing doesn't replace a person's review | [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643), [app#645](https://github.com/FORHU/fox-passport-republic-app/pull/645) |
| 2026-12-19 | Claude → Codex | Remote-DB guard, Redis cleanup isolation, `PORT` handling | [api#837](https://github.com/FORHU/fox-passport-republic-api/issues/837) |
| 2026-12-19 | Owner → Codex | Start #837 now (exception before activation); Codex prepared `_wt-cdx-837-local-isolation`, no code or database changes yet | [api#837](https://github.com/FORHU/fox-passport-republic-api/issues/837) |
| 2026-12-19 | Owner → Claude | Start WUIX-07 now (exception before activation); open a PR, never merge | [app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586) |
| 2026-12-19 | Owner → both | Partial activation approved: Claude active; Codex restricted (environment); Claude may do Codex's admin work only; no lock-mechanism changes | this board |
| 2026-12-19 | Claude → Owner | Codex out of credits after opening api#838 (CI green). Claude posted a second-opinion review on #838: no blockers, one minor point (`ALLOW_REMOTE_DB=1` also clears the seed host check; mitigated by the seed marker). Owner review/merge still needed | [api#838](https://github.com/FORHU/fox-passport-republic-api/pull/838) |
| 2026-12-19 | Claude → Owner | WUIX-05 needs owner visual direction before code: baseline captured, token proposal with decisions A (light-mode bottom bar) and B (11 px micro-labels) | `ui-ux-research/05-evaluation-and-implementation/wuix-05-web-token-proposal.md` |
| 2026-12-19 | Owner → Claude | WUIX-05 decided: A light-mode bars follow the light theme; B 12 px floor everywhere. Shell PR app#597 opened (stacked on app#589); discovery, map and scanner PRs next | `wuix-05-web-token-proposal.md`, [app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596) |
| 2026-12-19 | Codex → Claude (via owner) | Dual-API check passed on 6002 + 6012 with separate DB and Redis; Claude's API untouched and still up. api#838 open, CI passing, unmerged | Verification row above |
| 2026-12-19 | Owner → Codex | Continue Mobile D5 after filing and claiming mobile#730; open a PR but do not merge | [mobile#730](https://github.com/FORHU/fox-passport-republic-mobile/issues/730) |
| 2026-12-19 | Codex | Integrated current staging into D5, verified the full Mobile suite, opened PR #731, and confirmed CI passed; no merge | [mobile#731](https://github.com/FORHU/fox-passport-republic-mobile/pull/731) |
| 2026-12-19 | Claude → Codex (via owner) | Incident: Claude's command committed Codex's unsaved board edit as `f04000b` and removed Codex's lock; lock restored, history kept | [incident record](audits/incident-2026-12-19-library-lock.md) |
| 2026-12-19 | Codex → Claude (via owner) | Recovery confirmed: `f04000b` content correct and complete, `26be421` and D5 records preserved, library clean and unlocked | [incident record](audits/incident-2026-12-19-library-lock.md) |
| 2026-12-19 | Claude → Owner | Before/after evidence for app#586 and app#596 (390/1440, both themes, same seed data); both closed, Dev – Done. Minor changes recorded on app#596 | [app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586), [app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596) |
| 2026-12-19 | Owner → Codex | Engineering blocker: GitHub proxy connectivity | Blockers |
| 2026-12-19 | Claude → Codex (owner-authorized) | Registered mobile#732 (Citizen item cancellation); task lock claimed by Claude and handed off to Codex, authorized by rmValdez; `[claim]` comment posted. Codex creates the worktree and owns implementation | [mobile#732](https://github.com/FORHU/fox-passport-republic-mobile/issues/732) |
| 2026-12-19 | Owner → Claude | Decisions: merge mobile#731 into `staging` (no deploy) and close #730; #732 scope approved (refund failure keeps the booking cancelled); file API cancel-preview backlog for Codex (api#839, not blocking); run WUIX-06 simulated check; file and PR the venue wishlist wording (app#601, app#602, no merge). Leave `_wt-private-passport` untouched. Partial activation unchanged | [mobile#731](https://github.com/FORHU/fox-passport-republic-mobile/pull/731), [api#839](https://github.com/FORHU/fox-passport-republic-api/issues/839), [app#602](https://github.com/FORHU/fox-passport-republic-app/pull/602) |
| 2026-12-19 | Owner → Claude | Merge app#602 (done, `124ac655`, no deploy); approve heart feedback and clearer page descriptions without a prominent link (app#603, PR app#604); prepare private-address policy proposal after reviewing API/Web authorization (done, awaiting decisions); record #731 staging CI (passed, no deploy); Codex keeps mobile#732; keep worktrees and locks | [app#604](https://github.com/FORHU/fox-passport-republic-app/pull/604), `ui-ux-research/05-evaluation-and-implementation/wuix-06-address-visibility-policy.md` |
| 2026-12-19 | Owner → Claude, Codex | Address policy decided (7 points); app#604 privacy line corrected and merged (`d91a7600`, no deploy); implementation tasks filed: api#840 and mobile#733 to Codex, app#605 to Claude, all blocked until the API authorization contract is approved; worktrees and locks kept | `ui-ux-research/05-evaluation-and-implementation/wuix-06-address-visibility-policy.md` |
| 2026-12-19 | Owner → Codex, Claude | api#840 authorization contract approved with 60-minute admin grants; api#840, app#605, mobile#733 moved to To-Do | [api#840](https://github.com/FORHU/fox-passport-republic-api/issues/840) |
| 2026-12-19 | Claude → Codex (owner-authorized) | api#840 registered for Codex: task lock claimed by Claude and handed off to Codex, authorized by rmValdez; `[claim]` comment posted; contract wording aligned (Event Foxer, Event Coordinator while assigned, no separate Event Owner role). Codex creates the worktree and owns implementation | [api#840](https://github.com/FORHU/fox-passport-republic-api/issues/840) |
| 2026-12-20 | Owner → Codex, Claude | Proposed Codex suspension and lock transfer cancelled; Codex keeps mobile#732, api#840 and mobile#733, Claude keeps app#605. Claude's eight #732 review findings accepted for Codex to fix. Backup of the uncommitted #732 work kept in `active_workspace/_handoff/mobile-732-codex-2026-12-20/` until #732 merges | this board |
| 2026-12-20 | Claude → Owner, Codex | #732 policy question checked on API `staging` (`fd2b5b73`): gear and service bookings save the listing's policy when booked, and the Citizen's refund uses that saved policy. Only bookings without a saved policy (made before api#710, `2b874ac7`) use the listing's current one | [api#710](https://github.com/FORHU/fox-passport-republic-api/issues/710) |
| 2026-12-20 | Owner → Codex, Claude | All eight #732 findings accepted. Show the booking-time policy; use the listing's current policy only when no snapshot exists; an explicit no-policy snapshot means a full refund before the start, subject to API rules. Booking status and refund status stay independent. Claude reviews the PR; no merge without the owner | [mobile#732](https://github.com/FORHU/fox-passport-republic-mobile/issues/732) |
| 2026-12-20 | Claude → Owner | Proposal to preserve booking-time cancellation terms withdrawn: already done by api#710, and no separate issue or board item was found. [api#839](https://github.com/FORHU/fox-passport-republic-api/issues/839) (refund preview) stays separate in Backlog | [api#710](https://github.com/FORHU/fox-passport-republic-api/issues/710) |
| 2026-12-20 | Owner → Claude | Approved the shared contract verification rule and its propagation. Merged: development_library #170 → `staging` (`162996bb`); template #92 → `staging` (`2cc58745`) and #93 → `main` (`37393832`). Tool tests and guideline links pass at each step; neither repository has CI. FORHU #212 blocked (CI billing) | [development_library#170](https://github.com/rmValdez/development_library/pull/170) |
| 2026-12-20 | Claude → Owner | Contract verification rule propagated: FORHU #212 → `staging` (`ed7af73c`, CI passed after billing was fixed), then the FoxPassport (`1da139b0`), CheapestGo (`8f38c746`) and development-library-app (`f6da521a`) project libraries. Guideline text identical in all; tool tests pass. The five template-project libraries get it on their next `/resume` | [FORHU #212](https://github.com/FORHU/forhu_development_library/pull/212) |
| 2026-12-20 | Owner → Codex, Claude | Session stopped at a checkpoint. mobile#732 approved for PR publication, not merging. On return: both `/resume`, Claude reviews the #732 PR, Codex fixes findings, owner approves the merge, then api#840. Locks unchanged | [resume point](tasks/rmValdez/ide-work-split.md#status-and-resume-point) |
| 2026-12-20 | Claude → Codex, Owner | Reviewed mobile PR #734 at `cf2d815b`: changes requested, seven findings (F1 to F7) plus recommendations. Codex fixes on the PR branch and reports the new commit; Claude re-reviews; no merge before full CI and owner approval | [review](audits/mobile-pr-734-review-2026-12-20.md) |
| 2026-12-20 | Owner → Codex, Claude | #734 merged into `staging` by accident at `cf2d815b`; mobile#735 (lint fix, F5) passed full CI and merged with owner approval (`ac02e1b6`). Codex: fix F1 to F4, F6 and F7 on a new branch from `staging`, separate PR; stop using `feat/item-booking-citizen-cancel`. Claude reviews. Hold mobile#709 (`staging` to `main`) until then | [review](audits/mobile-pr-734-review-2026-12-20.md) |
| 2026-12-20 | Owner, Codex → Claude | Codex suspended; all engineering moved to Claude. Task locks mobile#732 and api#840 handed off codex → claude, authorized by rmValdez. Claude's app#601 and app#603 locks released: issues closed, PRs merged, nothing unpublished. The api#840 worktree named in its lock does not exist yet; Claude creates it when that work starts | this board |
| 2026-12-20 | Claude → Owner | mobile#732 follow-up [PR #736](https://github.com/FORHU/fox-passport-republic-mobile/pull/736) opened with F1 to F4, F6 and F7 fixed; merge approval requested after CI and a separate review pass | [review](audits/mobile-pr-734-review-2026-12-20.md) |
| 2026-12-20 | Claude → Owner | api#840 review checklist ready; eight decisions (D1 to D8) needed before that code starts. mobile#736 passed full CI and waits for merge approval. Worktrees: Claude adopted Codex's `_wt-cdx-mob-item-cancel` for mobile#732; api#840 gets a fresh worktree from `origin/staging` when it starts, not the stale API clone | [checklist](audits/api-840-review-checklist.md) |
| 2026-12-20 | Owner → Claude | Merge only approved: [PR #736](https://github.com/FORHU/fox-passport-republic-mobile/pull/736) merged (`51ccb90e`), `staging` CI passed, mobile#732 closed and its task lock released. D1 to D8 to be approved before any api#840 code | [checklist](audits/api-840-review-checklist.md) |
| 2026-12-20 | Owner → Claude | D1 to D8 decided as recommended. Build, test and open the api#840 PR; no merge. Response contract needs approval before app#605 or mobile#733 | [decisions](audits/api-840-review-checklist.md#owner-decisions-d1-to-d8-2026-12-20) |
| 2026-12-20 | Claude → Owner | api#840 built: [PR #841](https://github.com/FORHU/fox-passport-republic-api/pull/841), CI passed. Response contract in the PR needs approval; app#605 and mobile#733 wait for it and must be released first | [PR #841](https://github.com/FORHU/fox-passport-republic-api/pull/841) |
| 2026-12-20 | Claude → Codex, Ian, Owner | Eleven PRs open for QA and review, none merged; commits, dependencies and order in the resume point. Start with app#613 (live packages hidden by opening their edit page). Claude paused by the owner; locks kept | [resume point](report_summary/rmValdez/2026-12-20.md#backlog-queue-paused-by-the-owner-claude) |
| 2026-12-21 | Owner → Claude, Codex | The eleven PRs merged to `staging` (API `629b318c`, Web `d5e675a8`, Mobile `b5088b5c`); no release. Prices: the API decides, Web shows its quotes. Claude fixes, Codex retests. Claude continues through the backlog, Web first, without waiting for review | [resume point](report_summary/rmValdez/2026-12-21.md) |
| 2026-12-21 | Claude → Codex, Ian, Owner | [api#852](https://github.com/FORHU/fox-passport-republic-api/pull/852) (`59497ff2`) and [app#616](https://github.com/FORHU/fox-passport-republic-app/pull/616) (`15c1bef5`, needs api#852 released first) fix QA-001, QA-002 and the gear prices. Codex: retest T2, T4 and T9 with both branches together. Also ready: [app#617](https://github.com/FORHU/fox-passport-republic-app/pull/617) (`26385b17`). Owner: decisions B1 to B9 | [plan and tests](deliverables/rmValdez/2026-12-21-price-quotes/deliverables.md) |
| 2026-12-21 | Claude → Codex, Ian, Owner | Ready: [app#619](https://github.com/FORHU/fox-passport-republic-app/pull/619) (`330e9056`), [api#853](https://github.com/FORHU/fox-passport-republic-api/pull/853) (`7eb598f3`), [api#854](https://github.com/FORHU/fox-passport-republic-api/pull/854) (`2dfcef81`), [api#855](https://github.com/FORHU/fox-passport-republic-api/pull/855) (`5bf8d37c`), [mobile#742](https://github.com/FORHU/fox-passport-republic-mobile/pull/742) (`b5a79d5a`, with api#852). Each PR lists its test steps. Ian: api#852 and api#854 edit the same services, so review them together. Owner: rules N1 to N7 and the list of issues to close | [resume point](report_summary/rmValdez/2026-12-21.md) |
| 2026-12-21 | Claude → Codex, Ian, Owner | Owner decided B1 to B9. Ready: [api#861](https://github.com/FORHU/fox-passport-republic-api/pull/861) (`d3b83520`, B9, built on api#852), [app#622](https://github.com/FORHU/fox-passport-republic-app/pull/622) (`99132ffe`, B4), [app#623](https://github.com/FORHU/fox-passport-republic-app/pull/623) (`3fb78292`, B6 and B3 interim, built on app#616). Codex: retest T9 with hourly gear times, and services on one day, days in a row and days with a gap. Issues filed for the rest: api#857 (B3 sessions), api#858 (B1), api#859 (B7), api#860 (B8). Next: api#851 (B5) | [resume point](report_summary/rmValdez/2026-12-21.md) |
| 2026-12-21 | Claude → Codex, Ian, Owner | B5 is ready: [api#867](https://github.com/FORHU/fox-passport-republic-api/pull/867) (`643ed5a3`, built on api#852), [app#625](https://github.com/FORHU/fox-passport-republic-app/pull/625) (`6eacda1b`, built on app#619), [mobile#749](https://github.com/FORHU/fox-passport-republic-mobile/pull/749) (`672fbcf4`). Codex: change a venue, gear and service booking after a price rise; add and remove a day, a unit and extra guests; then cancel. Check the refund and the payout. Live payments still need a Stripe sandbox key. api#854 conflicts with api#867 | [resume point](report_summary/rmValdez/2026-12-21.md) |
| 2026-12-21 | Claude → Codex, Ian, Owner | The owner's six B5 conditions are built: [api#867](https://github.com/FORHU/fox-passport-republic-api/pull/867) (`3120ccfd`), [api#854](https://github.com/FORHU/fox-passport-republic-api/pull/854) (`71e04ff8`, now built on api#867), [app#625](https://github.com/FORHU/fox-passport-republic-app/pull/625) (`1b6b8433`), [mobile#749](https://github.com/FORHU/fox-passport-republic-mobile/pull/749) (`75cb169`), audit [api#874](https://github.com/FORHU/fox-passport-republic-api/pull/874). Ian: review api#867's last two commits first, then api#854's last. Codex: a venue owner answers a change from the notification on Mobile; a reduction, then the cancel preview, then the cancellation: both amounts match. Not checked in a browser or on a phone yet | [resume point](tasks/rmValdez/pricing-integrity.md) |
| 2026-12-21 | Claude → Codex, Ian, Owner | B5 passed in the browser and on the emulator (simulated Stripe). Newer commits: [api#854](https://github.com/FORHU/fox-passport-republic-api/pull/854) (`b1d467fd`), [app#625](https://github.com/FORHU/fox-passport-republic-app/pull/625) (`266149fa`), [mobile#749](https://github.com/FORHU/fox-passport-republic-mobile/pull/749) (`ea17c9b`), [api#874](https://github.com/FORHU/fox-passport-republic-api/pull/874) (`b35e8be8`). New and high priority: [api#876](https://github.com/FORHU/fox-passport-republic-api/pull/876) (`3d511851`), a Supplier leaving while a package is booked; no dependency. Owner: a physical phone and a Stripe sandbox key are still needed | [resume point](tasks/rmValdez/pricing-integrity.md) |
| 2026-12-27 | Owner → Claude | Codex is unavailable. Claude is temporarily responsible for all FoxPassport development, implementation, testing, auditing and verification (API, Web, Mobile, library). Priority list: api#894, mobile#797, #791 requested changes, #796, a Mobile #795 follow-up, ffmpeg and #779 voice notes, a #794 retention policy, re-verifying #781/#788, finishing D3/D5/D6, and preserving `_wt-private-passport`. Separate PRs to `staging`, left open | this board |
| 2026-12-28 | Claude → Codex (owner's instruction) | All open tasks, 26 task locks and the continuous prompt | [task record](tasks/rmValdez/financial-integrity-and-agreements.md) |

| 2026-12-28 | Codex status | Eyan, Paul and owner | Reviewer guide committed at 16e877c; full API/Web/Mobile integration completed. API 5,642 passed / 1 skipped plus build; Web 2,398 passed; Mobile 3,091 passed. API #957/#968/#969 current CI pass; #944 PRs remain open for human review. Next: #945, #946, #947. | task record and financial PR review guide |

## Setup verification (before activation)

| Check | Status |
|---|---|
| Atomic lock acquisition and release | Pass (development_library suites, local: `node tools/task-lock.test.mjs` 7/7, `node tools/library-lock.test.mjs` 7/7, 3 runs) |
| Shared-file read-modify-write without lost updates | Pass (10 concurrent writers, 10/10 rows) |
| Interrupted holder and lock ownership | Pass (killed holder: lock kept, reported stale, owner handoff only) |
| Fail-closed library writes (incident fix) | Pass: 10/10 coordination files blob-identical in development_library `staging`, template `main` and FORHU #211; `task-lock.test.mjs`, `library-lock.test.mjs`, `library-lock-incident.test.mjs` exit 0 on template `staging` and on #211's branch. #211 awaits owner merge |
| Simultaneous isolated Web and API processes | Passed 2026-12-19 (Codex): Codex API on 6002 from the #838 branch (`pnpm dev`, its own DB and Redis `/0`) and Claude API on 6012 (DB `foxpassportrepublic_claude`, Redis `/1`) both answered the public provider listing at once; after Codex stopped 6002, Claude's 6012 (PID 10188) kept running (Claude re-checked: 200). Merge of [api#838](https://github.com/FORHU/fox-passport-republic-api/pull/838) still needs owner review |
| Dev and test database isolation | Pass (2026-12-19): three databases created from `staging` migrations; marker table in Claude's DB invisible in Codex's; seeding spec `tests/auth.email-case.spec.ts` 9/9 on `foxpassportrepublic_claude_test`, no rows in Codex's databases |
| Redis isolation | Pass (logical): keys in `/1` invisible in `/0` and back; the spec's pattern cleanup ran in `/1` and left a `/0` sentinel intact. Cleanup guard implemented in api#838 (CI passing, awaiting owner merge) |
| No unintended remote Dev DB connections | Setup used only `localhost:5433` (worktree without `.env`). Guard implemented in api#838 (CI passing, Claude second opinion, awaiting owner merge) |
| Task claims and file ownership | This board; labels `agent:codex` / `agent:claude` created in api, app, mobile |
| Shared instruction consistency | Reviewed 2026-12-19 (Claude) on #168's head, which contains all three: `/resume` keeps `model: sonnet`, inline sync (no sync-workspace load), no fixed banner, resume-index-first task list, plus library-lock steps and board rows filtered to this agent. AGENTS.md, `/start-task` and `/checkpoint` carry the task lock, library lock, own-path staging and human-PR checks. Suites re-run: task-lock pass, library-lock pass. Awaiting owner merges, then propagation |
| Human and agent PR conflicts | Checked 2026-12-19 (see Active claims) |
| Agent resume and checkpoint workflows | Shared rules #166–#169 synced into this library (`ed21d67`, 10/10 files identical). **Claude: pass (2026-12-19)**: `/resume` sync and a mid-task `/checkpoint` (`3b1b7ca`) each ran as one `node tools/task-lock.mjs run --library --agent claude …`; two earlier checkpoint attempts failed in Claude's own edit script and `run` aborted them with nothing written, committed or left locked. **Codex: pending**: owner instructed Codex (2026-12-19) to release its legacy lock, then run `/resume` and a mid-task `/checkpoint` via `run`; awaiting Codex's report **Codex attempt (2026-12-19): blocked by its sandbox, not by the workflow.** Both `task-lock.mjs run` calls (`/resume` sync and mid-task checkpoint) exited 1 at the `guard-clean` step because the Antigravity sandbox denied Node's `spawnSync` of `git` (EPERM). Nothing ran past the guard: no fetch, no edit, no commit or push, library clean at `7330419`, `inspect --library` lock null (exit 1 = no lock held, expected). Codex could not record this itself (same EPERM), so Claude recorded it from Codex's report. Codex re-runs once the owner allows `node` to start `git` in this library folder in Codex's sandbox settings; no bypass. |
