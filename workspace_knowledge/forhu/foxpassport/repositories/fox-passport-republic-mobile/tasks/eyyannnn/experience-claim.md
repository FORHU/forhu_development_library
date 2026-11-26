---
title: Years of experience capped at 30, with a CV-backed claim up to 50 (mobile#535)
status: done
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Years of experience capped at 30, with a CV-backed claim up to 50 (mobile#535)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Issue mobile#535; branch `feat/experience-claim` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-experience` (eyyannnn, 2026-11-26)
  - `experience.dart` (cap 30, claim 50, brackets, claim problems); drafts carry `claimingExperience` (Provider: `experienceCv`; others: `portfolioFile` as the CV); `ApplyYearsOfExperience` in both wizards refuses over-limit typing, shows the claim box, bracket, CV (PDF only); Event Foxer documents step names the portfolio slot as the CV and requires it during a claim; review shows "40+ (CV attached)"; Event Foxer years sent as a number (eyyannnn, 2026-11-26)
  - PR [mobile#536](https://github.com/FORHU/fox-passport-republic-mobile/pull/536) → `staging` (`Closes #535`), card in Dev - Done, CI `build_and_test` passed (eyyannnn, 2026-11-26)
- **Next steps:**
  1. Review of mobile#536; on merge, move #535 to To QA.
  2. Then remove the worktree (`git -C active_workspace/fox-passport-republic-mobile worktree remove ../fox-passport-republic-mobile-experience`).
  3. Next from the API/web comparison: the small bundle (inbox "Sent a post", "venue · city" on event cards, contact number with country code), then reschedule, post counters, comment reactions.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/experience-claim` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#535` (https://github.com/FORHU/fox-passport-republic-mobile/issues/535), board status `Dev - Done`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

Match api#508 / app#441 (api#423): years of experience 0–30; 31–50 only with a PDF CV with references, sent as `portfolioFile`; over 50 refused. The app accepted up to 100 with no CV, so 31+ failed on submit.

## Affected repositories

- `fox-passport-republic-mobile`: roles domain (`provider_application.dart`, `role_application.dart`, new `experience.dart`), the Provider wizard, the role wizard, l10n.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-26-experience-claim/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-26-experience-claim/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-26-experience-claim/diagrams.md)

## Requirements

- **In scope:** the years field, the claim box, the CV, the bracket line, the review line, for Provider, Event Foxer and Event Coordinator.
- **Out of scope:** admin review (web), the API.

## Acceptance criteria

- Typing over 30 is refused with "Maximum is 30 years. More than that? Tick the box below." and the claim box appears.
- Ticked: up to 50, the bracket shows, a PDF CV is required; a non-PDF is refused; 30 or less shows "Enter more than 30 years, or untick the box".
- The application sends `experience` and the CV as `portfolioFile`; the review shows "40+ (CV attached)".

## Testing requirements

gen-l10n, `dart format`, `flutter analyze` clean, `flutter test` passing.

## QA outcomes

- `flutter gen-l10n`, `dart format` (no changes), `flutter analyze`: no issues; `tools/check_feature_isolation.sh`: no new cross-feature imports.
- `flutter test`: 2016 passed (new `experience_test.dart`, Provider wizard claim and review tests, Event Foxer claim test).
- CI `build_and_test` on mobile#536: passed.
- Not checked on a phone or end to end against the API.
