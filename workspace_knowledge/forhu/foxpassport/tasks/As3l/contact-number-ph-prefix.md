---
title: Venue Foxer contact number — fixed +63 prefix, PH mobile-only, E.164 storage
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Venue Foxer contact number — fixed +63 prefix, PH mobile-only, E.164 storage

## Status and resume point

- **State:** done (merged into `staging`: `library#182` (2026-11-26), `app#446` (2026-11-27), `api#529` (2026-11-27); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - looked into the issue: the web already emits E.164, but `+63` shows only in the hint; the API already stores E.164, but accepts PH landlines and ignores `tinCountry`; there is no backfill for rows from before 2026-10-28 (As3l, 2026-11-26)
  - decisions: the prefix follows the selected country, PH is mobile-only, add a backfill, and scope is web + API only (As3l, 2026-11-26)
  - linked api#492 and moved it to In progress; created branches from `origin/staging` in the app and api (As3l, 2026-11-26)
  - API: `normalizeContactPhone`/`MOBILE_ONLY`/`phoneCountry` in `utils/phone.ts`; `checkContactNumber` reads a no-code number in `tinCountry` and refuses PH landlines; `tools/backfill-contact-numbers.ts` (`--dry-run`, covers `VenueFoxerApplication.contactNumber`, `UserProfile.phone`, and legacy `User.phone`); tests (As3l, 2026-11-26)
  - Web: `PhoneField` shows a fixed `+<code>` prefix in the field with screen-reader text; PH accepts mobile numbers only; the hint no longer repeats the code; `PhoneNumberInput` drops a leading 0 for PH and handles a pasted `+63 …`; tests (As3l, 2026-11-26)
  - `origin/staging` moved during the work, so both branches were fast-forwarded to it (no commits yet) and the changes re-applied cleanly (As3l, 2026-11-26)
  - `/code-reviewer`: pass, no blockers (As3l, 2026-11-26)
  - local DBs caught up with `staging`. On dev, `20261126120000_venue_rule_constraints` failed (19 venue-less stamps): marked rolled back, ran `seed:venues` (dry run, then `SEED_VENUES_APPLY`: stamps without a venue 19 → 0, users untouched), then `migrate deploy`. The test DB `foxpassportrepublic_test` got `migrate deploy` (8 migrations). Full API suite now passes (As3l, 2026-11-26)
  - app `staging` moved again (#442), so the branch was fast-forwarded (no overlap); targeted tests re-passed (83/83). Committed, pushed, and opened app#446 and api#529 to `staging`; both are linked to api#492 via `addCloseIssueReferences` (As3l, 2026-11-26)
- **Next steps:**
  1. CI passed on both: Lint, Build & Test on app#446 and api#529, plus api#529's Vercel preview. Wait for review; merging is manual, by the lead
  2. Browser check of the Venue Foxer form at desktop and 375px on the Vercel preview (prefix alignment, Continue blocked on a landline)
  3. Tell the mobile owner that the Flutter app needs the same prefix and PH-mobile rule
  4. Once merged: backfill dry-run against staging, then the real run, with owner approval. Then mark the task done and run `/checkpoint`
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/182, merged into `staging`; the next checkpoint opens a new one)
  - `fox-passport-republic-app`: `fix/contact-number-ph-prefix`, commit `b103feb0`, PR https://github.com/FORHU/fox-passport-republic-app/pull/446 (Open, awaiting review)
  - `fox-passport-republic-api`: `fix/contact-number-ph-prefix`, commit `acd9041`, PR https://github.com/FORHU/fox-passport-republic-api/pull/529 (Open, awaiting review)
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** `fox-passport-republic-api#492` (https://github.com/FORHU/fox-passport-republic-api/issues/492), board status `In progress`. Co-assigned to eyyannnn.
- **Blockers and open questions:** the issue title also says Mobile. The Flutter app is out of scope here and needs its own change by the mobile owner.
- **Last verified:** 2026-12-10

## Objective

api#492: the Venue Foxer application's contact number shows a fixed, visually distinct country-code prefix (`+63` for the Philippines) that can't be removed. Only valid Philippine mobile numbers are accepted for PH. Numbers are validated on web and API and stored as E.164 (`+63XXXXXXXXXX`). Existing rows are normalized so one number isn't stored in several formats.

## Affected repositories

- `fox-passport-republic-app`: `PhoneField` prefix, `PhoneNumberInput` leading-0, `normalizeContactPhone`, tests
- `fox-passport-republic-api`: `normalizeContactPhone`, `checkContactNumber`, backfill tool, tests

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-26-contact-number-ph-prefix/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-26-contact-number-ph-prefix/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-26-contact-number-ph-prefix/diagrams.md)

## Requirements

- **In scope:** the web Venue Foxer form, API venue-application validation, and the backfill of `VenueFoxerApplication.contactNumber` and `UserProfile.phone`.
- **Out of scope:** the Flutter mobile app, and the mobile-only rule for the profile phone (`PUT /profile`).

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-26-contact-number-ph-prefix/deliverables.md#acceptance-criteria).

## Testing requirements

- app: `pnpm type-check`, `pnpm lint`, `pnpm validate`, and `pnpm test` on phoneField / phone lib / ProfileSettingsClient / countryField (run from an uppercase `C:\` cwd)
- api: `pnpm test` (phone, contact-number, backfill), type-check, lint
- manual: the Venue Foxer form at desktop and 375px

## Dependencies and open questions

- The backfill runs on staging and prod only with owner approval.

## Implementation notes

- Checked with libphonenumber: `+6309171234567` is valid and normalizes to `+639171234567` (MOBILE); `+63281234567` is FIXED_LINE.

## QA outcomes

On the latest `staging` bases (2026-11-26):

- app: `type-check` passed · `validate` passed · `lint` passed (0 errors, warnings pre-existing) · `build` passed · `test` 1411/1412 passed. The 1 failure is `src/__tests__/data/permissions.test.ts`, a **pre-existing failure**: API `staging` gained a permission in #506 (`f8c8089`) that the app's copy doesn't have yet. This task touches no permissions.
- app targeted: phoneField (11), phone lib (28), venueApplication (2), countryField, ProfileSettingsClient: all passed.
- api: `tsc` passed. `lint` passed except a local-only CRLF working copy of `cancellation-policy.controller.ts` (stored as LF in git, untouched and not in the diff). The new phone, contact-number and backfill specs passed (43).
- api full `test`: **passed**, 248 files / 3402 tests, after migrating the local test DB (it was 8 migrations behind, so 19 integration files failed on `declineReason does not exist`).
- CI: app#446 Lint, Build & Test **passed**; api#529 Lint, Build & Test **passed**, and its Vercel preview passed.
- browser check: pending.

## Known limitations

- Mobile (Flutter) isn't changed. A PH landline sent from mobile now gets the API's 400.
- The profile phone (`PUT /profile`) still accepts PH landlines (out of scope). It shares only the leading-0 and paste handling.
- Pasting a number with another country's `+code` into the field isn't converted: it's read as digits and shows the error.

## Permanent documentation updated

- [architecture.md](../../architecture.md) deliverables index
