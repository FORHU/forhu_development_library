---
title: fox-passport-republic-mobile
status: active
updated: 2026-10-28
---

# fox-passport-republic-mobile

The FoxPassport mobile app. Work spanning the mobile app and the API or web app is
documented at the [project level](../../README.md); this page holds only what is specific to
mobile.

## Role

- **URL:** https://github.com/FORHU/fox-passport-republic-mobile
- **Responsibility:** the phone version of the web app (Flutter; package name
  `flutter_template`). Shares the web's brand, not its page layouts.
- **Depends on:** `fox-passport-republic-api`, called directly (`BASE_URL` from
  `.env.dev` / `.env.prod`, default `http://localhost:6002/api/v1`) with the Better Auth
  session token as a bearer token; it doesn't use the web proxy.

## Setup and commands

From its `CLAUDE.md` and `.github/workflows/flutter_ci.yml`:

| Command | Does |
|---|---|
| `flutter pub get`, `flutter gen-l10n` | Dependencies, localized strings |
| `flutter analyze`, `flutter test` | Must be clean and passing before a change is done |
| `dart format --output=none --set-exit-if-changed .` | CI format check |
| `flutter run -d chrome --web-port=8085` | Flutter web dev |

`USE_MOCK=true` turns on mocks for local UI demos; development uses the real API otherwise.

## Branch and pull request rules

From its `AGENTS.md`: task branches from the latest `staging`, pull requests into `staging`,
and the team lead approves. `staging` goes into `main` only when the team decides to
deliver. CI runs on `main` and `staging`; there is no deploy workflow.

## Quirks and gotchas

- **Design:** `docs/mobile-design.md` is the source of truth (dark canvas, lime accent),
  with `docs/mockups/full-app.html` for layouts. `THEMING.md` and section 1 of
  `DESIGN_SYSTEM_AND_INTEGRATION.md` describe the old look and are superseded.
- **Code layout:** clean architecture per feature, `lib/features/<name>/{data,domain,presentation}`;
  Riverpod, `fpdart` `Either` for failures, `go_router`; user-facing strings through
  `lib/l10n`; colours and text styles through `lib/theme/tokens`.
- **Template leftovers:** the app ID is still `com.example.flutter_template`, and
  `README.md`, `SYSTEM_ARCHITECTURE.md`, and `docs/Framework-Guide/` are generic Flutter
  template material.
- **Native Google/Facebook sign-in** needs the real app credentials and application ID
  before it can work on a device.

## Where its own docs live

See the project README's [Where the docs live](../../README.md#where-the-docs-live) table.
Scope and progress: `docs/CITIZEN_CORE_PORT_PLAN.md` (the bottom bar is to become Home ·
Search · Bookings · Messages · Passport, milestone 11).

## Current state

- **28 Oct 2026:** `staging` is 121 commits ahead of `main`, and `main` has 2 commits not
  in `staging`. Open pull requests #256, #260, #261, #262. No release yet. The local clone
  is on `main`, clean.

## Tasks

- None of its own yet. Cross-repository work: [open items](../../tasks/open-items.md).
