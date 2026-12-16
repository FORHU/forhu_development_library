---
title: Scaffold mirror-app-v3 from flutter_template_v1
status: active     # active until State is done, then archived
updated: 2026-12-16
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Scaffold mirror-app-v3 from flutter_template_v1

## Status and resume point

- **State:** in progress
- **Done so far:** created issue #1 (rmValdez, 2026-12-16); created `staging` on GitHub from `main` 169d3e6 (rmValdez, 2026-12-16); created task branch `chore/scaffold-from-template` from `origin/staging` (rmValdez, 2026-12-16); scaffolded the deliverables package (rmValdez, 2026-12-16); copied the template from its `main` 5e15e75 without history, leaving out `LICENSE`, `linux/`, `macos/`, `windows/`, `.idea/`, `*.iml` (rmValdez, 2026-12-16); renamed the package to `mirror_app`, the app ID to `com.forhu.mirror`, and the display name to "Mirror" (rmValdez, 2026-12-16); removed `home`, `quiz`, `worldMap`, `profile` and their tests, and added `lib/shared/pages/placeholder_home_page.dart` with logout; the bottom nav is hidden while there's only one tab (rmValdez, 2026-12-16); added `camera` ^0.12.2, the Android `CAMERA` permission, and the iOS camera/microphone usage strings (rmValdez, 2026-12-16); CI now runs on `staging` too and builds web; env examples point at `mirror-api-v2` (`http://localhost:3001/api`); `pubspec.lock` is now tracked; README header updated (rmValdez, 2026-12-16); PR #2 merged into `staging` by rmValdez (1454cb6), and CI on `staging` passed; issue #1 closed (merged to staging) and moved to `Done` (rmValdez, 2026-12-16); `staging` → `main` PR #3 merged by rmValdez (7e14ece), CI on `main` passed, and `staging` and `main` have identical trees; board 43 cleaned to Mirror-only (rmValdez, 2026-12-16)
- **Next steps:** 1) manual launch check in Chrome (mobile viewport) and on an Android device/emulator: copy `env/dev.example.json` to `env/dev.json`, then `flutter run -d chrome --dart-define-from-file=env/dev.json`; you should see the login screen. If it passes, set State to done; if not, open a `fix/` branch from `staging`; 2) separate tasks: the cosmetics plan for v3, matching auth to v2 QR pairing, and registering the new Mirror v3 API repository when it exists
- **Working branches:** library: `docs/rmValdez-mirror-workspace` (PR [#209](https://github.com/FORHU/forhu_development_library/pull/209) merged; later doc commits synced to `staging` and `main` by the sync workflow); `mirror-app-v3`: work delivered to `staging` (1454cb6) and `main` (7e14ece) via PRs [#2](https://github.com/FORHU/mirror-app-v3/pull/2) and [#3](https://github.com/FORHU/mirror-app-v3/pull/3); the local clone is still on `chore/scaffold-from-template` (clean, fully merged), so start new work from `origin/staging`
- **PR mode:** `auto` (visibility: `ready`; inherits from the project README)
- **Issues:** `mirror-app-v3#1` (https://github.com/FORHU/mirror-app-v3/issues/1), board `FORHU` project 43, status `Done`, closed (merged to staging)
- **Blockers and open questions:** how v3 login will work with v2 (socket token delivery, ADR 0002; the template's REST login is kept for now); the cosmetics source is still undecided (separate task). Scope is limited to the initial template and the plan, per the developer on 2026-12-16.
- **Last verified:** 2026-12-16

## Objective

Give `mirror-app-v3` a working Flutter base from `rmValdez/flutter_template_v1` for Android, iOS, and mobile web, ready for the cosmetics feature.

## Affected repositories

- `mirror-app-v3`: receives the adapted template

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-16-scaffold-from-template/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-16-scaffold-from-template/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-16-scaffold-from-template/diagrams.md)

## Requirements

- **In scope:** the issue #1 checklist (copy, rename, app IDs, remove samples, CI with web build, camera deps, env config)
- **Out of scope:** the cosmetics feature; matching auth to v2 pairing; API changes

## Acceptance criteria

See issue #1 and [deliverables.md §3](../../deliverables/rmValdez/2026-12-16-scaffold-from-template/deliverables.md).

## Testing requirements

`flutter analyze`, `dart format --output=none --set-exit-if-changed .`, `flutter test`, `flutter build web --release`, `flutter build apk --debug`, a manual launch in Chrome (mobile viewport) and on Android, and `/code-reviewer`.

## Dependencies and open questions

The template repository is private (`rmValdez`); other team members may not be able to read it, but v3 gets a copy, so this doesn't block anyone.

## Implementation notes

Copy the files with `git archive` (no template history). Keep v3's `LICENSE`.

## QA outcomes

Run on 2026-12-16 (Flutter 3.44.2, Windows):

- `flutter gen-l10n`: passed
- `dart format --output=none --set-exit-if-changed .`: passed (77 files, 0 changed)
- `flutter analyze`: passed (no issues) after `dart fix --apply --code=directives_ordering`, which re-sorted the imports changed by the rename (20 files)
- `flutter test`: passed (20 tests)
- Cross-feature import check (CI script): passed
- `flutter build web --release`: passed
- `flutter build apk --debug`: passed
- Manual launch in Chrome / Android: pending
- `/code-reviewer`: pending
- CI on GitHub (PR #2): first run failed: CI installed the latest stable Flutter (3.47+), which deprecates `package:flutter/material.dart`, and the analyzer fails on that. Fixed by pinning CI to `flutter-version: '3.44.2'` (f7135e3); re-run passed (build_and_test, 2m51s).

## Known limitations

- `image_picker` was not added; `camera` alone covers live capture on web and native. Add `image_picker` with the cosmetics task if gallery upload is needed.
- A single `BASE_URL` is used for both REST and Socket.IO (template behaviour). v2 uses the same host, so no separate socket URL was added.
- CI is pinned to Flutter 3.44.2. Raising it past 3.47 requires migrating from `package:flutter/material.dart` to `material_ui` (a separate task). The template repository has the same latent CI failure.
- The template's docs (`SYSTEM_ARCHITECTURE.md`, `DESIGN_SYSTEM_AND_INTEGRATION.md`, `docs/`) still describe the template in general terms.

## Permanent documentation updated

- [mirror-app-v3 README](../../README.md) (template recorded)
