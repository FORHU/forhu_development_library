---
title: gate-closes-app-v2
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: []
---

# gate-closes-app-v2

Saved as `workspace_knowledge/forhu/gate-closes/repositories/gate-closes-app-v2/README.md`.

## Role

- **URL:** https://github.com/FORHU/gate-closes-app-v2
- **Responsibility:** Mobile application (Flutter for iOS and Android) providing the location-aware airport traveler experience (echoes, radar map, conversations).
- **Depends on:** [`gate-closes-api-v2`](../gate-closes-api-v2/README.md) for REST endpoints, Better Auth sessions, and Socket.io realtime events.

## Setup and commands

- **Install dependencies:** `flutter pub get`
- **Generate localizations:** `flutter gen-l10n`
- **Format check:** `dart format --output=none --set-exit-if-changed .`
- **Static analysis:** `flutter analyze`
- **Run tests:** `flutter test`
- **Run dev environment:** `flutter run -t lib/main_dev.dart`
- **Run prod environment:** `flutter run -t lib/main_prod.dart`
- **Performance profiling:** `flutter run --profile` on a real phone (`adb shell dumpsys gfxinfo`)

## Branch and pull request rules

- **Starting branch:** All task branches start from the latest `staging`.
- **Target branch:** Pull requests target `staging`.
- **Delivery to `main`:** On-demand delivery via pull request from `staging` to `main`, authorized by the repository owner.
- **CI Note:** `flutter_ci.yml` runs only on pushes and PRs to `main`. Because PRs into `staging` do not trigger CI automatically, the full verification checklist must be run locally prior to submitting review.

## Quirks and gotchas

- **Architectural boundaries:**
  - No raw HTTP or API calls inside UI widgets (handled via `ApiService`).
  - State mutations occur strictly inside Riverpod controllers.
  - Functional error modeling uses `fpdart` (`Either`).
- **Boarding pass feature frozen:** The boarding-pass scanning/upload flow is frozen until 20+ real-ticket test fixtures are collected. Never commit real ticket photos, barcodes, or PII.
- **Low-end phone fallback:** If a device cannot render heavy effects, degrade gracefully or hide the feature; the core map and airport pins must always render.
- **Legacy skills present:** Repository contains `.claude/skills/feature-branching/SKILL.md` locally.

## Where its own docs live

- `AGENTS.md`: Agent rules, branching workflow, verification checklist.
- `docs/NEXT_SESSION.md`: Current backlog and immediate next tasks.
- `docs/GATE_CLOSES_SYSTEM_DOCUMENTATION.md`: System overview and architecture guide.
- `SYSTEM_ARCHITECTURE.md`: Architecture standards and layer boundaries.
- `DESIGN_SYSTEM_AND_INTEGRATION.md`, `THEMING.md`: Theme tokens and design system.
- `docs/BACKEND_INTEGRATION.md`: API endpoints, payload contracts, and error structures.

## Current state

- **Default branch:** `main`
- **Integration branch:** `staging`
- **Status:** Active development.

## Tasks

- Open tasks live in this repository's `tasks/`; multi-repository tasks live in the project's `tasks/`.

