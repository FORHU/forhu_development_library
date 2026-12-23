---
title: fox-passport-republic-mobile
status: active
updated: 2026-12-23
updated_by: [eyyannnn, rmValdez, Justieean]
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
- **Feature isolation:** a feature may not import another feature (except auth). Shared code
  goes in `lib/shared/` (for example the profile code in `lib/shared/citizens/`). CI enforces
  it with `tools/check_feature_isolation.sh`; `lib/routes/app_routes.dart` may inject across
  features.
- **CI order:** `flutter gen-l10n`, then `dart format --set-exit-if-changed`, `analyze`, and
  tests. The generated l10n files are committed and must be `dart format`ted.
- **No hard-coded locale:** new code must not use PHP currency, the en-PH locale, or +63
  phone numbers; use dynamic currency, locale, and phone.
- **`ApiService.post` times out after 10 seconds;** use `ApiService.upload` for large files.
- **Button width:** the app theme gives `ElevatedButton` and `OutlinedButton` an infinite
  minimum width, so a button in a `Row` needs `minimumSize: Size(0, h)`.
- **Feed controllers:** a feed list is keyed by a tab string; `author:<id>` and `post:<id>`
  reuse one controller for a person's posts and for a single post.
- **Notifications:** the API sends a `postId`, and the app builds the post route from it.
- **Local dev:** run `adb reverse tcp:6002 tcp:6002` so a phone reaches the API, and
  `adb reverse tcp:9000 tcp:9000` so it reaches local MinIO (voice notes play from
  `http://localhost:9000`; debug builds allow that plain http). Hot restart after Dart changes.
- **Video posts** (up to 100 MB, with progress) need a real AWS S3 bucket on the API
  (`AWS_S3_VIDEO_BUCKET` plus keys, supplied by the developer); the API answers 503 until it
  is set, and never uses local MinIO.
- **Not yet verified on a phone:** none of the features below has been run on a device.
- **Mobile tracking:** every feature gets an issue card on FORHU project 28 (In Progress
  while its pull request is open, Done once merged).

## Where its own docs live

See the project README's [Where the docs live](../../README.md#where-the-docs-live) table.
Scope and progress: `docs/CITIZEN_CORE_PORT_PLAN.md` (the bottom bar is to become Home ·
Search · Bookings · Messages · Passport, milestone 11).

## On a new machine

- **Env files are git-ignored:** copy `.env.dev` and `.env.prod` (from `.env.example`;
  `BASE_URL`, `MAPBOX_ACCESS_TOKEN`) into the clone and every new worktree, or
  `flutter test` fails to build. Never commit them.
- Run `flutter gen-l10n` after pulling; it may leave line-ending-only changes in
  `lib/l10n/generated/`, which can be discarded.

## Current state

- **11 Dec 2026:** `staging` at `85048a6`, 28 commits ahead of `main` (`main` has 17 of its
  own: release merges). Package booking window (mobile#646, PR mobile#647) merged. Release
  PR mobile#625 (`staging` to `main`, 10 Dec) merged; nothing newer is released. The mobile calendar colours (app#526) are
  Paul's redesign: uncommitted edits in `_wt-agy-mobile-526` on the first machine are not
  ours to push.
- **Local clone:** on `fix/place-delete-removes-unused` (old, merged, clean).

### History

- **29 Oct 2026:** all work is merged into `staging` (HEAD `97f4301`, confirmed with `git
  fetch`); per the developer, no open pull requests and CI on `staging` is green. `main` is
  171 commits behind `origin/staging` and has 2 commits not in it. No release yet. The library
  clone is on a local `staging` at `origin/staging`. Nothing is verified on a phone yet.
- **Merged on 29 Oct** (developer's handoff, from PR titles; not re-checked by the agent):
  - Author profile and Passport (#263): hero card, level, stats, tabs, Follow, Message,
    Report, Block; bio and social links (needs API #213); one Passport header with the
    space switcher, Saved, and Settings.
  - Republic feed: single post screen (#267), notifications open their post, compose
    drafts (#269), loading skeleton (#271), four equal tabs and newest-first only (#277),
    video upload (#279, needs API #216).
  - Gear bids in open slots (#265, needs API #214); add and edit a service or gear (#273;
    photos can't change after saving); Talent, Performer, and Gear Foxer applications (#275).
  - API merged alongside: #213, #214, #215 (notification names; a reply notifies the comment
    author), #216.
- **Still web-only:** Venue, Event Foxer, Organizer, and Investor applications, and
  resubmitting an application.
- **Earlier:** 28 Oct bids (#256), identity verification (#260), report a Foxer (#261); 27 Oct
  event bids, venue promotions, booking edit request, Stripe payment sheet, block and follow;
  26 Oct waitlist, provider space, Republic tab; 21-22 Oct Google sign-in.
- **Local-only branches:** `dev/mobile-combined` (mobile) and `dev/api-open-prs` (API) run the
  developer's live app and are stale; don't touch them.

## Tasks

- None of its own yet. Cross-repository work: [open items](../../tasks/open-items.md).
- [Welcome reel](tasks/welcome-reel.md): first-launch carousel rebuilt as an auto-playing reel (issue #282, branch `feat/welcome-reel`, code and checks done, not pushed).
- [Remaining role applications](tasks/role-applications.md): paused (issue #281).
- **Next, in order** (29 Oct 2026; details in open items, step 5): remaining role
  applications (Venue Foxer, Event Foxer, Organizer, Investor, resubmission); in-post video
  playback (after the phone test); photos on saved listings (API change first).
