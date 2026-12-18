---
title: LaunchOverlay dispose lifecycle defect
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# LaunchOverlay dispose lifecycle defect

## Status and resume point

- **State:** in progress
- **Done so far:** Reviewed discovery feedback and scoped this Mobile fix separately from D5. Created/claimed [mobile#722](https://github.com/FORHU/fox-passport-republic-mobile/issues/722), linked it to Project 29, and reproduced 60 LaunchOverlay deactivated-widget errors on clean staging after `flutter gen-l10n`. Confirmed default-disabled init skips lazy ticker creation while dispose reads the ticker; production bootstrap currently enables animation. Added a disabled-overlay teardown assertion and guarded ticker disposal with `_on`. LaunchOverlay tests passed 7/7; all eight formerly affected test files passed 70/70. Full fix worktree: 2,614/2,615 on one run due to unrelated intermittent VoiceRecorderBar; that file independently passed 9/9. A disposable clean staging + D5 + #722 combined worktree passed the full Mobile suite 2,620/2,620 and D5 focused coverage 75/75. Generated localization outputs were generated from committed ARB per repo CI and are included. No merge or deployment.
- **Next steps:** Wait for CI on Mobile PR #726; review any failures. Keep the PR open for owner review and do not merge/deploy without approval. After #726 is merged to staging by the owner, prepare/open the separate D5 Mobile PR from the pushed D5 commit; resolve generated-l10n overlap and rerun full Mobile tests. Update the Development Library checkpoint with final CI.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (checkpoint pending); Mobile issue branch `fix/mobile-launchoverlay-dispose-722` at commit `2ed897f`, PR [#726](https://github.com/FORHU/fox-passport-republic-mobile/pull/726) to staging, CI pending. Original D5 worktree remains untouched and its separate commit is on `fix/d5-supplier-withdrawal-acceptance`; D5 Mobile PR waits for #726.
- **PR mode:** auto (visibility: ready)
- **Issues:** `fox-passport-republic-mobile#722` (https://github.com/FORHU/fox-passport-republic-mobile/issues/722), board status `In progress`; related feature #684. D5: API #828.
- **Blockers and open questions:** Local full verification passed in the combined D5 + fix worktree (2,620/2,620). CI for PR #726 is pending. One earlier standalone full run showed one unrelated intermittent VoiceRecorderBar error, which did not recur in standalone voice tests or the final combined full suite. Owner review/merge remains required; no deployment.
- **Last verified:** 2026-12-18. Clean staging baseline 2,552/2,615 passed (60 lifecycle errors, 3 VoiceRecorderBar errors). Fix branch LaunchOverlay 7/7; eight affected files 70/70; combined D5 + fix full suite 2,620/2,620. D5 combined focused coverage 75/75. Dart formatting passed; targeted analyzer had two pre-existing informational `discarded_futures` findings at unchanged lines. `git diff --check` passed.

## Objective

Fix LaunchOverlay disposal when animation is disabled, after reproducing the failing staging baseline and confirming the shared failure signature. Preserve enabled launch, auth, retry, and routing behavior. Do not skip tests or weaken assertions.

## Affected repositories

- `fox-passport-republic-mobile`: LaunchOverlay lifecycle and widget regression tests.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-18-launchoverlay-dispose-lifecycle/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-18-launchoverlay-dispose-lifecycle/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-18-launchoverlay-dispose-lifecycle/diagrams.md)

## Requirements

- **In scope:** reproduce the staging failure, fix ticker lifecycle safely, test disabled teardown and enabled animation behavior, full Mobile suite, D5 re-verification, separate PR preparation.
- **Out of scope:** Mobile redesign, animation redesign, auth or navigation changes, merging or deploying.

## Acceptance criteria

See [Mobile#722](https://github.com/FORHU/fox-passport-republic-mobile/issues/722). Both affected and full Mobile tests must pass before marking done.

## Testing requirements

Run the previously affected eight test files, LaunchOverlay tests, and complete `flutter test`; do not skip/suppress any failing tests. Run relevant analysis/format checks.

## Dependencies and open questions

Flutter SDK lock must become available. Corrected D5 verification and PR order depend on a verified LaunchOverlay fix.

## QA outcomes

- Source inspection: **passed** for identifying the conditional initialization path and current production override.
- Clean staging baseline: **completed** after `flutter gen-l10n`; 2,552 passed, 63 errored (60 LaunchOverlay lifecycle exceptions; 3 VoiceRecorderBar errors in the full run, standalone voice file 9/9).
- Regression and fix: LaunchOverlay **7/7**; all eight affected files **70/70**; combined full suite with D5 **2,620/2,620**; combined D5 focused suites **75/75**. One earlier standalone full run had 1 intermittent VoiceRecorderBar failure, which did not recur in targeted or combined full runs. Dart format and diff hygiene passed; analysis had 2 informational findings at unchanged call sites.

## Known limitations

Production bootstrap currently enables the animation. The guarded disposal is verified on all affected paths and in the complete combined Mobile suite.

## Permanent documentation updated

- [LaunchOverlay lifecycle architecture](../../deliverables/rmValdez/2026-12-18-launchoverlay-dispose-lifecycle/architecture.md)
