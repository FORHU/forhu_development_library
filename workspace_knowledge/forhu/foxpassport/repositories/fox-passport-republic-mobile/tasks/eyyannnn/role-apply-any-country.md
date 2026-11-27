---
title: Role applications work outside the Philippines (mobile#529)
status: done
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Role applications work outside the Philippines (mobile#529)

## Status and resume point

- **State:** done (code and automated checks; merged into `staging` 2026-11-26; waiting for QA)
- **Done so far:**
  - Issue mobile#529; branch `fix/role-apply-any-country` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-any-country` (eyyannnn, 2026-11-26)
  - Documents: Police or background clearance, Tax ID card or certificate, Business registration or permit; step hints and the resubmit and old form labels follow (eyyannnn, 2026-11-26)
  - Venue tax number: `tax_id.dart` (`TaxCountry`, `TinFormat(s)`, `taxCountryFor`); repository reads countries, profile country and tin-formats; controller starts on the profile country (else PH); field label, example and check from the API table; draft sends `tinCountry`; no 9-digit limit (eyyannnn, 2026-11-26)
  - PR [mobile#530](https://github.com/FORHU/fox-passport-republic-mobile/pull/530) → `staging` (`Closes #529`), card in Dev - Done, CI `build_and_test` passed (eyyannnn, 2026-11-26)
  - Philippine hints under the documents removed at the developer's request: names stay neutral; test checks no document text names NBI, TIN, BIR or the Philippines (commit `bb739b9`, full `flutter test` 1967 passed) (eyyannnn, 2026-11-26)
  - Business registration optional (Provider, Venue, Event); tax document renamed "Tax ID document" with the note "A card, certificate or official letter is fine.", optional for a Venue whose tax country has `issuesTin: false`; review shows "N documents added"; ID, clearance, selfie and the Event Coordinator's documents stay required (commit `6f59f95`, full `flutter test` 1971 passed, CI passed) (eyyannnn, 2026-11-26)
  - Conflict with mobile#521 removed: `requiredDocuments` moved above `askedDocuments` so #530 no longer touches the lines #521 deletes; trial merges of #530 with #521, #523, #525 and #527 are clean (commit `2e15167`, CI passed) (eyyannnn, 2026-11-26)
- **Next steps:**
  1. Merged (mobile#530, 2026-11-26); #529 closed, card in Merged at staging (QA moves it to To QA).
  2. Then remove the worktree (`git -C active_workspace/fox-passport-republic-mobile worktree remove ../fox-passport-republic-mobile-any-country`); the branch stays.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/role-apply-any-country` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#529` (https://github.com/FORHU/fox-passport-republic-mobile/issues/529), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

Role applications named Philippine documents only (NBI clearance, TIN ID, BIR permit), and the Venue tax number took only a 9-digit Philippine TIN with no country, so the API checked every one as Philippine. Applicants elsewhere could not apply properly.

## Affected repositories

- `fox-passport-republic-mobile`: roles domain and pages (`role_application.dart`, `role_wizard_page.dart`, `role_application_page.dart`, `role_resubmit_page.dart`, `apply_wizard.dart`), l10n.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-26-role-apply-any-country/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-26-role-apply-any-country/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-26-role-apply-any-country/diagrams.md)

## Requirements

- **In scope:** document names and hints; Venue tax number country, format and `tinCountry`.
- **Out of scope:** API (already accepts `tinCountry`, api `checkTin`), file field names (`nbiFile`, `tinIdFile`, `birPermitFile`), web, address fields (Barangay).

## Acceptance criteria

- No screen in the role applications names NBI, TIN or BIR as the document itself; each Philippine name appears only as an example.
- A Venue applicant can pick a tax country; the field shows that country's label and example, accepts its formats, and the application sends `tinCountry`.

## Testing requirements

gen-l10n, `dart format`, `flutter analyze` clean, `flutter test` passing.

## QA outcomes

- `flutter gen-l10n`, `dart format` (no changes), `flutter analyze`: no issues; `tools/check_feature_isolation.sh`: no new cross-feature imports.
- `flutter test`: 1967 passed (new `tax_id_test.dart` with real PH, CA and fallback API bodies; Venue wizard test for a Canadian SIN, switching to PH, and the hints).
- CI `build_and_test` on mobile#530: passed.
- Not checked on a phone.

## Known limitations

- The old `RoleApplicationPage` (not routed) keeps its 9-digit tax field; only labels changed.
- The API requires a Venue tax number even for a country with `issuesTin: false` (AE).
- The document "Tax ID card or certificate" was renamed from the planned "Tax ID" so it differs from the old form's Tax ID field.
