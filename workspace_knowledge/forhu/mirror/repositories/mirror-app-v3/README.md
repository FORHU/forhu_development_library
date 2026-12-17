---
title: mirror-app-v3
status: active     # active | archived
updated: 2026-12-16
created_by: rmValdez   # who created this document
updated_by: [rmValdez]          # everyone who changed it after it was created; add yourself, never remove anyone
---

# mirror-app-v3

## Role

- **URL:** https://github.com/FORHU/mirror-app-v3 (also in the project README's Repositories table)
- **Responsibility:** A new Flutter app built from one codebase for Android, iOS, and mobile web, with a simple UI. Earlier versions provide ideas; v3 does not inherit their flows. Planning will decide whether to reuse visual design and which features to build (see the project README's [Open decisions for v3](../../README.md#open-decisions-for-v3)).
- **Depends on:** the new Mirror v3 API (to be created). Until then, the dev config points at `mirror-api-v2`.

## Setup and commands

The repository has not been scaffolded yet; it contains only `README.md`, an MIT `LICENSE`, and a Flutter `.gitignore`. Local SDK verified on 2026-12-16: Flutter 3.44.2 (stable), Dart 3.12.2.

- **Starting template:** https://github.com/rmValdez/flutter_template_v1 (private; `main`). It provides feature-first clean architecture (`lib/features/<feature>/data|domain|presentation`), Riverpod 3, go_router 17, dio (with a web adapter that sends cookies), `socket_io_client`, `flutter_secure_storage` + `shared_preferences`, l10n (ARB), a `web/` target, mocktail tests, and CI (format, analyze, a cross-feature import check, tests).
- **Template commands** (from its CI): `flutter pub get`, `flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, `flutter test`. Entry points: `lib/main_dev.dart` and `lib/main_prod.dart`, with `env/dev.example.json` and `.env.example`.
- **To adapt when copying:** rename the `flutter_template` package (update the CI import check, which hardcodes `package:flutter_template/`); change the Android `com.example.flutter_template` ID and the iOS bundle ID; remove the sample features (`home`, `quiz`, `worldMap`, and `profile` if unused); point the CI triggers at the branch PRs target (they're `main` only now); add a `flutter build web` CI step; add `camera`/`image_picker` for skin capture. Done in the scaffold task; sign-in is still the template's (see Open decisions).

## Branch and pull request rules

The repository has no `AGENTS.md` or `CLAUDE.md` yet.

- **Base branch:** `staging`, created from `main` on 2026-12-16 (rmValdez). Task branches start from `staging` and PRs target it; `main` is for delivery.
- **PR mode:** `auto` (visibility: `ready`; inherits from project README unless overridden via `/configure-pr`)
- **CI:** Flutter CI (`.github/workflows/flutter_ci.yml`) on pushes and PRs to `staging` and `main`; Flutter pinned to 3.44.2

## Quirks and gotchas

Planning notes for mobile web (verify while scaffolding):

- Camera capture on web requires HTTPS, and support on iOS Safari is weaker.
- Uploading a photo straight to S3 from the browser needs S3 CORS rules for the web domain (native apps don't).
- `flutter_secure_storage` on web falls back to browser storage, which is weaker than on a phone.

## Where its own docs live

Pending (nothing in the repository yet).

## Current state

- Default branch `main`. The template scaffold was delivered on 2026-12-16 (PR #2 into `staging`, PR #3 into `main`); both branches match. No feature work yet: the template's sign-in screens and a placeholder home.

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
