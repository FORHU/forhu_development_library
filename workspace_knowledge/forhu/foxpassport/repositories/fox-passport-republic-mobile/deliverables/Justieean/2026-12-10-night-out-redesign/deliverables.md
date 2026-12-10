---
title: Night out redesign (mobile) — deliverables
status: active
updated: 2026-12-10
created_by: Justieean
updated_by: []
---

# Night out redesign (mobile) — deliverables

Epic [mobile#597](https://github.com/FORHU/fox-passport-republic-mobile/issues/597).

Each milestone has:
- its own git worktree,
- its own branch, `feat/night-out-<id>-<slug>`, from `origin/staging`,
- its own issue (a sub-issue of the epic),
- its own PR into `staging`.

Implementation is by Claude Sonnet 5.5, one milestone per session.

## Decisions (Paul, 2026-12-10)

- **Worktrees:** in `active_workspace/fox-passport-republic-mobile.worktrees/<id>-<slug>/`. The main clone stays on `staging`.
- **PR size:** big phases are split, giving 22 milestones. Wave 0 runs in order; the tab milestones then run in parallel.
- **Home grid:** fed by Republic video posts and reels. No new API.
- **Home tiles:** don't ship the ratio chip.
- **Directions:** Mapbox Directions. Mapbox has no transit, so the Commute tab is hidden.
- **Switch space:** picking a Foxer space switches the whole shell.

## Design board index

These are indexes in the bundle's `page_order` list.

| Pages | Section |
|---|---|
| 2 | Night out tokens |
| 5–13 | Home, map, search, area, bell, tokens |
| 14–22 | Player, comments, share, poster profile |
| 23–25 | Join |
| 26–32 | Republic |
| 33–39 | Bookings and directions |
| 40–46 | Messages |
| 47–52 | Passport |
| 53–61 | Spaces and role profiles |
| 62–63 | Host flow (out of scope) |

## Milestones

| ID | Scope | Depends on | Issue |
|---|---|---|---|
| M0a | `FoxColors`, `context.fox`, `AppTheme.light`, re-pointed `AppColors`, type/radius/shadow tokens, sweep of text on media, docs | – | [#598](https://github.com/FORHU/fox-passport-republic-mobile/issues/598) |
| M0b | 16 shared Fox components with widget tests, `test/support/pump_fox.dart` | M0a | – |
| M1 | `FoxBottomNav` (floating, icons only, semantics labels, badges, `overlap` 120); label-based tests rewritten | M0a | – |
| M2a | Home header, category chips, 2-column 9:16 video grid, floating Map pill | M0b, M1 | – |
| M2b | Search (recents, recommended), area sheet and pin, notifications, wallet | M2a | – |
| M2c | Home map: video pins and event card | M2a | – |
| M3a | Upright, wide and landscape player | M2a | – |
| M3b | Comments (TikTok model), comment menu, share sheet, repost | M0b | – |
| M4 | Event detail, join sheet, ticket | M0b | – |
| M5a | Republic feed without reels, chip row, post card and embeds | M3a | – |
| M5b | Hold to react, who reacted, post menu, Republic search | M5a, M3b | – |
| M5c | Composer | M0b | – |
| M6a | Bookings list, history, one booking, cancel | M0b | – |
| M6b | `features/directions` (Mapbox and fake), route preview, arrived | M6a | – |
| M6c | Turn-by-turn without voice | M6b | – |
| M7a | Inbox, new message sheet | M0b | – |
| M7b | Chat, hold a message, reply/edit, request bar | M0b | – |
| M8a | `PassportProfile`: own and someone else's Passport | M0b, M1 | – |
| M8b | ☰ menu, Rewards (Tokens; no citizen leaderboard), Saved | M8a | – |
| M9a | Role profiles (Venue, Provider, Event, Coordinator), owner and visitor views | M8a | – |
| M9b | Switch space sheet (switches the whole shell) | M9a | – |

## Per-milestone process

1. Create the worktree:
   `git -C active_workspace/fox-passport-republic-mobile worktree add --no-track -b feat/night-out-<id>-<slug> ../fox-passport-republic-mobile.worktrees/<id>-<slug> origin/staging`
2. Set it up: `flutter pub get && flutter gen-l10n`.
3. Build, following HANDOFF and the boards.
4. Run the checks CI runs: `dart format --set-exit-if-changed .`, `flutter analyze`, `bash tools/check_feature_isolation.sh` and `flutter test`.
5. Merge `origin/staging` into the branch.
   - In the ARB file, keep both sides' keys.
   - Regenerate `lib/l10n/generated` instead of hand-merging it.
6. Run `/code-reviewer`, then `/checkpoint`. The PR goes to `staging`; the agent never merges it.
7. After the PR merges: `git worktree remove <path>`. Keep the branch.

## Acceptance (every milestone)

- CI passes: `gh pr checks`.
- Widget tests cover the key states.
- Every string is in `app_en.arb`.
- Accessibility:
  - semantics labels on icon-only buttons;
  - tap targets of at least 44;
  - no overflow at the 1.1× text scale.
- The PR lists:
  - the boards it matches,
  - screenshots,
  - backend gaps, as open questions.
