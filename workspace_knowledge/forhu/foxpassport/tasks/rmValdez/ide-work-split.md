---
title: Work split and historical agent assignments
status: active     # active while two IDEs work on FoxPassport at once
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Work split between the two IDEs (VS Code / Claude Code & Antigravity)

> **Replaced (owner, 2027-01-01, confirmed 2027-01-02):** Codex builds and does the primary QA; Claude reviews. See "Who does what" on the [agent board](../../agent-board.md). Everything below is history.

## Owner instruction of 2026-12-20: Claude only, temporary (ended)

- Codex is suspended. Claude handles all engineering: API, Web, Mobile, business logic, security, testing and UI/UX. This replaces the split below until the owner changes it.
- Order: mobile#732, then api#840 (after #732 is merged and closed), then the owner approves the API contract, then app#605 and mobile#733.
- Claude now writes and reviews the same code, so a second review pass is not an independent one. The owner's approval is the gate.
- No merge, deployment or Android release without the owner. mobile#709 stays on hold.

## Earlier owner instruction — 2026-12-20: both agents continue (superseded)

- The owner considered suspending Codex because of its sandbox limits, then cancelled that. Codex stays the engineering agent and asks for approval of each command its sandbox blocks.
- Claude stays on Web UI/UX and also reviews Codex's work independently. It reports findings; Codex makes the fixes.
- Both agents run in VS Code. The 2026-12-19 ownership, locking and approval rules below still apply: no merge or deployment without the owner.

## Owner instruction — 2026-12-19: parallel agents (setup in verification)

- **Agents:** Codex in Antigravity and Claude in VS Code work in parallel on the same Windows PC, coordinated through this library. `rmValdez` keeps technical direction, architectural decisions and every approval. This supersedes the 2026-12-18 "Codex sole active agent" instruction below; Claude is no longer paused.
- **Codex owns:** API, Mobile, Web business logic, architecture proposals, security and functional/business-flow testing.
- **Claude owns:** Web UI/UX, presentation-related logic, design system, responsive behavior, accessibility and UI testing. It may change presentation logic but never business rules or API contracts on its own. Existing Web routes, navigation and page structure are preserved; Mobile UI redesign stays excluded.
- **One-time exception:** Claude established the coordination layer (board, library lock, shared instructions, environment allocation). API code it found necessary went to Codex ([api#837](https://github.com/FORHU/fox-passport-republic-api/issues/837)).
- **Approvals:** neither agent merges, deploys, closes issues or approves architecture without the owner.
- **Coordination record:** [agent-board.md](../../agent-board.md) holds ownership by path, environment allocation (ports 6001/6002 Codex, 6011/6012 Claude; separate Postgres databases; Redis `/0` and `/1`), the interim library lock, active claims (human PRs included), dependencies, contract requests, blockers, handoffs and the verification checklist.
- **Shared rules:** library-lock tooling and instructions are in development_library [#166](https://github.com/rmValdez/development_library/pull/166) → [#167](https://github.com/rmValdez/development_library/pull/167) → [#168](https://github.com/rmValdez/development_library/pull/168), then the template, then this library. None merged yet.
- **Activation:** parallel implementation starts only after the board's verification checklist passes and the owner approves activation. Codex then reads the agreement, verifies the setup independently (no repeat audit) and acknowledges its responsibilities.
- **Merges on 2026-12-19 (owner-approved):** 17 open PRs into `staging` (API #832, #836, #835, #830, #827, #831→`feat/citizen-voice-and-foxer-chat`; Web #585; Mobile #726, #710, #712, #714, #719, #720, #721, #723, #728). Release PRs to `main` (API #826, Web #584, Mobile #709) left open. Mobile #725 and #729 conflicted after earlier merges; Claude resolved them with owner approval (merged `staging` into each branch, local tests 650/650 and 773/773, CI pass) and merged both. Mobile #715 is not merged (no CI checks on a feature-branch PR).

### Latest D5 checkpoint (kept)

- D5 Supplier Withdrawal: API #832, Web #585 and Mobile LaunchOverlay #726 merged to `staging` on 2026-12-19. The earlier combined Mobile suite passed 2,620/2,620 with D5 focused 75/75; API 4,697/4,697; Web 2,039/2,039 plus build.
- Mobile D5 (`fix/d5-supplier-withdrawal-acceptance`, commit `6bd78c1d`) is pushed but has no PR. It now conflicts with `staging` in `api_endpoints.dart`, `event_detail_page.dart`, `ticket_card.dart` and `app_en.arb`. Merge `staging`, rerun tests, then open its PR.
- Issue #828 stays open until the owner closes it. API #834 same-day test (#836) merged; #834 stays open for the owner's decision.

### Starting queues (kept, activate after approval)

- **Codex:** api#837 (local DB guard, Redis cleanup isolation, `PORT`) → Mobile D5 PR → standalone item booking-history and Mobile item cancellation gap → refund, seed and local QA/security acceptance (owner sessions and Stripe sandbox still needed).
- **Claude:** WUIX-07 (Provider-first discovery) → WUIX-01 → WUIX-02 → WUIX-04, then WUIX-03, WUIX-05, WUIX-06 ([roadmap](../../ui-ux-research/05-evaluation-and-implementation/implementation-roadmap.md)). File each as an issue with `agent:claude` and claim it before code.

## Current owner instruction — 2026-12-18

- The owner authorized Codex as the sole active AI development agent. Active execution of D5 Supplier Withdrawal and Local QA/Business Flow/Security Audit is transferred to Codex. `rmValdez` remains the human owner; Claude Code's prior authorship, findings, and branches remain historical and are not attributed to Codex.
- Seed PRs #818/#825 are recorded merged to staging; the 18/18 focused seed tests passed in the prior check. Independent security review remains mandatory and unassigned. Password-manager transfer and local plaintext-file cleanup remain explicit owner actions. No credential rotation was repeated.
- D5 W1/W2 corrective implementation is now present locally in API/Web/Mobile, with API full suite 4,697/4,697 and Web full suite/build passing. Focused Mobile D5 tests passed 24/24; the full Mobile suite reported 60 failures including a standalone-reproduced LaunchOverlay teardown failure. D5 changes remain uncommitted; no code PR was opened. Live read-only GitHub refresh confirms issue #828 is OPEN/assigned to rmValdez and release PRs #826/#584/#709 are OPEN to main with exact-head CI green.
- Local QA resume: isolated Docker Postgres/Redis services are accessible and supported D3 acceptance tests ran against a new synthetic database. Broad cross-role journeys, CloudFront private-object checks, Stripe sandbox acceptance, and independent refund/security review remain outstanding. Partners stays paused.
- The three staging-to-main PRs remain open by owner instruction. Local origin refs show release deltas of API 44 files, Web 23 files, and Mobile 91 files. All three local `git diff --check origin/main...origin/staging` checks passed; elevated read-only GitHub refresh confirms exact-head CI is green. The changes span auth/signup, booking/payment, messaging/voice, D6 admin, seed protection, and migrations, so passing CI alone is not a release recommendation.

Historical assignment notes below are retained for audit and are superseded where they conflict with this current instruction.

## Current owner instruction — 2026-12-17

- **Execution refresh (2026-12-17):** Codex remains the sole active AI agent. Seed guard PR #818 is published at `03e0a2b8`; local build/focused tests (18/18), Vercel and full exact-head CI run `50007672913` pass. The prior CI test failure was a Windows path construction in the new static regression test and is fixed. Clean isolated full-suite comparisons on the preceding PR head and staging also passed; the older aggregate-only 7/18 local failure remains unconfirmed and unreproduced. Mobile D3 #699 is OPEN with exact-head CI passed; Web D6 #581 is OPEN with CI passed and no review. API #808/#811 and Web #571 have reached `main` through releases #813/#580. API issues #794/#795 stay open. Do not request reviewers: the owner coordinates them and designated no one for seed security review.
- **Deployment evidence:** API Deploy Dev `49970098273` and Web Deploy Dev `49970110833` succeeded on main. Mobile Release Android run `49970132568` remains `waiting`; latest Mobile CI is green for #699. Deploy/release workflows are not Dev business-flow smoke tests. Authorized synthetic test sessions and owner credentials are not available, so no new business-flow smoke tests were run.
- **Execution roots and limits:** default sandbox calls were blocked by process-injected `HTTP(S)_PROXY`/`ALL_PROXY` to `127.0.0.1:9` plus invalid cached GitHub CLI credentials, Git index write permissions, Docker Desktop named-pipe permissions, pnpm's global store lock, and process-launch restrictions for SDK/Prisma child tools. Supported elevated execution restored GitHub push/API, Docker, pnpm build, Flutter commands and Prisma migration status without changing proxy, auth, SDK, Docker or global configuration. Flutter is at `C:\src\flutter`; direct `dart.exe --version` works, while the `dart` batch launcher hangs waiting on an SDK cache lock outside the writable workspace. There is no native PostgreSQL service; local PostgreSQL and Redis containers were reachable at ports 5433 and 6378/6379. Clean isolated PR/staging databases were used. The user's normal terminal was not available for a direct side-by-side comparison. Preserve the user's dirty `codex-issue-fixes.md` when checkpointing.
- **Codex is the sole active AI development agent for FoxPassport.** Antigravity and Claude Code are paused until the owner says otherwise. This supersedes earlier handoffs below while preserving their history and attribution.
- Codex is reconciling all inherited executable work. Human ownership remains with Clyde (AWS/infrastructure and legacy document exposure), Ian (refund/financial work), and Paul (Mobile work assigned to him). Codex self-review is not independent review.
- Do not merge, deploy, rotate credentials, repair shared databases, modify infrastructure, or close issues without the specific owner authorization. The existing feature freeze remains active.
- Current recoverable work: seed guard PR #818 has green exact-head CI but still needs independent security review; user designated no reviewer. Mobile #699 and Web #581 remain open to staging with passing CI and owner-coordinated reviews. Keep issues #794/#795 and Ian-owned #786–#788 open pending owner/assignee decision even where code has merged/released.
- Current blockers/actions: the initial API full-suite failure has not reproduced on clean isolated PR and staging baselines, but its exact old failing tests are unrecoverable. Owner must transfer generated Dev password files to the password manager and delete local copies; provide authorized synthetic Dev test access; coordinate review; decide eligible issue closures. Clyde owns CloudFront private-object/signed-link checks and A6 legacy exposure; Ian owns refund acceptance; Paul retains assigned Mobile work. No shared DB, infrastructure, merge, deploy, or issue closure was authorized by this status note.
- Inherited-task reconciliation: D5 api#796 is already merged to staging; follow-up #798 remains open while owner decisions W1/W2 and review are pending. Refund #791 is on main/dev; independent financial review and owner issue-closure decisions remain. Booking migration ADR #703 is documentation only and the migration is not authorized. Local QA gaps F4/F5/F8 require owner-authorized Dev flows; CloudFront/A6 remain with Clyde. #531, Mobile #518 and the remaining audit/security backlog are not ready for Codex implementation without an owner session, human-owner action, explicit approval, or release decision. Existing feature freeze remains in effect.

## Owner handoff — 2026-12-20

- Codex stopped FoxPassport engineering and transferred mobile#732 and api#840 task locks to Claude under rmValdez authorization. Mobile lock: branch ix/mobile-732-review-followups, worktree ctive_workspace/_wt-cdx-mob-item-cancel, HEAD c02e1b611683aaa207449b58f006e127817d51b, only untracked file 	est/features/tickets/item_booking_pass_test.dart.pre-review-backup; no tracked changes. F5 is merged via Mobile #735; F1–F4, F6, F7 and follow-up PR remain outstanding. API #840 lock records eat/private-place-address-access and ctive_workspace/_wt-cdx-840-place-address, but that worktree is absent; API clone is ix/place-delete-removes-unused at 8c9d99a25a85720af39e7235278416152e79105a. No API #840 implementation started.

## Status and resume point

- **Update (2026-12-20, Claude only):** mobile#732 is done: [PR #736](https://github.com/FORHU/fox-passport-republic-mobile/pull/736) merged (`51ccb90e`), `staging` CI passed, issue closed, lock released. api#840 is built: [PR #841](https://github.com/FORHU/fox-passport-republic-api/pull/841) (`e6e119ab`), CI passed, not merged. **Next action:** the owner approves the response contract in the PR; then start app#605 and mobile#733, which must be released before the API change. Lock held by Claude: api#840. The worktree `_wt-cdx-mob-item-cancel` and its untracked `.pre-review-backup` file are kept.
- **Checkpoint (2026-12-20, both agents active; supersedes the entries below):** the owner stopped the session here. No new engineering starts before `/resume`.
  - **Claude, next action:** independently review Codex's mobile#732 PR. Find it with `gh pr list -R FORHU/fox-passport-republic-mobile --head feat/item-booking-citizen-cancel --state all`. Check its head commit, CI and diff against the issue's acceptance criteria and the owner's twelve requirements below, which cover the eight accepted findings. Report findings only; Codex makes the fixes.
  - **The twelve requirements for mobile#732 (owner, 2026-12-20):**
    1. Synchronize with `staging`, preserving the implementation.
    2. Run `flutter pub get` and regenerate localizations.
    3. Dialog text and test expectations match.
    4. Show the booking-time policy snapshot; use the listing's policy only when the snapshot is absent.
    5. Tell an absent snapshot from an explicit no-policy one (full refund before the start, subject to API rules).
    6. Neutral wording when the refund response is null.
    7. Booking and Tickets refresh even when the page closes during cancellation.
    8. No duplicate cancellation submissions.
    9. Cancellation status independent from refund status: a failed refund leaves the booking cancelled, is shown separately, and never offers Cancel again.
    10. Tests for success, failed refund, duplicate submission, policy snapshot and legacy fallback.
    11. No unrelated formatting changes.
    12. Targeted tests, full Flutter tests, analysis and formatting checks pass.
  - **Review focus:** the saved booking-time policy is shown, with the listing's policy only when no snapshot exists; an explicit no-policy snapshot is handled; booking and refund status are independent; no second cancel; refresh after the page closes; generated localizations committed; no unrelated formatting.
  - **mobile#732 state:** owner approved publishing the PR, not merging. At 02:30 (+08:00) it had no PR and its changes were uncommitted in `active_workspace/_wt-cdx-mob-item-cancel`, level with `staging` `71ec3d92`. The 2,692 passing tests and 24 unrelated informational lints are Codex's report, not verified by Claude.
  - **Backup:** an earlier copy of the #732 work is in `active_workspace/_handoff/mobile-732-codex-2026-12-20/` (this PC only). Keep it until #732 merges.
  - **Then:** owner approves the #732 merge → Codex starts api#840 → owner approves its response contract → Claude does app#605 and Codex does mobile#733 in parallel. Don't start app#605 or guess fields before that approval.
  - **Locks (unchanged):** Codex: mobile#732, api#840. Claude: app#601, app#603 (both merged and closed; locks kept, to be released when the owner agrees). Library lock free. app#605, mobile#733 and api#839 have no lock.
  - **Library:** contract verification rule fully propagated (references in the [December 20 report](../../report_summary/rmValdez/2026-12-20.md)). The backend, frontend, mobile, monolith and sovereign template-project libraries synchronize on their next `/resume`.

- **Owner handoff (2026-12-17, Antigravity active; Codex paused):** preserve and resume from the [December 17 report](../../report_summary/rmValdez/2026-12-17.md), [seed remediation task](seed-credential-remediation.md), [D3 task](d3-deleted-account-public-access.md), and [release tracker](../../release-tracker.md). The full API suite passed on the existing isolated local test database (359 files passed, 1 skipped; 4,589 passed, 17 skipped), but the database was not recreated and one migration metadata row remains unresolved. Seed code is not ready to merge: production database targeting can bypass the new guard when `NODE_ENV` is non-production and `ALLOW_SEED=1`; user directs Antigravity to implement a centralized fail-closed target guard, add mismatch regressions, run applicable tests and obtain independent security review. Six Mobile D3 files remain preserved on `fix/deleted-author-links`; formatting passed; Flutter analysis/tests were blocked in Codex. Web #581 and release statuses are stale; no reviewer request was sent. Codex cannot write the root Git index or access GitHub from this sandbox and is stopping edits at this checkpoint. The owner must move the generated credential files into the password manager and delete local copies. D5 and the security audit remain assigned to Claude Code.
  - **Next:** Antigravity runs `/resume`, inspects the existing worktrees and documentation, verifies its environment, and takes over seed-guard correction and the remaining stabilization tasks. Do not reset databases, merge, deploy, rotate credentials, repair shared data, or close issues without the applicable authorization.

- **Owner update (2026-12-16, Codex active primary; supersedes prior temporary unavailability):**
  - **Codex:** Primary active AI agent, taking over unfinished Codex, Antigravity and Claude Code tasks. Work continues sequentially; Claim-Before-Code and all owner/security boundaries remain in force.
  - **P0 seed credentials:** API #800 merged to staging, no Dev rotation; read-only review at `bdf85ae9` found production guard bypasses in standalone seed entry points when `ALLOW_SEED=1` (reported only per owner direction). Web [app#577](https://github.com/FORHU/fox-passport-republic-app/pull/577) and Mobile [mobile#680](https://github.com/FORHU/fox-passport-republic-mobile/pull/680) open with CI passed. Dev rotation/session revocation remains owner-only.
  - **API #794 / D3:** [api#808](https://github.com/FORHU/fox-passport-republic-api/pull/808) open; Codex corrected referral eligibility so a later attended booking cannot override a friend's unattended first paid booking. PR head `f8e71651` is pushed; exact-head GitHub CI and Vercel passed. Targeted tests (7 files / 74 tests), architecture/RBAC/scoped lint/build passed.
  - **API #795 / D6:** [API #811](https://github.com/FORHU/fox-passport-republic-api/pull/811) and [Web #579](https://github.com/FORHU/fox-passport-republic-app/pull/579) open to staging; GitHub CI passed on both heads. Exact-head API local suite 4,614/4,614 and Web local suite 2,026/2,026 passed. Merge API #811 before Web #579. Specialty-suggestion admin queue is absent from Web staging; that UI remains outstanding. Independent review and owner merge approval pending.
  - **API #707:** [api#804](https://github.com/FORHU/fox-passport-republic-api/pull/804) open, CI passed; live Stripe webhook check still needs authorized owner session.
  - **API #791:** Owner authorized Codex to implement Ian's refund correction while preserving his commit history. Branch `fix/refund-claims`, worktree `_wt-api-791`; commit `9a332e30` is pushed; focused tests 6/6, architecture/RBAC/build/scoped lint and exact-head GitHub CI/Vercel pass. Full local suite passed (354 files / 4,532 tests). Unknown Stripe outcomes stay pending for reconciliation; zero-decimal currency handling remains a separate gap. No merge.
  - **Other owner/external blockers:** Paul owns Mobile code; Clyde owns AWS infrastructure and A6. Dev account/session checks and release approvals remain pending.
  - **No merge, deployment, credential rotation, shared database repair, production release, or infrastructure changes are authorized by this status update.**
- **Owner update (2026-12-16, SUPERSEDED historical handoff — Single Active Agent Handoff: Antigravity Active, Codex Temporarily Unavailable, Claude Code Paused):**
  - **Antigravity:** Sole active AI development agent until further notice. Executes sequentially: `Claim → Implement → Test → Self-Review → Checkpoint → Owner approval → Next task`. Self-review is explicitly distinguished from independent review (security-sensitive and financial changes require human / another developer independent review before merge).
  - **Codex:** Temporarily unavailable (historical work, authorship, commits, and worktrees preserved intact).
  - **Claude Code:** Paused (historical work, authorship, task records, and checkpoints preserved intact).
  - **Inherited Codex worktrees & execution status (verified 2026-12-16):**
    1. **P0 Seed Credential Remediation & Redaction:** API `api#800` merged to `staging` (`bdf85ae9`, CI green `49697732956`; Dev rotation awaits owner password & approval); Web **[app#577](https://github.com/FORHU/fox-passport-republic-app/pull/577)** (CI green `4m29s`) & Mobile **[mobile#680](https://github.com/FORHU/fox-passport-republic-mobile/pull/680)** (CI green `6m31s`) PRs opened (`_wt-web-seedcred` & `_wt-mob-seedcred` clean).
    2. **CloudFront Security Verification (`api#737`):** Public media `200 OK`, probe `403`; existing synthetic private object + signed link awaits Clyde / authorized Dev session.
    3. **`api#707` Duplicate Booking Email:** PR **[api#804](https://github.com/FORHU/fox-passport-republic-api/pull/804)** opened from `_wt-cdx-707` (preserving Codex `8ac8e9ca`, 61/61 local tests pass, full GitHub CI **PASSED `7m30s`**); `#707` stays open for live Stripe webhook test.
    4. **`api#791` Refund Idempotency Review:** Held on Ian (`eyyannnn` — still 1 commit); re-review when Ian pushes.
    5. **`api#484` E2E S3 Upload Verification:** Live CORS preflight verified PASS (2026-12-16); E2E upload needs Dev Venue Foxer login (`_wt-cdx-484` clean).
    6. **Staging Release-Readiness Assessment:** `staging` ahead of `main` by **22** API, **8** Web, and **18** Mobile commits (zero merged `staging` CI failures). Production remains BLOCKED until independent reviews, Dev seed rotation, `api#737` existing-object check, and `api#791` resolve.
    7. **Live Dev Verification (`app#531`, `app#559`/F8, `api#707`):** Awaits owner Dev session / Citizen account / Stripe sandbox booking.
    8. **`api#794` Deleted Accounts Follow-Up (D3):** PR **[api#808](https://github.com/FORHU/fox-passport-republic-api/pull/808)** opened from `_wt-api-794` (clean tree, 68/68 local unit tests pass, GitHub CI running).
    9. **`api#795` Mandatory Rejection Reasons Follow-Up (D6):** Queued next (issue specifies coordination around Ian's `api#791` refund/dispute changes).
  - **Other open PRs:** **[api#801](https://github.com/FORHU/fox-passport-republic-api/pull/801)** (`api#574` free booking confirmation — **CI PASSED `8m45s`**) opened before feature freeze restoration; feature freeze remains active for new feature work.
  - **External owners unchanged:** Ian (`api#791`), Paul (mobile development & `mobile#678`), Clyde (AWS infrastructure: `api#737`, `mobile#518` prod hostname, `A6`).

- **Owner update (2026-12-15, superseded by 2026-12-16 Single Active Agent Handoff above — preserved for history):**
  - **Claude Code:** Paused for this week (historical work, authorship, task records, and checkpoints preserved intact). Unfinished tasks formally transferred below.
  - **Codex (Implementation Owner):**
    - Continues: **API #707** (`_wt-cdx-707`, `test/707-notification-failures`, duplicate booking email regression + live webhook check), **API #484** (Dev S3 CORS pending Clyde), **App #531** & **App #559** & **F8** live Dev verification (pending authorized Citizen session).
    - Transferred from Claude Code (resume existing worktrees/branches — do not recreate):
      - **P0 Seed Credential Remediation** ([seed-credential-remediation](seed-credential-remediation.md), `_wt-api-seedcred` / `fix/seed-credentials-runtime` / [PR api#800](https://github.com/FORHU/fox-passport-republic-api/pull/800) CI green; plus local uncommitted `_wt-web-seedcred` and `_wt-mob-seedcred` `fix/seed-password-runtime`);
      - **D10 Seed Account Repair execution prep** (`api#793` merged to `staging` `f4dffd6b`; hold Dev execution pending owner password & rotation approval);
      - **Queued after P0 security remediation:** **API #794** (`_wt-api-794`, `fix/deleted-account-follow-ups`, 11 uncommitted files) and **API #795** (D6 follow-up; coordinate with Ian's `api#791`).
  - **Antigravity (Independent Review, QA, Release-Readiness & Library Reconciliation Owner — no duplicate implementation):**
    - Independent security review of P0 seed credential remediation ([PR api#800](https://github.com/FORHU/fox-passport-republic-api/pull/800)) and Codex's implementation PRs;
    - Independent review of [api#791](https://github.com/FORHU/fox-passport-republic-api/pull/791) (merge held; re-review when Ian pushes) and open Web/Mobile PRs ([app#568](https://github.com/FORHU/fox-passport-republic-app/pull/568), `mobile#676/#675/#673/#671/#669/#667`);
    - D3, D5, and D6 release-readiness verification, post-deployment QA preparation, security audit consolidation, and coordinated `staging` → `main` release plan (no merge/deploy without owner authorization);
    - Maintain & reconcile [release-tracker.md](../../release-tracker.md) and Development Library checkpoints;
    - **Completed (2026-12-15 – 2026-12-16):** conditional `staging` merges for `api#790` (`cddfe81f`), `api#796` (`7323af30`), `api#793` (`f4dffd6b`), `api#798` (`de3c156c`), `api#799` (`2175b7be`), `api#800` (`bdf85ae9`, staging only — no Dev execution), `app#568` (`0dfe168b`), and `mobile#667/#669/#671/#673/#675/#676` (`a823a823`..`350b4cca`; `mobile#678` left open on merge conflicts for Paul); held `api#791`; closed stale issues (`app#550`, `app#557`, `api#773`, `api#774`); reconciled `main` → `staging` across all 3 repos (`api#797` `115e741b`, `app#574` `5fe05012`, `mobile#677` `61dfcedd`); opened shared Claim-Before-Code PR [rmValdez/development_library#166](https://github.com/rmValdez/development_library/pull/166); cleaned up all 38 completed/orphaned local worktree folders (preserving all Git branches).
    - **Multi-PC Handoff Inventory (2026-12-16):**
      - **Merged to `staging` (post-merge CI green — API `49697732956`, Web `49698194731`, Mobile `49698312872`):** `api#790`, `#793`, `#796`, `#797`, `#798`, `#799`, `#800`; `app#568`, `#574`; `mobile#667`, `#669`, `#671`, `#673`, `#675`, `#676`, `#677`.
      - **Open on GitHub:** `api#791` (held on Ian), `mobile#678` (merge conflicts for Paul), `rmValdez/development_library#166` (Claim-Before-Code workflow — awaiting owner review/merge).
      - **Local-only on this PC (owned by Codex — 15 total uncommitted files; root & all 4 main clones clean at 0 changes):** `_wt-api-794` (`fix/deleted-account-follow-ups`, 11 uncommitted files), `_wt-web-seedcred` (`fix/seed-password-runtime`, 2 uncommitted files), `_wt-mob-seedcred` (`fix/seed-password-runtime`, 2 uncommitted files), `_wt-cdx-484` (`fix/484-venue-upload`, clean), `_wt-cdx-707` (`test/707-notification-failures`, clean). All 44 merged/closed/orphaned worktree folders + accidental nested `fox-passport-republic-api/active_workspace/` removed from disk (all Git branches preserved).
  - **Clyde (Infrastructure):** `api#737` (block unsigned CloudFront reads of `users/*/private/*`), `api#484` (Dev S3 CORS), `mobile#518` (canonical production API hostname), and historical pre-2026-10-01 public-prefix identity-document scope assessment (A6).
  - **Paul (`Justieean`) & Ian (`eyyannnn`):** Paul owns mobile compatibility & UI PRs (`mobile#676`, `#673`, `#671`); Ian owns financial fixes (`api#790`, `#791`), `app#568`, and mobile voice/perf PRs (`mobile#675`, `#669`, `#667`).
  - **Claim-Before-Code Protocol (approved 2026-12-15):** Before creating a worktree or editing any file, every agent must: (1) check GitHub PRs/issues, `active_workspace/_wt-*`, and `active_workspace/.locks/`; (2) acquire an OS-atomic local lockfile `active_workspace/.locks/<repo>-<issue>.lock` (`O_CREAT | O_EXCL`) recording `{ taskId, repo, agent, branch, worktree, acquiredAt, status }`; (3) post remote visibility on the GitHub issue/board when online (or document offline limitation); (4) never auto-delete another agent's lock merely because it looks old (stale recovery requires explicit owner/agent handoff); (5) release the lock only after safe checkpoint/PR completion. *(Shared `AGENTS.md` / `.claude/skills/*` changes will be proposed via PR to `development_library/staging` per `AGENTS.md` line 5, never committed directly in this project copy.)*
  - **Release Restrictions:** Production release remains **BLOCKED**. No `staging` → `main` merges, force-pushes, blind resets, or D9 waitlist expansion without explicit owner approval.
- **Owner assignments (2026-12-15, latest):**
  - **Claude Code:**
    - D3 deleted-account corrections ([task](d3-deleted-account-public-access.md); PRs api#783, app#571);
    - D6 mandatory rejection reasons ([task](d6-mandatory-rejection-reasons.md); PRs api#784, app#572);
    - D5 supplier-withdrawal planning (waits on the owner's three answers);
    - the seed account investigation (done; [results](../../audits/system-audit-2026-12-12/dev-verification-2026-12-15.md));
    - F8 dev verification, coordinated with Codex first.
  - **Codex:** the waitlist implementation (api#751/#779, api#752/#780, app#559/#569).
  - **Paul:** mobile compatibility for D3 and D6.
  - **Clyde:** the CloudFront configuration (api#737).
  - **Owner:** business decisions and release approvals.
  - Separate branches, worktrees, issues and PRs per task; neither agent touches the other's work.
- **Owner update (2026-12-14):** "we are not working on Antigravity": the second agent now is **Codex (ChatGPT)**, alongside Claude Code. Antigravity is not in use; its column below is kept for history. Its one open record, sync-account-error-handling (live check on dev only), moved to Codex on the owner's instruction (item 11 in codex-issue-fixes).
- **Owner update (2026-12-14, roles going forward):** the owner (technical lead) owns business decisions, architecture, merge and release approval. **Claude Code:** security audits, QA and verification, independent fixes, release readiness. **Codex:** its implementation queue, business-flow fixes, feature planning, assigned issues. Shared records: [release tracker](../../release-tracker.md) (status) and [decision and action register](../../owner-decisions-and-actions.md) (what waits on the owner). Each agent keeps its own branches, worktrees and test databases (Claude Code `_wt-api-*` on `foxpassport-audit-postgres` port 55432; Codex `_wt-cdx-*` on its own container, port 55439) and commits only its own library lines.
- **Claude Code status (2026-12-14, latest):** owns the whole document-storage task end to end, by the owner's explicit exception: API [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771) (one bucket, documents under `users/<id>/private/`, no runtime probe) **and** the related admin web fix [app#565](https://github.com/FORHU/fox-passport-republic-app/issues/565) (expired 5-minute document links refreshed on demand in the Foxer and ID reviews), on its own branch `fix/565-admin-document-links` and worktree `_wt-app-565`. That is the only web work taken; no other web task moves from Codex. C1/C2 (api#773, #774) on hold. Earlier: the five fixes (api#757, #762, #764, #765, #763) merged into `staging` and verified. Final: `AWS_S3_PRIVATE_BUCKET` removed on `fix/737-one-bucket-setting` (PR pending checks). Note for Codex: a Codex worktree `_wt-cdx-regression-769` sits inside `active_workspace/fox-passport-republic-api/active_workspace/` (created inside the main clone); left untouched.
- **Owner update (2026-12-14, team responsibilities):** **Reign (technical lead):** business decisions, architecture approval, PR review and merge approval, release authorization, team coordination. **Claude Code:** engineering and security audits, QA and regression verification, approved independent defect fixes, release readiness, Development Library maintenance. **Codex:** its assigned implementation queue, approved business-flow improvements, feature implementation and planning. **Paul:** assigned mobile work. **Clyde:** infrastructure and deployment support when needed. Nobody takes over another person's or agent's work without authorization. The scope freeze stays: no new defect hunting or features; a critical security, financial, authorization or data-integrity defect found during required verification is documented and reported to the owner.
- **Codex status (2026-12-14):** API #768 and Web #561/#562 merged to `staging` with owner approval. Post-merge staging CI passed: API `08d57c71` (4,480 passed, 18 skipped) and Web `b6c69062` (1,989 passed). Their issues are closed, Dev - Done. API #769/#770 remain draft; their PR CI passes but local full-suite failures remain under investigation. No merge to `main` or deployment was made. Codex's Development Library checkpoint is separate. #484 and #557 are verification-only; #531 awaits the owner's refreshed session; the remaining waitlist decisions are open.
- **State:** in effect (owner, 2026-12-10: "I want you to have separate tasks")
- **Self-identification on `/resume` (any PC):**
  - Check your own agent identity on startup: if you are **Claude Code (running in VS Code or CLI)**, resume only the **Claude Code (VS Code)** column below; if you are **Antigravity (Google Antigravity IDE)**, resume only the **Antigravity** column below. State which column you own when reporting `/resume`.
  - Git worktrees (`active_workspace/_wt-*`) are local to each PC and not stored in Git. On a new PC, create a fresh worktree (`active_workspace/_wt-<slug>` for VS Code / Claude Code; `active_workspace/_wt-agy-<slug>` for Antigravity) from `origin/<branch>` (or `origin/staging` for new tasks) instead of switching branches inside the shared `active_workspace/<repo>/` clone.
  - **Mobile redesign boundary:** Paul owns the mobile redesign in `fox-passport-republic-mobile` — neither IDE makes mobile redesign changes unless explicitly instructed by the owner.
- **Rule:** each IDE works only on its own tasks below. It never commits to, edits or switches the other IDE's branches or worktrees, and never edits the other IDE's task records. A task moves between IDEs only when the owner says so, and that change is recorded here.
- **Claude Code (VS Code)** owns rmValdez's own tasks and the audit fixes:
  - [package-lines-status](../../repositories/fox-passport-republic-app/tasks/rmValdez/package-lines-status.md) (app#527, PR app#528)
  - [place-delete-removes-unused](../../repositories/fox-passport-republic-api/tasks/rmValdez/place-delete-removes-unused.md) (api#641; PRs api#642, app#520, mobile#596)
  - [payment-settlement](payment-settlement.md) (api#562, api#563, api#635 checkout check)
  - [experiences-venue-or-place](experiences-venue-or-place.md) (epic api#517)
  - [google-facebook-login](google-facebook-login.md)
  - [booking-architecture](booking-architecture.md)
  - [play-internal-release](../../repositories/fox-passport-republic-mobile/tasks/rmValdez/play-internal-release.md) (mobile#518)
  - [partners-app-epic](../../repositories/fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md) (paused; plan only)
  - [ui-ux-research-initiative](ui-ux-research-initiative.md)
  - Audit fix tracks from [independent-engineering-audit](independent-engineering-audit.md): payments INT-01–INT-05, security SEC-01–SEC-05, database DB-01–DB-03 (including active/archived records `payout-skip-unpaid-lines`, `refund-checkout-paid-bookings`, `webhook-settles-item-bookings`, `listing-currency-default`, `cancel-refund-once`, `booking-own-event-only`, `event-transactions-owner-only`).
  - Any new task rmValdez starts in VS Code / Claude Code.
- **Antigravity** owns:
  - Takeover of Jahzel's (`As3l`) and Luigi's (`Luwijiiiiiiii`) tasks: all resolved/merged; [sync-account-error-handling](../../repositories/fox-passport-republic-app/tasks/rmValdez/sync-account-error-handling.md) (`app#531` / PR `app#532` merged to `staging`) stays `active` awaiting live deployment check on `dev.foxpassport.com`.
  - [calendar-role-colours](calendar-role-colours.md) (`app#526` web half done & merged via PR `app#534`; mobile half belongs to Paul's mobile redesign).
  - [venue-publish-requires-price](../../repositories/fox-passport-republic-api/tasks/rmValdez/venue-publish-requires-price.md) (`api#662` — done & merged to `staging` via PR `api#688` / `3fbf4cb`, `Dev - Done`, archived).
  - [package-builder-contents](../../repositories/fox-passport-republic-app/tasks/rmValdez/package-builder-contents.md) (`app#469` — Event Foxer package builder selection & Citizen-identical "What's in this package" preview using `packageContents`; assigned by owner 2026-12-11, isolated in `active_workspace/_wt-agy-app-469`).
  - Next separate web/backlog tasks explicitly assigned by the owner in Antigravity.
- **Codex** owns (owner, 2026-12-13: "instruct Codex with its tasks, we need to finish all fixes in the GitHub issues project"):
  - [codex-issue-fixes](codex-issue-fixes.md): API #702, #707, #716 and #484; Web #552, #553, #557 and the live-verification follow-up for #531. The #552 Phase 1 follow-ups remain tracked separately; app#550 was dropped as covered by web#551; app#555, partners-app#12 and the mobile-issue report are deferred. API #702 moved here from Claude Code's booking-architecture track.
  - Worktrees `active_workspace/_wt-cdx-<slug>`; its own test database, never `foxpassport_e2e`. Opens PRs to `staging`, never merges or deploys without the owner's authorization.
  - Self-identification: if you are **Codex**, resume only this column and [codex-issue-fixes](codex-issue-fixes.md).
- **Shared, with care:** the daily report `report_summary/rmValdez/<date>.md` (both IDEs update it in place, keeping the other's sections) and the library branch `docs/rmValdez-foxpassport-workspace` (fetch and merge `origin/staging` before every commit; never force-push).
- **Code clones:** the shared clones in `active_workspace/<repo>/` stay on whatever branch they're on. Claude Code works in its own worktrees (`active_workspace/_wt-*`); Antigravity should do the same, so neither IDE switches a branch under the other.
- **Handover review (owner request, 2026-12-12; split stays in effect, Antigravity not confirmed discontinued):**
  - **Antigravity, open:** only [sync-account-error-handling](../../repositories/fox-passport-republic-app/tasks/rmValdez/sync-account-error-handling.md). The code is merged (app#532); live verification on `dev.foxpassport.com` is pending. Claude Code may only run read-only and browser checks on it and report them here; implementation changes and the record stay with Antigravity unless the owner moves the task.
  - **Antigravity, finished:** calendar-role-colours (web done; app#526 stays open for Paul's mobile redesign), venue-publish-requires-price (api#688), package-builder-contents (app#540). All archived; nothing to hand over.
  - **Claude Code, finished since the split:** package-lines-status (app#528) and place-delete-removes-unused (api#642, app#520, mobile#596), both archived.
  - **Claude Code, open:** foxpassport-local-qa-security-audit, independent-engineering-audit, payment-settlement, experiences-venue-or-place, google-facebook-login, booking-architecture, ui-ux-research-initiative, play-internal-release, partners-app-epic (paused), and the new full-system audit (owner, 2026-12-12).
  - **If Antigravity is discontinued:** the owner moves sync-account-error-handling to Claude Code here. Antigravity's worktrees (`_wt-agy-*`) aren't on DESKTOP "My PC", so nothing local needs cleaning; its branches are kept.
  - **Concurrency rule (unchanged):** one task, one agent, its own branch and worktree. The library records are the shared source of truth; fetch and merge `origin/staging` before each library commit.
- **Last verified:** 2026-12-12

## Objective

Two IDEs work on FoxPassport at the same time without touching the same work.

## Current agent status (2026-12-17)

The owner has paused Antigravity and Claude Code and designated Codex as the sole active AI development agent until further notice. This operational update does not transfer or erase human ownership: Clyde retains infrastructure/private-document checks, Ian retains refund tasks, Paul retains assigned Mobile work, and the owner coordinates review and closure decisions. Historical handover assignments above are retained for attribution; they are not permission to reactivate those agents or alter teammate-owned work.

Codex recorded the initial read-only bandwidth/media/network audit at [the project audit](../../audits/bandwidth-media-network-efficiency-2026-12-17.md). It remains in progress until owner/Clyde telemetry and repeatable client traces are available. No optimization, shared guideline change, or proposed issue was implemented/created.
