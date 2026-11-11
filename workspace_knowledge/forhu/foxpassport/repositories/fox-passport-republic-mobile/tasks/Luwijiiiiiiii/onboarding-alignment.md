---
title: Fix element alignment across the onboarding screens
status: done
updated: 2026-11-11
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Fix element alignment across the onboarding screens

## Status and resume point

- **State:** done
- **Done so far:** issue #374 created; branch `fix/onboarding-alignment` from `origin/staging` (`f8222d8`); audited every step from widget-test renders at 360dp and 600dp and fixed five misalignments (see Implementation notes); `/code-reviewer` passed, both suggestions applied (`IntrinsicHeight` only in two-column mode, regression test `test/features/onboarding/onboarding_alignment_test.dart`); developer checked the alignment fixes on a device; committed `921e247` and opened [PR #378](https://github.com/FORHU/fox-passport-republic-mobile/pull/378) to `staging`, CI `build_and_test` passed (5m10s) (Luwijiiiiiiii, 2026-11-11).
- **Next steps:**
  1. PR #378 review and merge (manual); on merge, close #374.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/onboarding-alignment` (pushed, working tree clean)
- **PR:** https://github.com/FORHU/fox-passport-republic-mobile/pull/378 (to `staging`): open, awaiting review. CI `build_and_test`: passed.
- **PR mode:** `auto` (visibility: `ready`; default, none recorded in the README)
- **Issues:** `fox-passport-republic-mobile#374` (https://github.com/FORHU/fox-passport-republic-mobile/issues/374), board status `Dev - Done`, closed (merged to staging: PR #378, merged by rmValdez, 2026-11-11)
- **Blockers and open questions:** none
- **Last verified:** 2026-11-11

## Objective

Elements on the mobile onboarding flow are not aligned consistently. Make every element on every onboarding step align properly.

## Affected repositories

- `fox-passport-republic-mobile`: onboarding feature UI (`lib/features/onboarding/presentation/`)

## Requirements

- **In scope:** Profile, Intent and Roles steps; top bar and stepper; `StepCard`, `StepHeader`, `StepFooter`; onboarding fields; role details sheet. Spacing from `lib/theme/tokens/` only.
- **Out of scope:** onboarding logic, routing, copy, and API changes.

## Acceptance criteria

- Each step's elements share consistent horizontal edges and alignment.
- Spacing uses `AppSpacing` tokens (no ad-hoc margins).
- Top bar, stepper and footer line up with the step content.
- No overflow or misalignment on small (360dp) and large phone widths.

## Testing requirements

`dart format --output=none --set-exit-if-changed .`, `flutter analyze` (0 issues), onboarding widget tests; visual check on device or emulator.

## Dependencies and open questions

None.

## Implementation notes

- `BackAction` (Interests and Roles footers): no horizontal button padding, so the arrow lines up with the card content edge (was ~10dp in).
- Top bar "Home": vertical-only padding, so it lines up with the card's left edge (was 4dp in).
- Interests options: icon, title and arrow share one top line (icon was centred against a 2–3 line text block).
- Role card: status badge vertically centred on the icon tile (was top-aligned).
- Roles grid (two columns at >= 520dp): `Wrap` replaced by rows of `IntrinsicHeight` (two-column mode only) so cards in a row share one height and an odd last card stays in the left column (was centred). The gap is now `AppSpacing.sm` (8dp, was 10dp).
- New spacing uses `AppSpacing`; the existing hard-coded values elsewhere in the feature were left as is (out of scope).

## QA outcomes

- 2026-11-11: before/after renders of all steps at 360dp and 600dp from a throwaway widget test (not committed): alignment fixed as above.
- 2026-11-11: `dart format` passed; `flutter analyze` no issues; `flutter test` all 1608 passed.
- 2026-11-11: new `onboarding_alignment_test.dart`: 5 pass; against the original code 4 fail (the one-column guard passes on both), so it catches the regressions.
- 2026-11-11 (after review fixes): `dart format lib test` passed; `flutter analyze` no issues; `flutter test` all 1613 passed.
- 2026-11-11: on-device check of the alignment fixes by the developer: fine. The later `IntrinsicHeight` cleanup is covered by the tests.
- 2026-11-11: PR #378 CI `build_and_test`: passed (5m10s).

## Known limitations

## Permanent documentation updated
