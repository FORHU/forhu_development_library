---
title: mapanytime-market-app
status: active
updated: 2026-11-09
created_by: rmValdez
updated_by: []
---

# mapanytime-market-app

## Role

- **URL:** https://github.com/FORHU/mapanytime-market-app (also in the project README's Repositories table)
- **Responsibility:** Flutter buyer mobile app: live store map (Mapbox), reservations, checkout, Better Auth sign-in.
- **Depends on:** `mapanytime-api`.

## Setup and commands

From `pubspec.yaml`, `README.md`, and `.github/workflows/ci.yml`:

- **Install:** `flutter pub get`
- **Validate before PR (CI order):** `dart format --output=none --set-exit-if-changed .`, `flutter analyze` (`very_good_analysis`), `flutter test`
- CI creates empty `.env.dev`, `.env.prod`, `.env.staging` before analyzing; locally these env files must exist.

## Branch and pull request rules

From `CLAUDE.md`: task branches `<type>/<short-description>` from the latest `staging`; PRs target `staging` (never `main`). `staging` → `main` only when the owner decides to deliver. The repository owner or team lead approves merges.

## Quirks and gotchas

- CI (`ci.yml`) runs on PRs and pushes to `main`/`staging`; no deploy workflow.
- `README.md` is largely the Flutter Enterprise Template's README (its CI badge points to a personal fork).
- `CLAUDE.md` names board #24, which is closed; the project tracks issues on board #32.

## Where its own docs live

- Instructions: `CLAUDE.md`
- Architecture and guides: `docs/Framework-Structure/`
- Promotions and rewards overview: `PROMOTIONS_AND_REWARDS_OVERVIEW.md`

## Current state

Default and integration branch: `staging` (`99e94bd`). Open pull requests: none (0). Open issues: #71 (device check: runtime hardening & map pin to storefront experience).

## Tasks

- Open tasks in this repository's `tasks/<github-username>/`; tasks spanning several
  repositories are in the project's `tasks/<github-username>/`.
