---
title: D5 supplier leaving a package — obligations, notices, audit, no new commitments
status: done
updated: 2026-12-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex (active execution; Claude Code historical contributor; Claude verified closure 2026-12-27 at rmValdez's request)
issues: [fox-passport-republic-api#725, fox-passport-republic-api#828, fox-passport-republic-mobile#722]
prs: [fox-passport-republic-api#796, fox-passport-republic-api#798, fox-passport-republic-api#832, fox-passport-republic-app#585, fox-passport-republic-mobile#726, fox-passport-republic-mobile#731]
---

# D5: a Supplier leaving a package

The owner approved the four-gap scope on 2026-12-15. The business rules and the check against the code are in the [D5 design record](../../deliverables/rmValdez/2026-12-15-decision-brief/d5-supplier-withdrawal-design.md). Issue: [api#725](https://github.com/FORHU/fox-passport-republic-api/issues/725). This builds on ADR 0010 and DEC-006 and rebuilds none of them.

## Status and resume point

### Closure verification (2026-12-27, Claude, at rmValdez's request)

- **Done.** Every D5 PR is merged to `staging`: API #796, #798 and #832 (2026-12-19); Web #585 (2026-12-19); Mobile #731 (2026-12-19) and LaunchOverlay fix #726.
- **Re-verified** on API `staging` `5b1331c5` in a fresh isolated test DB (`foxpassportrepublic_claude_qa1227_test`). These suites passed, as part of a 32-file / 256-test targeted run with no failures: supplier-withdrawal, suppliers-not-ready, supplier-decline, payment.awaiting-suppliers and refund.supplier-not-replaced.
- **Issues:** closed api#828 (fixed by #832) and mobile#722 (fixed by #726), both merged to `staging`. api#725 was already closed.
- **Still open:** delivery to `main` is the owner's decision.

### Latest execution refresh (2026-12-18)

- **API:** W1/W2 implementation remains on `fix/d5-supplier-withdrawal-acceptance`; full API suite passed 371 files / 4,697 tests and D5 acceptance passed. A later standalone TypeScript check initially saw stale Prisma types; running `pnpm prisma generate` followed by `pnpm exec tsc --noEmit` passed (2026-12-18). Architecture, RBAC, lint, and Prisma client generation were previously recorded as passing. Isolated migration applies only to `foxpassport_d5_acceptance_test`.
- **Web corrective acceptance fix:** Review found that a withdrawn required supplier was rejected by the API but the Web booking configuration still exposed its normal booking action and could list a withdrawn required service as included. The D5 Web branch now names withdrawn items, separates optional removals from required blockers, hides withdrawn required services from the included list, and disables booking while a required supplier is withdrawn. Added `supplierWithdrawal.test.ts` (3/3); full Web TypeScript and targeted ESLint passed; Prettier was applied. Post-correction full Web suite passed 286 files / 2,039 tests; production build passed with the documented local API URL supplied process-only. The build compiled, type-checked, and generated all 55 static pages.
- **Mobile regression and D5 acceptance:** the original D5 branch full suite had 2,559 passed / 60 failed. Clean staging after `flutter gen-l10n` reproduced 60 LaunchOverlay lifecycle errors plus 3 VoiceRecorderBar errors (2,552 passed / 63 errored). The separate #722 fix adds guarded ticker disposal and a disabled-overlay teardown assertion. On that branch, LaunchOverlay passed 7/7; all eight formerly affected files passed 70/70; one full run had 2,614/2,615 pass with an intermittent VoiceRecorderBar failure, while that file independently passed 9/9. A disposable worktree combining clean staging, D5 changes, and the #722 fix then passed D5 focused event/ticket/realtime/shell coverage 75/75 and the complete Mobile suite **2,620/2,620**. The standalone VoiceRecorderBar issue did not recur. Existing D5 worktree remains untouched. Mobile D5 functional and full-suite verification is green on the corrected baseline. Booking realtime invalidation refreshes an open price-review card.
- **Mobile dependency check:** `pubspec.yaml` declares `record: ^7.2.0`; `pubspec.lock` and `.dart_tool/package_config.json` resolve `record 7.2.0`. `dart --suppress-analytics pub get --offline --enforce-lockfile` passed. No dependency or lockfile change was needed.
- **Gate:** Corrected combined Mobile full suite passed 2,620/2,620. D5 Mobile PR depends on Mobile #722 and should be reviewed after that fix; do not merge either without owner approval. API #828 remains open; API, Web, and Mobile D5 PRs are to remain separate.
- **Next:** Web #585 and Mobile #726 CI passed; API #832 test job is still running after lint, architecture, RBAC, and build passed. Obtain owner review and approval before any merge/deployment. After #726 is integrated into staging, update the D5 Mobile branch and open its separate PR, rerunning full Mobile verification.

- **Execution handoff and acceptance refresh (2026-12-18):** Codex is the active agent, as authorized by the owner; `rmValdez` remains the human owner. Historical Claude Code authorship, findings, and branches are preserved below. The approved W1/W2 corrective implementation is present locally in API, Web and Mobile.
  - **W1:** API worktree `active_workspace/_wt-api-d5-supplier-withdrawal-acceptance` adds nullable `supplierWithdrawnAt`, an audit-backed migration, and marker-based booking lock/filtering. Ordinary declines/expiry remain retryable; actual withdrawals are excluded or block new booking according to required/optional status. API full suite passed (371 files / 4,697 tests); focused D5 acceptance passed 17 tests; TypeScript, architecture and RBAC checks passed; lint had 0 errors and 6 pre-existing warnings. Prisma Client generation passed.
  - **W2:** API snapshots old/revised totals from booking lines, pauses unpaid payment while review is pending, invalidates open attempts, and exposes owner-scoped review/accept endpoints. Web shows an explicit price-review step and enables payment only after acceptance. Mobile displays the unavailable-item notice and price-review action, refreshing booking and ticket state after acceptance. Web suite passed (285 files / 2,036 tests), Web production build passed, and focused package tests passed (15/15). Mobile focused D5 tests passed (24/24) and analysis/formatting passed.
  - **Full Mobile gate:** Corrected combined D5 + LaunchOverlay suite passed 2,620/2,620. The 60 prior staging teardown errors are resolved; no VoiceRecorderBar failure recurred. D5 Mobile can be prepared for review after the dependent #722 PR is established.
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
