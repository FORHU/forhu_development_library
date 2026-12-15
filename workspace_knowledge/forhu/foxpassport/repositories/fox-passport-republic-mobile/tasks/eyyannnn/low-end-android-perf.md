---
title: Smooth on low-end Android phones (mobile#585)
status: active     # active until State is done, then archived
updated: 2026-12-14
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Smooth on low-end Android phones (mobile#585)

## Status and resume point

- **State:** in progress: PR open to `staging` (https://github.com/FORHU/fox-passport-republic-mobile/pull/667), card Dev - Done; the minimum requirements await the owner's confirmation (eyyannnn, 2026-12-15). The notes below about the uncommitted patch are superseded.
- **Done so far:** (eyyannnn, 2026-12-07)
  - Read the code for causes: fonts fetched at runtime, Stripe awaited before the first screen, three poster images decoded at full size, a WebView globe on home and search; R8 is already on.
  - Wrote the quick-win patch and applied it in the perf worktree; analyze clean.
  - Measured on a real low-end phone (realme RMX3231, 1.8 GB, 32-bit ARM, profile build, five cleared-data first launches each): time to the first frame about 5.30 s before and 5.39 s after, so the quick wins don't change it. About 4.3 s of it is building the first screen, with a janky frame of 4.3 to 4.6 s in 5 of 10 runs. No bundled-font error in the after runs.
- **Paused work (eyyannnn, 2026-12-14):** first launch after clearing data waits about 4 s on `SharedPreferences` (Android main thread blocked); a warm launch is 0.4 s to the first frame. Moving Stripe after the first frame and full AOT did not change it; the system trace did not include the app's process, so the cause is unknown. Temporary timing logs removed from the perf worktree (analyze clean). **Min-requirements work, uncommitted in the worktree, not run on a device:** `minSdk 26` (Android 8), `MainActivity.kt` channel `com.forhu.foxpassport/device` returning RAM and free storage, `lib/core/services/device_requirements.dart` (3 GB RAM = under 2600 MB reported, 1 GB free storage), `lib/shared/widgets/unsupported_device_app.dart`, hook in `bootstrap.dart`, 4 unit tests pass. The user asked for numbers that keep the app smooth, but smoothness at 3 GB / Android 8 is not measured. Not yet decided by the user: final numbers. Branch is about 90 commits behind staging.
- **Next steps:**
  1. Trace the first frame on the phone (DevTools timeline, Impeller on and off) to find what takes the 4.3 s (guess: the welcome carousel's painting or shader compilation).
  2. Fix the cause, then re-measure the same way.
  3. Measure memory and release size; then commit the quick wins with the numbers (or as a small cleanup PR).
  4. Follow-up issue: a low-end mode (still image for the globe; no blur or repeating animations on low-RAM phones).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `perf/low-end-android` (from `origin/staging`, worktree `fox-passport-republic-mobile-perf`; the patch is applied and uncommitted, `google_fonts/` untracked; no PR)
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-mobile#585` (https://github.com/FORHU/fox-passport-republic-mobile/issues/585), board status `In progress`
- **Blockers and open questions:** none blocking. The phone is at about 12% battery and charging over USB; it has the perf profile build installed, not the invitation build.
- **Last verified:** 2026-12-07

## Objective

Make the app start and run smoothly on cheap Android phones, with before/after numbers.

## Affected repositories

- `fox-passport-republic-mobile`: start-up, fonts, images, the first screen.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-07-low-end-android-perf/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-07-low-end-android-perf/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-07-low-end-android-perf/diagrams.md)

## Requirements

- **In scope:** measuring on a real low-end phone; fixing what the numbers show.
- **Out of scope for this issue:** the low-end mode (follow-up).

## Acceptance criteria

See [mobile#585](https://github.com/FORHU/fox-passport-republic-mobile/issues/585). Start-up no slower than today, with before/after numbers recorded.

## Testing requirements

`flutter analyze`, `dart format` on `lib` and `test`, `flutter test`; measured on the real phone.

## Dependencies and open questions

None.

## Implementation notes

Use `flutter run --profile --trace-startup -d <phone> -t lib/main_prod.dart` for the time to first frame; clear the app's data before each run (`adb shell pm clear com.forhu.foxpassport`). A 32-bit phone needs a `--target-platform android-arm` release build, and an x86_64 emulator cannot run an arm64 build.

## QA outcomes

Baseline and after as above. Memory and release size not measured.
