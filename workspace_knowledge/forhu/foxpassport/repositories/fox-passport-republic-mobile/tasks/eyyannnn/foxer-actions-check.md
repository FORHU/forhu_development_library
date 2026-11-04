---
title: Foxer actions check, multi-role seed account and fixes it found
status: in progress
created: 2026-11-04
updated: 2026-11-04
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Foxer actions check, multi-role seed account and fixes it found

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-actions-check.md`.

Goal: make sure each Foxer role and its functions work against the real API, not only against fakes in the tests.

## Status and resume point

- **State:** in progress. The check is done; three pull requests are open for the owner to merge.
- **Issues and pull requests:**
  - mobile [#318](https://github.com/FORHU/fox-passport-republic-mobile/issues/318) Venue form: ask for the barangay, pull request [#319](https://github.com/FORHU/fox-passport-republic-mobile/pull/319) (open, CI passed, `Closes #318`). Not on the project board yet.
  - mobile [#203](https://github.com/FORHU/fox-passport-republic-mobile/issues/203) Republic: Saved posts moved from the Passport top bar into Settings, pull request [#316](https://github.com/FORHU/fox-passport-republic-mobile/pull/316) (open, CI passed, `Refs #203`; #203 stays open, it covers more).
  - API [#225](https://github.com/FORHU/fox-passport-republic-api/issues/225) Seed a multi-role Foxer test account, pull request [#226](https://github.com/FORHU/fox-passport-republic-api/pull/226) (open, `Closes #225`).
- **Done so far (eyyannnn, 2026-11-04):**
  - `pnpm seed:multirole` in the API: one login, `multi.multi@example.com` (password in the seeder, local database only), with all five Foxer roles plus Organizer and data for every space: venues, gear, services, events (one happening now), requests waiting, 8 weeks of payouts, an Organizer invitation, and open DJ and gear slots on a host's event. Also seeds the Better Auth credential row, without which login failed.
  - Ran every Foxer action against the local API as the app calls it. Working: answering requests (venue, gear, talent, performer), closing and opening a venue day, creating, opening and saving gear, talent and performer listings, check-in, venue partnerships (apply, approve, reject, cancel, invite, accept, end), event creation (draft, save, package items, submit), applying for and answering bids, team (helpers, refusal for a non-Organizer, settings, search), messages, payouts, payout-account status, Organizer invitations.
  - Found and fixed: a venue in the Philippines could not be created, because the API needs a barangay and the form never asked for one (#319).
- **Next steps:**
  1. Owner reviews and merges #316, #319 and API #226 (never merged by the agent).
  2. API gaps, not yet written up as issues: the same Foxer can apply twice to the same slot; `GET /bids/open-slots` returns the 50 earliest pending or ongoing events whether or not they have an open slot, so real openings can be missing.
  3. Not tested: photo upload (local storage service not running), screens on a phone.
  4. Checking the same ticket in twice is accepted with no "already checked in" message (API behaviour).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `fix/saved-in-settings` (#316), `fix/venue-barangay` (#319), both pushed and clean; API: `feat/multirole-seeder` (#226), pushed and clean.
- **Blockers and open questions:** none blocking; the API gaps above need an owner decision on whether to fix them.
- **Last verified:** 2026-11-04 (mobile 1239 tests, format and analyze clean; action checks run against the local API, not on a phone).
