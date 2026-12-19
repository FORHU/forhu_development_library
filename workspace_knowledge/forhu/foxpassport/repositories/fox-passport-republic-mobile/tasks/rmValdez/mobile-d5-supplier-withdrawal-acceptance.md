---
title: Mobile D5 supplier withdrawal price acceptance
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Mobile D5 supplier withdrawal price acceptance

## Status and resume point

- **State:** in progress
- **Done so far:** Filed and claimed [mobile#730](https://github.com/FORHU/fox-passport-republic-mobile/issues/730), then merged current `staging` into the existing D5 branch in its isolated worktree. Resolved six conflicts, keeping both D5 price review and staging item-booking/schedule behavior. Regenerated localizations from the merged ARB. Targeted ticket, supplier-withdrawal, and event-flow tests passed 76/76; full Mobile suite passed 2,677/2,677; D5-touched-file analysis and formatting passed. Created merge commit `3ff1e265`, pushed the branch, and opened [PR #731](https://github.com/FORHU/fox-passport-republic-mobile/pull/731). All CI steps passed (run [50461490549](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/50461490549)); two feature-isolation baseline annotations and the Node.js 20 deprecation are non-failing warnings. (rmValdez, 2026-12-19)
- **Next steps:** Request owner review. Leave the PR unmerged.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (checkpointed; no library PR); Mobile: `fix/d5-supplier-withdrawal-acceptance` in `active_workspace/_wt-cdx-mob-d5-supplier-withdrawal`, pushed at `3ff1e265`.
- **PR mode:** auto (visibility: ready); owner explicitly requested opening the PR and no merge.
- **Issues:** `fox-passport-republic-mobile#730` (https://github.com/FORHU/fox-passport-republic-mobile/issues/730), board status `In progress`.
- **Blockers and open questions:** Owner review is pending. Local Flutter is 3.44.9 while repository CI pins 3.47.7; local whole-repository analysis reported 24 info-level findings outside task-touched files. The PR's pinned-SDK formatting, analysis, feature-isolation, and test checks all passed.
- **Last verified:** 2026-12-19. Full `flutter test`: 2,677/2,677 passed. Focused tests: 76/76. D5-touched-file analysis: no issues. `git diff --check`: clean.

## Objective

Integrate the existing D5 supplier-withdrawal price-review work with current Mobile `staging`, preserve concurrent staging features, and prepare a reviewable PR. Citizens must see updated booking totals and explicitly accept revised prices before continuing; cases requiring manual price review must not offer an accept action.

## Affected repositories

- `fox-passport-republic-mobile`: supplier-withdrawal review UI, booking client, event package display, localizations, and regression tests.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-19-mobile-d5-supplier-withdrawal-acceptance/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-19-mobile-d5-supplier-withdrawal-acceptance/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-19-mobile-d5-supplier-withdrawal-acceptance/diagrams.md)

## Requirements

- **In scope:** integrate current `staging` into the D5 branch, resolve overlapping edits while preserving each side's behavior, validate supplier-withdrawal acceptance UI and event-package availability, run Mobile tests and analysis, open a PR to `staging`.
- **Out of scope:** merging the PR, deploying, changing API behavior, redesigning Mobile, or modifying other developers' worktrees/databases/Redis.

## Acceptance criteria

- Supplier withdrawal displays the server-provided revised total and offers acceptance only when automatic price review is available.
- Accepting uses the booking endpoint and refreshes booking state; manual review has no accept button.
- D5 and current staging behavior coexist without conflict markers or unrelated formatter churn.
- Full Mobile tests pass, task-touched files analyze cleanly, and the PR targets `staging` and remains unmerged.

## Testing requirements

- D5 ticket and withdrawal tests, event-flow tests, full `flutter test`, `flutter analyze` on task-touched Dart files, `git diff --check`, and PR checks after opening.

## Dependencies and open questions

- Owner review is required before merging.

## Implementation notes

- The price-review endpoint and acceptance route are read by `TicketsRepository`; ticket realtime invalidations refresh open review state.
- Event-package parsing omits withdrawn suppliers from included items and records their count for the event details notice.
- The `staging` merge included concurrent booking item and schedule-conflict work; both sets of API endpoints and ticket actions were retained.

## QA outcomes

- **Passed:** ticket / replacement coverage plus D5 supplier-withdrawal and event-flow tests, 76/76 total.
- **Passed:** full Mobile Flutter test suite, 2,677/2,677.
- **Passed:** analysis on 10 D5-touched Dart files; no issues found.
- **Informational:** repository-wide `flutter analyze` exits 1 with 24 info-level lints on merged staging files; no task-touched files are reported.
- **Passed:** `git diff --check` and `git diff --cached --check`.
- **Passed:** PR #731 CI (format, analyze, feature isolation, and full tests). **Pending:** owner review.

## Known limitations

- No phone/device verification was performed.
- PR CI has not run yet.

## Permanent documentation updated

- [Mobile D5 architecture](../../deliverables/rmValdez/2026-12-19-mobile-d5-supplier-withdrawal-acceptance/architecture.md)
