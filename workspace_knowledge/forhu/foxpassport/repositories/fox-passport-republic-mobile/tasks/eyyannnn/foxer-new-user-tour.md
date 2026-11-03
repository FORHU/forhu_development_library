---
title: Foxer spaces, getting started only for new Foxers and a first-time tour
status: done
updated: 2026-11-03
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Foxer spaces, getting started only for new Foxers and a first-time tour

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-new-user-tour.md`.

## Status and resume point

- **State:** done (pull request #303 merged into `staging` by rmValdez on 3 Nov 2026; issue #302 closed). The Event tour was updated to the five tabs and Event More has the replay row.
- **Issues:** [fox-passport-republic-mobile#302](https://github.com/FORHU/fox-passport-republic-mobile/issues/302), closed (merged to staging), board 29 Dev - Done.
- **Done so far (eyyannnn, 2026-11-03):**
  - A Foxer is new until a listing is live or money is paid or pending (`newFoxerProvider`, a failed load counts as not new). The getting-started card on the Venue, Event, Gear and Talent/Performer overviews shows only to a new Foxer.
  - First-time tour: `SpaceLayout` offers each tab's cards once to a new Foxer (stored per device and tab in SharedPreferences, skipped when preferences are unavailable); a "Take the tour" row in the Venue and provider More screens replays all of it. Cards in `space_tour_content.dart`, shown by `showSpaceTour`.
  - Tests: new `space_tour_test.dart`; first-steps tests updated for the new rule.
- **Next steps:**
  1. Nothing open. Not built: a spotlight on page elements like the web tour; a per-account "seen" flag.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/foxer-new-user-tour`, merged (pull request #303).
- **Blockers:** none.
- **Last verified:** 2026-11-03.
