---
title: Foxer overviews, the new dashboard design on each role
status: archived
updated: 2026-11-03
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Foxer overviews, the new dashboard design on each role

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-overviews.md`.

## Status and resume point

- **State:** done (all three stages merged into `staging` on 3 Nov 2026: #291, #293, #294; issue #290 closed). Left out on purpose and listed as follow-ups: the count-up number tiles, the Event "happening now" ring, an Organizer overview, and separate loading, empty and error screens. Not yet seen on a phone.
- **Done so far:**
  - Designed the Foxer dashboards from the web creator dashboard (read from its `staging` code): boards for Venue (overview, just approved, listings, earnings, more, states) and for Event, Gear, Talent, Performer and Organizer, plus first-steps checklists. Design (private, share from its Share menu): https://claude.ai/artifact/Bn8aPhADmjD2RESExRpQCz (eyyannnn, 2026-11-03).
  - Issue #290 created, on board 29 as In progress; branch `feat/foxer-overviews` created from `origin/staging` (`1819a70`) (eyyannnn, 2026-11-03).
  - Decisions (eyyannnn, 2026-11-03): keep the inline Accept and Decline on waiting requests (the design's single "Review requests" card is dropped); use only data the app already has (no check-in ring on the Venue overview, venue photo where one exists else a placeholder); one pull request per stage.
  - Stage 1 code, not committed: new `widgets/overview_header.dart` (`OverviewGreeting`: greeting by first name and a static role chip with "+N" for other Foxer roles; the chip is not a switcher, because a test records that switching lives in More) and `widgets/first_steps_card.dart` (`FirstStepsCard`, `FirstStep`, `ProgressRing` that fills once and is still with reduced motion); the Venue overview now shows both at the top (steps: first venue listed, payouts connected, a partner approved); 9 new l10n keys; `test/features/spaces/overview_widgets_test.dart` (8 tests). The first "today and ahead" booking is now a photo-led card (the venue's own photo through `PhotoBox`, a placeholder if none), 4 new Venue overview tests. Checks: gen-l10n, format, analyze, isolation scan, `flutter test` (1165) passed (eyyannnn, 2026-11-03).
  - Stage 1 pushed: pull request #291 into `staging` (CI pending at the last check) (eyyannnn, 2026-11-03).
  - Stage 2 code, branch `feat/foxer-overviews-providers` (stacked on stage 1), uncommitted: `ProviderOverviewPage` (Gear, Talent, Performer) now shows the greeting with the role chip (Gear, Talent, or Performer when only that role is held), first steps (first item, service or performance; payouts) and a photo-led first job; the photo-led card is now a shared `FeaturedPhotoCard` also used by the Venue overview; 6 new l10n keys, 5 new tests. Checks: gen-l10n, format, analyze, isolation scan, `flutter test` (1170) passed (eyyannnn, 2026-11-03).
  - Stage 3 code, branch `feat/foxer-overviews-event` (stacked on stage 2), committed locally: the Event home (`EventsPage`) shows the greeting with the Event Foxer chip and first steps (approved to host at a venue, first event, payouts; payout setup opens the web, as from Earnings); 3 new l10n keys, 2 new tests, 3 existing tests now scroll to the event list. Checks: gen-l10n, format, analyze, isolation scan, `flutter test` (1172) passed (eyyannnn, 2026-11-03).
  - Left out on purpose: the "happening now" check-in ring (the Event home has no check-in counts or event dates), and separate loading, empty and error screens (each overview already shows its own part states: "—" tiles, an error view with retry on the Event home).
  - 3 Nov 2026: #291 (stage 1) and #292 (Event Foxer application) merged into `staging`. Rebased stages 2 and 3 onto `staging`, pushed them and opened #293 (stage 2) and #294 (stage 3, stacked on stage 2) (eyyannnn, 2026-11-03).
- **Next steps:** (follow-ups, none started)
  1. QA checks the five overviews on a phone with the QA build.
  2. Collapse the first-steps card for a Foxer who already has a listing, because on the Event home it sits above the event list.
  3. Count-up number tiles; a photo-led layout for the Listings tabs; the "happening now" ring on the Event home once check-in counts exist; an Organizer overview (needs a space in the app).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request #81, merged into `staging`); `fox-passport-republic-mobile`: `feat/foxer-overviews`, `feat/foxer-overviews-providers` and `feat/foxer-overviews-event`, all merged into `staging` (pull requests #291, #293, #294).
- **Issues:** `fox-passport-republic-mobile#290` (https://github.com/FORHU/fox-passport-republic-mobile/issues/290), closed (merged to staging), board status `Dev - Done`.
- **Blockers and open questions:** where the numbers for the rings and tiles come from in the existing data (check-ins, payouts, jobs); the app has no Organizer space (out of scope here); photos are placeholders until real images exist.
- **Last verified:** 2026-11-03 (pull requests merged; checks run before each push: gen-l10n, format, analyze, isolation scan, flutter test, 1176 tests passed)

## Objective

Apply the approved Foxer dashboard design to the Overview of each Foxer space in the mobile app, in stages, so a Foxer sees what needs them now, what is coming up with a photo, a few numbers, and (when new) a first-steps checklist.

## Affected repositories

- `fox-passport-republic-mobile`: all the work (mobile only).

## Requirements

- **In scope:** Venue, Event, Gear, Talent and Performer overviews; shared building blocks; first-steps checklists; loading, empty and error states; l10n; widget tests.
- **Out of scope:** Organizer (no space in the app yet), Investor, API and web changes, real photos.
- Follow `docs/mobile-design.md`: one lime button per screen, no gradients or glows, text 11px or larger, colours only through tokens, no hard-coded currency, features do not import other features.

## Acceptance criteria

Each of the five overviews shows the designed layout with real data, loading, empty and error states, and a first-steps card for a new Foxer; animations run once and are off with reduced motion; all copy is in l10n.

## Testing requirements

`flutter gen-l10n`, `dart format --output=none --set-exit-if-changed lib test`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.

## Dependencies and open questions

See blockers above. Staging already contains the Venue Foxer application (#283 merged).

## Implementation notes

The design follows the web creator dashboard's structure on `staging` (role checklists in `RoleGettingStarted`, role-gated links in `useCreatorNavLinks`), restyled with the mobile app's tokens.

## QA outcomes

None yet.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
