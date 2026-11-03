---
title: Remaining role applications in the mobile app
status: active
updated: 2026-11-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Remaining role applications in the mobile app

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/role-applications.md`.

## Status and resume point

- **State:** in progress. Venue (#283) and Event (#292) are merged into `staging`; Organizer is in pull request #295; resubmission is built on a branch (uncommitted). The Investor application stays on the web by decision (3 Nov 2026).
- **Done so far:**
  - Issue created and put on the board as In progress; task branch created from `origin/staging` (`97f4301`) (eyyannnn, 2026-10-29).
  - Venue Foxer built (eyyannnn, 2026-10-30): the draft gained contact number, address and description; the form shows venue name, contact, address, TIN (required), description, up to 3 venue categories and the five documents, and hides services, experience, portfolio and NBI; `venueFoxer` now applies in the app (Roles page, route guard, onboarding); l10n and tests added. Checks: gen-l10n, format, analyze, isolation scan, `flutter test` (1136) passed. Not run against a live API or on a phone.
  - Pull request opened into `staging`: https://github.com/FORHU/fox-passport-republic-mobile/pull/283 (CI `build_and_test` passed on 30 Oct; waiting for the owner's review, not merged) (eyyannnn, 2026-10-30).
- **Next steps:**
  1. Commit, push and open the resubmission pull request into `staging` (only on the owner's say-so; do not merge). It is stacked on the Organizer branch, so it also shows that commit until #295 merges.
  2. Review and merge of #295 (not by me).
  3. Update the issue #281 checklist by hand: Venue, Event, Organizer and resubmission done; Investor stays on the web. Then #281 can be closed.
  4. Resubmission (done in code): `PATCH /role-requests/<id>/resubmit-documents` with `{documents: {field: fileId}}`; each flagged document is first stored through `POST /files/upload-private`, which answers with its file id. `RoleRequestSummary` now reads `flaggedDocuments` and `revisionNote`; new `RoleResubmitPage` at `/roles/resubmit/<id>`; the Roles page and onboarding open it for an application sent back instead of the web. Checks: gen-l10n, format, analyze, isolation scan, `flutter test` (1190) passed; not run against the API or on a phone.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request #81, merged into `staging`); `fox-passport-republic-mobile`: `feat/role-applications-organizer` (pull request #295); `feat/role-resubmission` (stacked on it, uncommitted changes, not pushed).
- **Issues:** `fox-passport-republic-mobile#281` (https://github.com/FORHU/fox-passport-republic-mobile/issues/281), board FORHU project 29, status `In progress`
- **Blockers and open questions:** the issue was put on project 29, because project 28 ("Foxpassport-Mobile") is closed on GitHub; the owner's handoff names 28.
- **Last verified:** 2026-11-03 (#283 and #292 merged)

## Objective

Venue Foxer, Event Foxer, Organizer, Investor applications and resubmitting a returned application still exist only on the web. Bring them to the phone, one short pull request per role.

## Affected repositories

- `fox-passport-republic-mobile`: all the work (mobile only).

## Requirements

- **In scope:** the five checklist items in the issue; follow the pattern of `lib/features/roles/`; no hard-coded PHP currency, en-PH locale or +63 phone; features don't import other features (except auth).
- **Out of scope:** API and web changes (if the API lacks something, stop and report).

## Acceptance criteria

Each role can be applied for from the app with the fields the API requires, errors and loading states are shown, and tests cover the controller and repository.

## Testing requirements

`flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, the feature isolation scan (`tools/check_feature_isolation.sh`), `flutter test`.

## Dependencies and open questions

API `POST /role-requests/apply` fields per role; nothing has been run on a phone yet.

## Implementation notes

API contract read on 2026-10-29 (eyyannnn) from `src/modules/role-request/` and `prisma/schema/identity.prisma` in the API clone (on `main`, not re-verified against a running server):

- `POST /role-requests/apply` takes multipart: `roleType`, `data` (JSON string), and files by field name `validId1`, `nbiFile`, `tinIdFile`, `birPermitFile`, `selfieFile`, `portfolioFile`, `backgroundClearanceFile` (organizer only). The mobile `RoleApplicationDraft.toForm()` already sends this shape. The API stores each file privately and injects the `...FileId` columns.
- **Venue Foxer** (`VenueFoxerApplication`): `businessName`, `contactNumber`, `address`, `tinNumber` are non-null columns; `description` optional; `specializations` (max 3); the five KYC documents are nullable columns. TIN must be 1-9 digits when given. The API controller adds no other validation for venue.
- **Event Foxer:** the web form (`HostApplicationClient.tsx`) sends `bio`, `experience`, `location` ("City, State, Country"), `specializations` (event categories: corporate, birthday, wedding, social, other), the five KYC document ids and an optional `portfolioFileId`. Its Prisma model has not been read yet.
- **Organizer:** `validateOrganizerApplication` requires `bio`, `location`, `experience` 0-100, specializations from event or venue categories, and `validId1`, `backgroundClearanceFile` and `selfieFile`.
- **Investor:** not read yet (has a proof-of-funds `proofFileId`).
- **Resubmission:** `resubmitDocuments(requestId, userId, documents)` accepts only the documents an admin flagged on a `revision_requested` request, keyed by `validId1`, `nbiFile`, etc. The route and the mobile call for it still need to be read.
- Existing mobile pieces to extend: `lib/features/roles/domain/role_application.dart` (`appliesInApp` set, `RoleApplicationDraft`, `KycDocument`), `data/role_application_repository.dart`, `presentation/controllers/role_application_controller.dart`, `presentation/pages/role_application_page.dart`, `roles_page.dart`.

## QA outcomes

Pending.

## Known limitations

Pending.

## Permanent documentation updated

None yet.
