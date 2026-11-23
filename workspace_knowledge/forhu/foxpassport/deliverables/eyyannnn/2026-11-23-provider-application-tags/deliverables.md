---
title: Provider application category tags — execution plan
status: done
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
---

# Provider application tags and reviewed specialty suggestions — execution plan

## Deliverables

1. Provider specialty choices presented as removable category tags in the mobile
   application form.
2. A missing-specialty suggestion path that submits separately to the API for
   review, not directly into the active catalog.
3. API persistence, validation, and authorized approval/rejection; approval adds
   the specialty to the shared catalog.
4. Focused mobile and API tests, preserving existing role application behavior.
5. Added during the work (eyyannnn, 2026-11-23): the Provider application as the
   4-step wizard from the "Become a Provider" designs (business, categories with a
   main one, a line and photos per category, documents, review, sent), with the
   API fields it needs; a "use my location" button for where the applicant is
   based; and the same wizard layout for Venue Foxer, Event Foxer and Event
   Coordinator, built on rmValdez's roles catalog (mobile#488).

## Implementation and verification

- [x] Inspect API specialty catalog, storage, and admin permissions; confirm the
  smallest contract with existing patterns.
- [x] Show selected catalog specialties as removable tags.
- [x] Add a suggestion input that submits separately from active
  `specializations`.
- [x] Implement API persistence and review/approval/rejection with authorization.
- [x] Provider wizard on mobile; API fields for based-in (with coordinates),
  travel range, main specialty, and per-specialty lines and photos.
- [x] Wizard layout for Venue Foxer, Event Foxer and Event Coordinator.
- [x] Mobile and API tests for the suggestion lifecycle, the wizard, the location
  button and the sign-out reset.
- [x] `flutter gen-l10n`, `dart format`, `flutter analyze`, the feature isolation
  scan, and the API's `validate`, `validate:rbac`, `lint`, `build`.
- [x] Code review (`/code-reviewer`): one blocker found and fixed (the Provider
  draft survived sign-out).
- [x] The earlier uncommitted dashboard/check-in work was committed separately
  (`d4b119d`) before the mobile work moved to the main clone.

## Acceptance criteria

- [x] Provider applicants can select specialties from the active API catalog.
- [x] Selected tags are visibly summarized by their catalog names and removable.
- [x] Applicants can suggest a missing specialty without activating it.
- [x] Pending suggestions stay hidden from active specialty lists until approved.
- [x] Only authorized reviewers can approve or reject suggestions.
- [x] Approval makes the specialty available through the active catalog.
- [x] The submitted `specializations` API shape remains unchanged.
- [x] Venue, Event and Event Coordinator applications send the same data as
  before; only their layout changed (and they now ask for at least one category).

## Delivery gate

Issues [mobile#487](https://github.com/FORHU/fox-passport-republic-mobile/issues/487)
and [api#440](https://github.com/FORHU/fox-passport-republic-api/issues/440). PRs
target `staging` and are reviewed and merged by the repository owners. Board
changes were deferred by the developer. Not yet tried on a real phone; the two
migrations have not been applied to a database.
