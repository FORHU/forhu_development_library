---
title: Portfolio uploads take documents only; portfolio links kept and validated (app#371)
status: done
updated: 2026-12-02
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Portfolio uploads take documents only; portfolio links kept and validated (app#371)

## Status and resume point

- **State:** done: PRs api#428, app#389, mobile#483 merged to `staging` 2026-11-23; issue closed and card moved to `Merged at staging` (Luwijiiiiiiii, 2026-12-02)
- **Done so far:**
  - Branches created from `origin/staging`, issue moved to In progress, code paths mapped, design decided (PDF/DOC/DOCX; Event Foxer gets `portfolioUrls`; mobile adds `file_picker`), deliverables package written (Luwijiiiiiiii, 2026-11-21)
  - API, web and mobile implemented with tests (Phases 1–3); automated checks run, see QA outcomes (Luwijiiiiiiii, 2026-11-21)
  - Developer tested end to end (web apply, admin review, resubmit, mobile apply) (Luwijiiiiiiii, 2026-11-21)
  - `/code-reviewer`: fixed one gap (a Word file uploaded as a portfolio could be named as an identity document; `assertIdentityDocuments` refuses it, with a test); committed, pushed, PRs opened (Luwijiiiiiiii, 2026-11-21)
- **Next steps:**
  1. CI passed on api#428, app#389, mobile#483 (2026-11-21).
  2. Review and merge API first (migration), then app and mobile. When merged, app#371 goes to QA Verified.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (no PR needed: synced into `staging` by the sync-workspace-knowledge workflow, c997091, 2026-11-21); `fox-passport-republic-api`: `fix/portfolio-document-uploads` (from `c5001df`); `fox-passport-republic-app`: `fix/portfolio-document-uploads` (from `b46c6fd3`); `fox-passport-republic-mobile`: `fix/portfolio-document-uploads` (from `fce63a7`); all three committed and pushed
- **PR mode:** `auto` (visibility: `ready`; inherited from project README)
- **Issues:** `fox-passport-republic-app#371` (https://github.com/FORHU/fox-passport-republic-app/issues/371), closed (merged to staging), board `Merged at staging`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-02

## Objective

Restrict role-application portfolio uploads to PDF, DOC and DOCX on every client and on the server (checked from the file's bytes), keep the option to give links to externally hosted portfolios, and validate those links with clear feedback.

## Affected repositories

- `fox-passport-republic-api`: `portfolio` upload purpose, private upload purpose, portfolio type check at apply/resubmit, link validation, `EventFoxerApplication.portfolioUrls` migration.
- `fox-passport-republic-app`: portfolio picker formats and copy, Event Foxer links field, link validation, Word handling in uploader and admin panel.
- `fox-passport-republic-mobile`: `file_picker` document picker for the portfolio slot, Event Foxer links field, link validation.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/diagrams.md)

## Requirements

- **In scope:** Event Foxer portfolio file (web apply, web resubmit, mobile apply, mobile resubmit); Event Foxer and Provider portfolio links; API validation of both; admin display of Event Foxer links and Word portfolios.
- **Out of scope:** ID/clearance/selfie/proof-of-funds formats (unchanged); public Foxer profile portfolio images (`FoxerProfile`, `EventFoxersSection`); existing stored image portfolios (left readable).

## Acceptance criteria

See [deliverables.md § 3](../../deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/deliverables.md#3-acceptance-criteria) (AC-1 to AC-6).

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
- Mobile: `flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, feature isolation scan, `flutter test`.

## Dependencies and open questions

- App and mobile depend on the API change (new purpose, column). The API PR should land first.
- Older mobile builds send an image portfolio and will be refused after the API change. This is intended; note it in the PR.

## Implementation notes

- API: `file-signature.ts` gains the `word` kind (DOC by OLE header + `WordDocument` stream; DOCX by ZIP + `[Content_Types].xml` + `word/document`) and the `portfolio` purpose; `/files/upload-private` takes `purpose`; multipart `portfolioFile` is stored as `portfolio`; `assertPortfolioDocument` in `role-request.service.ts` rechecks the stored type at apply and resubmit; `src/utils/portfolio-urls.ts` validates links for Event Foxer and Provider; `EventFoxerApplication.portfolioUrls` + hand-written migration.
- Web: `uploadRules.ts` mirrors the `portfolio` purpose (extension fallback for typeless Word files); `FileUploader` `purpose` prop (no preview for Word); Event Foxer links field; Provider links validated; resubmit uses the portfolio purpose; admin shows links (only http(s) clickable) and offers Word files as a download. `src/shared/lib/portfolioUrls.ts` mirrors the API rules.
- Mobile: `lib/shared/documents/document_picker.dart` (`file_picker` ^13.4.0, pdf/doc/docx, 15 MB); `DocumentRow(document: true)`; Event Foxer links field with inline errors; resubmit uploads the portfolio with `purpose=portfolio`; new l10n strings.
- Web `.next/dev` (stale dev-server types from `feat/google-credential-setup`, referencing `account-setup`) was moved to the session scratchpad so `pnpm build` could type-check; `next dev` regenerates it.

## QA outcomes

Run 2026-11-21 (Luwijiiiiiiii):

- API: `pnpm validate` passed; `pnpm validate:rbac` passed; `pnpm lint` passed; `pnpm build` passed; `pnpm test` 2507 passed, 11 failed / 47 files failed, all `ECONNREFUSED` integration tests (no local database), none in upload/role-request/file code: Blocked (environment). Targeted: `portfolio-documents`, `role-request-apply-validation`, `file-signature`, `s3.upload-validation` all passed.
- Web: `pnpm validate` passed; `pnpm lint` 0 errors (86 warnings, the one in new code fixed); `pnpm type-check` passed; `pnpm build` passed; `pnpm test` 1100 passed, 1 failed: `permissions.test.ts` (API `staging` has `rewards:manage`, app `staging` doesn't): Pre-existing.
- Mobile: `flutter gen-l10n` passed; `dart format` on changed files passed (the whole-repo run crashed inside dartdev); `flutter analyze` no issues; feature isolation: none in `roles` (older cross-feature imports elsewhere are pre-existing); `flutter test` 1840 passed.
- Manual (browser/phone): passed, tested by the developer.
- After review fix: API targeted suites 84 + `retired-supply-roles` 13 passed; `validate`, `lint`, `tsc` passed.

## Known limitations

- Older mobile builds still send an image as `portfolioFile`; the API now refuses it with the portfolio message.
- Portfolios stored before this change (images) stay readable; only new uploads and resubmits are checked.
- Provider links saved before this change were never validated; the admin panel shows non-http(s) ones as plain text.

## Permanent documentation updated

- [Project architecture deliverables index](../../architecture.md#deliverables--feature-architecture)
