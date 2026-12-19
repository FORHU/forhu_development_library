---
title: FoxPassport agent coordination board
status: active
updated: 2026-12-19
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

**Status: setup in verification. Owner approved Codex to start API #837 on 2026-12-19 as a prerequisite; general parallel activation remains pending verification.**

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

## Interim library lock (until #166–#168 propagate)

The lock file is `active_workspace/.locks/library.lock` (git-ignored). Acquire it atomically: `noclobber` makes the shell's create fail if the file exists (O_EXCL).

```bash
mkdir -p active_workspace/.locks
( set -o noclobber; printf 'agent=%s op=%s started=%s\n' claude "checkpoint" "$(date -u +%FT%TZ)" > active_workspace/.locks/library.lock ) \
  && echo ACQUIRED || { echo COLLISION; cat active_workspace/.locks/library.lock; }
# ... re-read shared file, edit, git add -- <own paths>, git diff --cached --name-only, commit, push ...
rm active_workspace/.locks/library.lock   # only the holder releases
```

- Hold it for every library Git write (fetch+merge, pull, switch, commit, push) and for each read-modify-write of a shared file: re-read after acquiring, not before.
- Lock order: claim a task first, then the library lock; never claim a task while holding the library lock.
- On `COLLISION`, wait and retry. A lock older than 30 minutes goes to the owner. Never delete another agent's lock.
- Once the shared tool arrives, switch to `node tools/task-lock.mjs claim|release --library` and `verify-staged`.

## Active claims

| Agent / developer | Work | Repo | Branch / worktree | Paths | Status |
|---|---|---|---|---|---|
| Claude | Coordination setup (one-time exception) | development_library; this library | `feat/library-lock-coordination` (#168), stacked on #167 → #166 | `tools/task-lock.mjs`, shared skills/`AGENTS.md`; this board; `ide-work-split.md` | In verification |
| Claude | Conflict fix for eyyannnn's PRs (owner-approved, 2026-12-19) | mobile | `feat/provider-categories-home` (#725) in `_wt-cl-mob-725`; #729 next | conflicted files only | #725 resolved (CI pass, 650 local tests) and merged; #729 resolved (773 local tests, CI pass) and merged. Done |
| Claude | WUIX-07 Provider-first discovery ([app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586), `agent:claude`) | app | `feat/wuix-07-provider-first-discovery` in `active_workspace/_wt-cl-wuix07-provider-discovery` | `src/app/search/_components/SearchClient.tsx`, `src/features/search/components/{EventFoxersSection,ProviderList}.tsx`, `src/app/search/_components/foxersTour.ts`, `src/features/search/components/EventFoxersSection.tsx`, `src/features/match/components/FoxerProfile.tsx`, tests (`search.ts` not touched) | PR [app#587](https://github.com/FORHU/fox-passport-republic-app/pull/587) open to `staging`, awaiting owner review; no merge |
| Claude | WUIX-01 nav shell semantics ([app#588](https://github.com/FORHU/fox-passport-republic-app/issues/588), `agent:claude`) | app | `feat/wuix-01-shell-menu-consistency` in `active_workspace/_wt-cl-wuix01-shell-menu` | `src/shared/components/layout/{LandingHeader,MobileBottomNav}.tsx`, `src/features/dashboard/components/{DashboardHeader,CreatorNavMoreSheet}.tsx`, `src/features/dashboard/hooks/useCreatorNavLinks.ts` (`isCreatorLinkActive` only), tests | PR [app#589](https://github.com/FORHU/fox-passport-republic-app/pull/589) open to `staging`, awaiting owner review; no merge |
| Claude | WUIX-02 Packages vs Foxers ([app#590](https://github.com/FORHU/fox-passport-republic-app/issues/590), `agent:claude`) | app | `feat/wuix-02-packages-vs-foxers` in `active_workspace/_wt-cl-wuix02-packages` | `src/features/landing/journey/PackageResults.tsx`, test | PR [app#591](https://github.com/FORHU/fox-passport-republic-app/pull/591) open to `staging`, awaiting owner review; no merge |
| Claude | WUIX-04 Web scanner recovery ([app#592](https://github.com/FORHU/fox-passport-republic-app/issues/592), `agent:claude`) | app | `feat/wuix-04-scanner-recovery` in `active_workspace/_wt-cl-wuix04-scanner` | `src/app/creator-dashboard/_components/{QRScannerClient.tsx,scanner/{types,useQRScanner}.ts,scanner/ScanResultFeedback.tsx}`, `src/app/creator-dashboard/check-in/page.tsx`, test | PR [app#593](https://github.com/FORHU/fox-passport-republic-app/pull/593) open to `staging`, awaiting owner review; no merge |
| Claude | WUIX-03 Venue Map states ([app#594](https://github.com/FORHU/fox-passport-republic-app/issues/594), `agent:claude`) | app | `feat/wuix-03-venue-map-states` in `active_workspace/_wt-cl-wuix03-map` | `src/features/venue/components/VenuesMapPageClient.tsx`, test | PR [app#595](https://github.com/FORHU/fox-passport-republic-app/pull/595) open to `staging`, awaiting owner review; no merge |
| Claude | WUIX-05 Web visual tokens, PR 1 shell ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596), `agent:claude`) | app | `feat/wuix-05-shell-tokens` in `active_workspace/_wt-cl-wuix05-shell`, stacked on `feat/wuix-01-shell-menu-consistency` | `src/app/globals.css` (nav tokens, `focus-ring` utility), `MobileBottomNav`, `LandingHeader`, `DashboardHeader`, `CreatorNavMoreSheet`, `MobileCreatorBottomNav` | In review: PR [app#597](https://github.com/FORHU/fox-passport-republic-app/pull/597) (base app#589; merge #589 first, then retarget to `staging`) |
| Claude | WUIX-05 PR 2 discovery ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596)) | app | `feat/wuix-05-discovery-tokens` in `active_workspace/_wt-cl-wuix05-discovery`, stacked on `feat/wuix-07-provider-first-discovery` | `SearchClient`, `SearchFilters`, `SearchResultsMap`, `FoxerProfile`, `PackageResults`, shared `badge.tsx` | In review: PR [app#598](https://github.com/FORHU/fox-passport-republic-app/pull/598) (base app#587; merge #587 first, then retarget) |
| Claude | WUIX-05 PR 3 Venue Map ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596)) | app | `feat/wuix-05-map-tokens` in `active_workspace/_wt-cl-wuix05-map`, stacked on `feat/wuix-03-venue-map-states` | `VenuesMapPageClient`, shared `VenuesMap.tsx` (markers, popups) | In review: PR [app#599](https://github.com/FORHU/fox-passport-republic-app/pull/599) (base app#595; merge #595 first, then retarget) |
| Claude | WUIX-05 PR 4 scanner ([app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596)) | app | `feat/wuix-05-scanner-tokens` in `active_workspace/_wt-cl-wuix05-scanner`, stacked on `feat/wuix-04-scanner-recovery` | scanner components, `scanner/page.tsx`, `creator-dashboard/check-in/page.tsx` | In review: PR [app#600](https://github.com/FORHU/fox-passport-republic-app/pull/600) (base app#593; merge #593 first, then retarget) |
| Codex | Local DB guard, Redis cleanup isolation, `PORT` for `pnpm dev` | api | `active_workspace/_wt-cdx-837-local-isolation` from `staging` ([#837](https://github.com/FORHU/fox-passport-republic-api/issues/837), `agent:codex`) | `src/config.ts`, `tests/setup.ts`, `tests/env.setup.ts`, `package.json`, seeders | PR [api#838](https://github.com/FORHU/fox-passport-republic-api/pull/838) open to `staging`, unmerged (`69f6f926`). Five required checks passed locally; 4708 tests passed, 24 existing FFmpeg skips; safety tests 33/33. CI passed ([run 50428304833](https://github.com/FORHU/fox-passport-republic-api/actions/runs/50428304833)); all PR checks green. Awaiting owner review and coordinated live dual-API verification. No merge. Authorized 2026-12-19 (owner exception, #837 only). Codex allocation only: `foxpassportrepublic_codex`, `foxpassportrepublic_test`, Redis `/0`, ports 6001/6002. Any 6012 / Redis `/1` cross-check is coordinated with Claude first. PR to `staging`; no merge, deploy or issue closure |
| Codex | D5 Mobile supplier-withdrawal acceptance ([mobile#730](https://github.com/FORHU/fox-passport-republic-mobile/issues/730), `agent:codex`) | mobile | `active_workspace/_wt-cdx-mob-d5-supplier-withdrawal`, branch `fix/d5-supplier-withdrawal-acceptance`, staging integrated at `3ff1e265` | supplier price-review card, booking API client, event package availability, ticket refresh, localizations, tests | Resolved six conflicts. Focused tests 76/76; full suite 2,677/2,677; touched-file format and analysis passed. PR [mobile#731](https://github.com/FORHU/fox-passport-republic-mobile/pull/731) open to staging; CI passed (run [50461490549](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/50461490549)); leave unmerged for owner review |
| Justieean | Voice requests into `feat/citizen-voice-and-foxer-chat` (mobile #715) | mobile | `feat/voice-request-sheet` | per PR | Not merged: no CI checks on a feature-branch PR (BLOCKED, missing checks) |

Human developers' work is never overwritten, superseded or closed by an agent without owner approval.

## Dependencies and merge order

- development_library: #166 → #167 → #168 → template (`staging` → `main`) → FORHU team library → this library. Verified 2026-12-19 (Claude): #167 already contains #166 (merge commit `d8d8b4f`) and #168 is based on #167's branch, so merge #166, then #167, then retarget #168 to `staging` and merge. `staging` has moved only in `workspace_knowledge/forhu/` syncs, which none of the three touch; #166 and #168 report CLEAN.
- API #837 lands before the two agents run API servers at the same time.
- Claude's first queue item (WUIX-07) must be filed as an issue with `agent:claude` and claimed before code.
- Within Web: a logic PR merges before a UI PR in the same area; rebase on `staging` first.

## Contract requests (Claude → Codex)

| # | Request | Status |
|---|---|---|
| — | None yet | — |

## Blockers

- Mobile #715: no CI checks run for PRs into feature branches.

## Handoffs

| Date | From → To | What | Link |
|---|---|---|---|
| 2026-12-19 | Claude → Codex | Remote-DB guard, Redis cleanup isolation, `PORT` handling | [api#837](https://github.com/FORHU/fox-passport-republic-api/issues/837) |
| 2026-12-19 | Owner → Codex | Start #837 now (exception before activation); Codex prepared `_wt-cdx-837-local-isolation`, no code or database changes yet | [api#837](https://github.com/FORHU/fox-passport-republic-api/issues/837) |
| 2026-12-19 | Owner → Claude | Start WUIX-07 now (exception before activation); open a PR, never merge | [app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586) |
| 2026-12-19 | Claude → Owner | Codex out of credits after opening api#838 (CI green). Claude posted a second-opinion review on #838: no blockers, one minor point (`ALLOW_REMOTE_DB=1` also clears the seed host check; mitigated by the seed marker). Owner review/merge still needed | [api#838](https://github.com/FORHU/fox-passport-republic-api/pull/838) |
| 2026-12-19 | Claude → Owner | WUIX-05 needs owner visual direction before code: baseline captured, token proposal with decisions A (light-mode bottom bar) and B (11 px micro-labels) | `ui-ux-research/05-evaluation-and-implementation/wuix-05-web-token-proposal.md` |
| 2026-12-19 | Owner → Claude | WUIX-05 decided: A light-mode bars follow the light theme; B 12 px floor everywhere. Shell PR app#597 opened (stacked on app#589); discovery, map and scanner PRs next | `wuix-05-web-token-proposal.md`, [app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596) |
| 2026-12-19 | Codex → Claude (via owner) | Dual-API check passed on 6002 + 6012 with separate DB and Redis; Claude's API untouched and still up. api#838 open, CI passing, unmerged | Verification row above |
| 2026-12-19 | Owner → Codex | Continue Mobile D5 after filing and claiming mobile#730; open a PR but do not merge | [mobile#730](https://github.com/FORHU/fox-passport-republic-mobile/issues/730) |
| 2026-12-19 | Codex | Integrated current staging into D5, verified the full Mobile suite, opened PR #731, and confirmed CI passed; no merge | [mobile#731](https://github.com/FORHU/fox-passport-republic-mobile/pull/731) |

## Setup verification (before activation)

| Check | Status |
|---|---|
| Atomic lock acquisition and release | Pass (development_library suites, local: `node tools/task-lock.test.mjs` 7/7, `node tools/library-lock.test.mjs` 7/7, 3 runs) |
| Shared-file read-modify-write without lost updates | Pass (10 concurrent writers, 10/10 rows) |
| Interrupted holder and lock ownership | Pass (killed holder: lock kept, reported stale, owner handoff only) |
| Simultaneous isolated Web and API processes | Passed 2026-12-19 (Codex): Codex API on 6002 from the #838 branch (`pnpm dev`, its own DB and Redis `/0`) and Claude API on 6012 (DB `foxpassportrepublic_claude`, Redis `/1`) both answered the public provider listing at once; after Codex stopped 6002, Claude's 6012 (PID 10188) kept running (Claude re-checked: 200). Merge of [api#838](https://github.com/FORHU/fox-passport-republic-api/pull/838) still needs owner review |
| Dev and test database isolation | Pass (2026-12-19): three databases created from `staging` migrations; marker table in Claude's DB invisible in Codex's; seeding spec `tests/auth.email-case.spec.ts` 9/9 on `foxpassportrepublic_claude_test`, no rows in Codex's databases |
| Redis isolation | Pass (logical): keys in `/1` invisible in `/0` and back; the spec's pattern cleanup ran in `/1` and left a `/0` sentinel intact. Cleanup guard implemented in api#838 (CI passing, awaiting owner merge) |
| No unintended remote Dev DB connections | Setup used only `localhost:5433` (worktree without `.env`). Guard implemented in api#838 (CI passing, Claude second opinion, awaiting owner merge) |
| Task claims and file ownership | This board; labels `agent:codex` / `agent:claude` created in api, app, mobile |
| Shared instruction consistency | Reviewed 2026-12-19 (Claude) on #168's head, which contains all three: `/resume` keeps `model: sonnet`, inline sync (no sync-workspace load), no fixed banner, resume-index-first task list, plus library-lock steps and board rows filtered to this agent. AGENTS.md, `/start-task` and `/checkpoint` carry the task lock, library lock, own-path staging and human-PR checks. Suites re-run: task-lock pass, library-lock pass. Awaiting owner merges, then propagation |
| Human and agent PR conflicts | Checked 2026-12-19 (see Active claims) |
| Agent resume and checkpoint workflows | Pending propagation, then a dry run by each agent |
