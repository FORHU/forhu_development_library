---
title: Foxer spaces, getting started only for new Foxers and a first-time tour
status: in review
updated: 2026-11-03
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Foxer spaces, getting started only for new Foxers and a first-time tour

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-new-user-tour.md`.

## Status and resume point

- **State:** in review (verified: gen-l10n, format, analyze, isolation scan, `flutter test` 1186 passed; CI was still running at the last check; not seen on a phone).
- **Issues:** [fox-passport-republic-mobile#302](https://github.com/FORHU/fox-passport-republic-mobile/issues/302), board 29, In progress.
- **Done so far (eyyannnn, 2026-11-03):**
  - A Foxer is new until a listing is live or money is paid or pending (`newFoxerProvider`, a failed load counts as not new). The getting-started card on the Venue, Event, Gear and Talent/Performer overviews shows only to a new Foxer.
  - First-time tour: `SpaceLayout` offers each tab's cards once to a new Foxer (stored per device and tab in SharedPreferences, skipped when preferences are unavailable); a "Take the tour" row in the Venue and provider More screens replays all of it. Cards in `space_tour_content.dart`, shown by `showSpaceTour`.
  - Tests: new `space_tour_test.dart`; first-steps tests updated for the new rule.
- **Next steps:**
  1. Owner reviews and merges pull request #303 (never merged by the agent); the issue closes on merge.
  2. After #300 (five Event tabs) lands: update the Event tour cards and add a replay row to the Event More screen.
  3. Not built: a spotlight on page elements like the web tour; a per-account "seen" flag.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/foxer-new-user-tour` (from `origin/staging`), pull request [#303](https://github.com/FORHU/fox-passport-republic-mobile/pull/303), clean and pushed.
- **Blockers:** none. #300 will probably conflict in `app_routes.dart`.
- **Last verified:** 2026-11-03.
