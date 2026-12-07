---
title: Provider application: the role switch reads as a kind of Provider work (mobile#526)
status: done
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Provider application: the role switch reads as a kind of Provider work (mobile#526)

## Status and resume point

- **State:** done (code and automated checks; merged into `staging` 2026-11-26; waiting for QA)
- **Done so far:**
  - Issue mobile#526; branch `fix/provider-work-kind-switch` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-work-kind` (the main clone holds the local test branch `test/provider-links-and-categories` with an uncommitted fix for mobile#521) (eyyannnn, 2026-11-26)
  - `ApplyRoleSwitch` asks "What kind of work do you do?" with "Gear & services" / "Event coordination" (l10n `applyWorkKindQuestion`, `applyWorkKindGear`, `applyWorkKindCoordination`); the Event Coordinator intro keeps the "Provider Foxer" eyebrow; tests on both intros (eyyannnn, 2026-11-26)
  - PR [mobile#527](https://github.com/FORHU/fox-passport-republic-mobile/pull/527) → `staging` (`Closes #526`), card in Dev - Done, CI `build_and_test` passed (eyyannnn, 2026-11-26)
- **Next steps:**
  1. Merged (mobile#527, 2026-11-26); #526 closed, card in Merged at staging (QA moves it to To QA).
  2. Then remove the worktree (`git -C active_workspace/fox-passport-republic-mobile worktree remove ../fox-passport-republic-mobile-work-kind`); the branch stays.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/provider-work-kind-switch` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#526` (https://github.com/FORHU/fox-passport-republic-mobile/issues/526), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

After picking Provider Foxer, the application's first screen showed "Provider Foxer | Event Coordinator" as if they were two roles, and the Event Coordinator tab changed the eyebrow. Event Coordinator (`organizer`) is the only kind of Provider work that is its own server role (gear, services and performers are all `providerFoxer`; `gearFoxer`, `serviceFoxer`, `performerFoxer` are retired). The switch should read as a choice of work inside Provider Foxer.

## Affected repositories

- `fox-passport-republic-mobile`: `ApplyRoleSwitch` / `ApplyIntro` (`roles/presentation/widgets/apply_wizard.dart`), the coordinator intro in `role_wizard_page.dart`, l10n.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-26-provider-work-kind-switch/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-26-provider-work-kind-switch/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-26-provider-work-kind-switch/diagrams.md)

## Requirements

- **In scope:** the question above the switch, the tab labels, the eyebrow on the coordinator intro.
- **Out of scope:** the role sent to the server, application steps, the role picker, the web app.

## Acceptance criteria

- Both intros show the eyebrow "Provider Foxer" and the question "What kind of work do you do?".
- Tabs read "Gear & services" and "Event coordination"; tapping one opens the other application as before.

## Testing requirements

gen-l10n, `dart format`, `flutter analyze` clean, `flutter test` passing.

## QA outcomes

- `flutter gen-l10n`, `dart format` (no changes), `flutter analyze`: no issues.
- `flutter test`: 1957 passed; roles suite re-run after the final test tidy-up, 80 passed.
- CI `build_and_test` on mobile#527: passed.
- Not checked on a phone.
