---
title: D5 supplier leaving a package — obligations, notices, audit, no new commitments
status: in progress
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex (active execution; Claude Code historical contributor)
issues: [fox-passport-republic-api#725, fox-passport-republic-api#828]
prs: [fox-passport-republic-api#796, fox-passport-republic-api#798]
---

# D5: a Supplier leaving a package

The owner approved the four-gap scope on 2026-12-15. The business rules and the check against the code are in the [D5 design record](../../deliverables/rmValdez/2026-12-15-decision-brief/d5-supplier-withdrawal-design.md). Issue: [api#725](https://github.com/FORHU/fox-passport-republic-api/issues/725). This builds on ADR 0010 and DEC-006 and rebuilds none of them.

## Status and resume point

### Latest execution refresh (2026-12-18)

- **API:** W1/W2 implementation remains on `fix/d5-supplier-withdrawal-acceptance`; full API suite passed 371 files / 4,697 tests, D5 acceptance passed, and TypeScript, architecture, RBAC, lint, and Prisma client generation passed. Isolated migration applies only to `foxpassport_d5_acceptance_test`.
- **Web corrective acceptance fix:** Review found that a withdrawn required supplier was rejected by the API but the Web booking configuration still exposed its normal booking action and could list a withdrawn required service as included. The D5 Web branch now names withdrawn items, separates optional removals from required blockers, hides withdrawn required services from the included list, and disables booking while a required supplier is withdrawn. Added `supplierWithdrawal.test.ts` (3/3); full Web TypeScript and targeted ESLint passed; Prettier was applied. Post-correction full Web suite passed 286 files / 2,039 tests; production build passed with the documented local API URL supplied process-only. The build compiled, type-checked, and generated all 55 static pages.
- **Mobile full regression run:** with the required ignored `.env.dev`/`.env.prod` test assets temporarily copied from the committed public `.env.example`, `flutter test --reporter expanded` completed **2,556 passed / 60 failed**. D5-targeted Mobile coverage now passes **27/27** across the original 24 tests plus three new price-review tests. The added tests cover API response parsing, revised-price display/acceptance and card refresh, and the manual-price-check blocker; targeted Dart analysis and formatting pass. The separate full-suite run before this test addition remains 2,556 passed / 60 failed. Failure classification from a JSON-report rerun: all 60 failures across 8 files emit the same deactivated-widget-ancestor assertion. Counts: `welcome_page_test.dart` 21, `spaces_navigation_test.dart` 25, `account_setup_gate_test.dart` 4, `widget_test.dart` 3, `onboarding_gate_test.dart` 2, `invitation_link_test.dart` 2, `profile_navigation_test.dart` 2, and `launch_overlay_test.dart` 1. Root cause is `_LaunchOverlayState.dispose()` unconditionally reading lazy `_ticker`; with animation disabled, `initState()` returns before ticker creation, then dispose triggers `createTicker()` after deactivation. `launch_overlay.dart` is unchanged from `origin/staging`. The failures span route/widget suites because `LaunchOverlay` wraps the app. No Mobile code was changed; fix requires a separately claimed issue/branch. Temporary env assets were removed afterward.
- **Mobile dependency check:** `pubspec.yaml` declares `record: ^7.2.0`; `pubspec.lock` and `.dart_tool/package_config.json` resolve `record 7.2.0`. `dart --suppress-analytics pub get --offline --enforce-lockfile` passed. No dependency or lockfile change was needed.
- **Gate:** Mobile full-suite failures still block D5 completion and its code PR. A read-only Mobile issue search found no existing `LaunchOverlay`/ticker issue. Do not add that unrelated fix to D5; it needs its own issue and claim. All three main release PRs remain open; no code commit, PR, merge, or deployment was made.
- **Next:** file/claim a separate Mobile lifecycle issue if the owner wants the test blocker fixed, resolve the full-suite failures, rerun full Mobile and relevant D5 tests, then review and checkpoint D5. Re-run Web suite/build if the final Web fix is to be included in a D5 code PR.

- **Execution handoff and acceptance refresh (2026-12-18):** Codex is the active agent, as authorized by the owner; `rmValdez` remains the human owner. Historical Claude Code authorship, findings, and branches are preserved below. The approved W1/W2 corrective implementation is present locally in API, Web and Mobile.
  - **W1:** API worktree `active_workspace/_wt-api-d5-supplier-withdrawal-acceptance` adds nullable `supplierWithdrawnAt`, an audit-backed migration, and marker-based booking lock/filtering. Ordinary declines/expiry remain retryable; actual withdrawals are excluded or block new booking according to required/optional status. API full suite passed (371 files / 4,697 tests); focused D5 acceptance passed 17 tests; TypeScript, architecture and RBAC checks passed; lint had 0 errors and 6 pre-existing warnings. Prisma Client generation passed.
  - **W2:** API snapshots old/revised totals from booking lines, pauses unpaid payment while review is pending, invalidates open attempts, and exposes owner-scoped review/accept endpoints. Web shows an explicit price-review step and enables payment only after acceptance. Mobile displays the unavailable-item notice and price-review action, refreshing booking and ticket state after acceptance. Web suite passed (285 files / 2,036 tests), Web production build passed, and focused package tests passed (15/15). Mobile focused D5 tests passed (24/24) and analysis/formatting passed.
  - **Full Mobile gate:** the repository-wide test run reported 60 failures. A representative `launch_overlay_test.dart` failure was independently reproduced in untouched `LaunchOverlay` dispose code (deactivated widget ancestor lookup). This pre-existing failure remains unresolved, so the Mobile full-suite gate is not green and task completion/PR creation is blocked by the project rule. No Mobile code PR was opened.
  - **Manual fallback:** if stored booking line snapshots are missing or mismatched, the revised total remains unset and payment stays blocked for a manual price check. There is no automatic host price-entry workflow yet; retain as a follow-up/acceptance limitation.
  - **Preserved invariants:** paid/confirmed bookings are not silently repriced; a completed old-price payment preserves its original commitment. No real Stripe call, deployment, merge, or code PR occurred. The isolated D5 migration was applied only to `foxpassport_d5_acceptance_test`.
- **GitHub status and release baseline (read-only refresh 2026-12-18):** the supported elevated GitHub path succeeded without changing credentials or proxy settings. Issue #828 is OPEN and assigned to `rmValdez`. Release PRs API #826 (head `49fb7c64`), Web #584 (`dc7976fb`), and Mobile #709 (`bb2d159a`) are OPEN to `main`; exact-head CI checks returned success. API #796/#798 are ancestors of API release #813 merged to main, so the W1 behavior is already in the deployed API baseline; this D5 discrepancy is not newly introduced by #826. The #828 correction remains uncommitted and is absent from all three release PRs.
- **Next action:** resolve or formally disposition the known Mobile full-suite baseline failures, then complete the required review/checkpoint and open staging PRs only when all required checks pass. Keep #828 open and all release PRs unmerged.
- **Worktree state:** API branch `fix/d5-supplier-withdrawal-acceptance`, Web and Mobile branches `fix/d5-supplier-withdrawal-acceptance`; all code changes remain uncommitted and have no PR. Latest library resume point is pushed on `docs/rmValdez-foxpassport-workspace`.

- **Latest (checkpoint 2026-12-15, evening):** issue api#725 closed (merged to staging), Dev - Done.
  - **Merged into `staging`:** api#796 at `713ca5aa` (08:32 UTC, owner's account), before the formal review finished. Not on `main` or dev.
  - **Independent review:** WARN, no blockers. 12 of 14 checks passed. Two points:
    - **W1 (owner decision):** the check treats *any* declined or expired line as gone, not only a Supplier who left. A Supplier who declined the first invite, or an invite that expired, on a published package now blocks booking (409) instead of being asked again (the old api#459 behaviour). The changed api#459 test is justified by this wider rule, not masking another regression, but the rule is wider than the D5 wording. Narrowing it to real withdrawals needs a marker column (a migration).
    - **W2:** the price shown before booking still includes a withdrawn optional line; the booking itself charges correctly. A server-only fix would make the web subtract the line twice, so it needs a coordinated web/mobile change.
  - **Fixed after review:** a departed venue always blocks a booking, even on an old row marked optional, and the 409 message no longer says a Supplier "left". Commit `77633d62`, follow-up PR [api#798](https://github.com/FORHU/fox-passport-republic-api/pull/798) (open, not merged). D5 tests 19/19, type-check and lint clean.
  - **Next action:** owner decision on W1 and W2; owner review of api#798.

- **Now (2026-12-15):** built on API branch `fix/supplier-withdrawal-obligations`, worktree `active_workspace/_wt-api-d5`, from `staging` `ce3cd7d1` (which includes D3 and D6). Test database `foxpassport_d5_test`.
- **Gap 1, new bookings (high):**
  - **Reproduced first:** a booking made after the Supplier left an optional line still got a row for them.
  - **Fix:**
    - In `bookFromTemplate`, a line whose Supplier left (`declined` or `expired`) gets no row and isn't in the price.
    - A required line that was left refuses the booking (409 `PACKAGE_SUPPLIER_LEFT`).
    - Inside the booking transaction, the lines it books are read again and held `FOR SHARE`, so a booking that read the package before the Supplier left is refused, never made with them.
    - A booking and a withdrawal at the same moment always agree: either the booking is among what the Supplier owes, or it doesn't include them.
- **Gap 2, the Supplier is told what they still owe (high):** a `PACKAGE_SUPPLIER_OBLIGATIONS` notice with booking dates and references only, no Citizen details. It links to their requests page.
- **Gap 3, the Event Foxer is told which bookings are affected (high):** the existing "A Supplier left" notice now names the bookings still owed, with their ids in the metadata. Nothing is cancelled, and no Citizen is notified.
- **Gap 4, audit (medium):** `package.supplier.left` on the package, with the actor, line, type, listing, reason, note, whether the package reopened, and the open bookings.
- **Unchanged:**
  - existing bookings, unpaid and paid (no decline, no repricing, no `attentionSince`);
  - pending, unanswered requests;
  - ADR 0010 replacement, repricing, approval, deadline and refunds.
- **Changed test:** an api#459 unit test expected a required line its Supplier had declined to be asked again. Under D5 that booking is refused, so the test was updated to the new rule.
- **Tests:** `tests/supplier-withdrawal.integration.test.ts` (11 tests, 3 runs in a row). Locally: validate, RBAC, lint (0 errors), build and the full suite (356 files / 4,578 tests) passed.
- **PR:** [api#796](https://github.com/FORHU/fox-passport-republic-api/pull/796), commit `713ca5aa`, targets `staging`, closes #725. **CI passed** (Lint, Build & Test; Vercel). Mergeable. Board: In progress.
- **Next action:** CI on #796, then the owner’s review and merge decision. **Do not merge without the owner.** After a release: dev check (leave an optional line on a synthetic package, book, confirm no row).
- **Clients:**
  - API changes are additive: `openBookings` is added to the leave response, plus a new notice type and a new 409 code.
  - Mobile: the leave flow can optionally show `openBookings` (Paul).
  - Web: no leave screen, so no change.
- **Last verified:** 2026-12-15.
