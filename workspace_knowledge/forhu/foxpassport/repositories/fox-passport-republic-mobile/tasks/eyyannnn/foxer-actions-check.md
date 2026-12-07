---
title: Foxer actions check, multi-role seed account and fixes it found
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Foxer actions check, multi-role seed account and fixes it found

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-actions-check.md`.

Goal: make sure each Foxer role and its functions work against the real API, not only against fakes in the tests.

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. The check is done and every fix is merged into `staging` (app #319, API #226 and #231); what is left is a phone check and the `providerFoxer` decision.
- **Issues and pull requests:**
  - mobile [#318](https://github.com/FORHU/fox-passport-republic-mobile/issues/318) Venue form asks for the barangay: pull request [#319](https://github.com/FORHU/fox-passport-republic-mobile/pull/319) merged into `staging`; issue closed (merged to staging).
  - mobile [#203](https://github.com/FORHU/fox-passport-republic-mobile/issues/203) Republic: Saved posts moved from the Passport top bar into Settings, pull request [#316](https://github.com/FORHU/fox-passport-republic-mobile/pull/316) merged into `staging` (`Refs #203`; #203 stays open, it covers more).
  - API [#225](https://github.com/FORHU/fox-passport-republic-api/issues/225) Seed a multi-role Foxer test account: pull request [#226](https://github.com/FORHU/fox-passport-republic-api/pull/226) (open, clean).
  - API [#229](https://github.com/FORHU/fox-passport-republic-api/issues/229) Bids: refuse a repeat application, list only events with an open slot: pull request [#231](https://github.com/FORHU/fox-passport-republic-api/pull/231) (open, clean).
- **Done so far (eyyannnn, 2026-11-04):**
  - `pnpm seed:multirole` in the API: one login, `multi.multi@example.com` (password in the seeder, local database only), with all five Foxer roles plus Organizer and data for every space: venues, gear, services, events (one happening now), requests waiting, 8 weeks of payouts, an Organizer invitation, and open DJ and gear slots on a host's event. Also seeds the Better Auth credential row, without which login failed.
  - Ran every Foxer action against the local API as the app calls it. Working: answering requests (venue, gear, talent, performer), closing and opening a venue day, creating, opening and saving gear, talent and performer listings, check-in, venue partnerships (apply, approve, reject, cancel, invite, accept, end), event creation (draft, save, package items, submit), applying for and answering bids, team (helpers, refusal for a non-Organizer, settings, search), messages, payouts, payout-account status, Organizer invitations.
  - Found and fixed in the app: a venue in the Philippines could not be created, because the API needs a barangay and the form never asked for one (#319).
  - Found and fixed in the API (#231): the same Foxer could apply twice to the same slot; the open-slots list returned the 50 earliest events whether or not they had an open slot.
- **Next steps:**
  1. Done: API #226 and #231 are merged into `staging`; issues #225 and #229 closed (merged to staging) on 2026-11-05.
  2. Not tested: photo upload (local storage service not running), screens on a phone.
  3. Checking the same ticket in twice is accepted with no "already checked in" message (API behaviour, not changed).
  4. `staging` merged the supply roles into one `providerFoxer` role. The API still accepts the old roles, but the app only knows them (`AppSpace.requiredRoles`), so a user holding `providerFoxer` would see no gear or services space. Not started; needs a decision.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `fix/saved-in-settings` and `fix/venue-barangay` (merged); API: `feat/multirole-seeder` (#226) and `fix/bid-duplicates-open-slots` (#231), pushed and clean.
- **Blockers and open questions:** none blocking; whether the app should learn `providerFoxer`.
- **Last verified:** 2026-11-04 (mobile 1263 tests, format and analyze clean; API bidding tests 20 pass; action checks run against the local API, not on a phone).
