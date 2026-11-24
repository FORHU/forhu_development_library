---
title: Portfolio Document Uploads and Links Deliverables & Execution Plan
status: active
updated: 2026-11-21
created_by: Luwijiiiiiiii
updated_by: []
---

# Portfolio Document Uploads and Links Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/deliverables.md`.
Step-by-step plan for [app#371](https://github.com/FORHU/fox-passport-republic-app/issues/371). Design: [architecture.md](architecture.md).

Branch in every repo: `fix/portfolio-document-uploads` (from `origin/staging`).

---

## 1. Deliverables Breakdown

1. **API:** a `portfolio` upload purpose (PDF, DOC, DOCX by bytes), purpose-aware private upload, portfolio type check at apply/resubmit, shared portfolio URL validation, `EventFoxerApplication.portfolioUrls` column.
2. **Web:** document-only portfolio picker with clear format copy, Event Foxer links field, inline link validation (Event Foxer + Provider), Word-file handling in uploader and admin panel.
3. **Mobile:** document picker (`file_picker`) for the portfolio slot, Event Foxer links field, link validation, localized copy.
4. **Tests** for each of the above.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Contracts & Data Schema (API)**
  - [x] `file-signature.ts`: `word` kind, DOC (OLE header) and DOCX (ZIP with `word/document.xml`) detection, `portfolio` purpose, message, size cap.
  - [x] Prisma: `EventFoxerApplication.portfolioUrls String[] @default([])`; hand-check the migration SQL; `pnpm exec prisma generate`.
  - [x] `src/utils/portfolio-urls.ts`: `checkPortfolioUrls` (≤5, ≤2048 chars, http/https, dotted host, trim + de-dupe).

- [x] **Phase 2: Core Server Logic & API Endpoints**
  - [x] `/files/upload-private`: optional `purpose` (`document` | `portfolio`), passed to `S3Svc.uploadPrivateFile`; Word stored without transcode.
  - [x] `role-request.controller.ts` apply: multipart `portfolioFile` stored with purpose `portfolio`; validate `portfolioUrls` for Event Foxer and Provider before any file is stored.
  - [x] `role-request.service.ts`: refuse a `portfolioFileId` / resubmitted `portfolioFile` whose `File.type` isn't a portfolio mime.
  - [x] Unit tests: signature detection (PDF, DOC, DOCX accepted; PNG/JPG/GIF, plain ZIP, XLSX refused), purpose routing, apply refuses image portfolio (multipart and fileId), resubmit refuses image portfolio, URL rules.

- [x] **Phase 3: Frontend Clients**
  - [x] Web `uploadRules.ts`: mirror `portfolio` purpose; extension fallback for empty `File.type`.
  - [x] Web `FileUploader`: `purpose` prop → `/files/upload-private`; Word file shows name + icon, no preview.
  - [x] Web `HostApplicationClient`: portfolio accept/purpose + format hint; links field with inline errors; send `portfolioUrls`.
  - [x] Web `FoxerApplicationClient`: inline link validation on Provider links.
  - [x] Web `ResubmitDocumentsClient`: portfolio accept/purpose.
  - [x] Web `AdminSubmissionsTable`: Event Foxer links; Word portfolio as download.
  - [x] Mobile: `file_picker` dependency; shared document picker interface + device implementation.
  - [x] Mobile `RoleApplication`: portfolio as picked document with mime; Event Foxer `portfolioUrls`; link validation.
  - [x] Mobile `role_application_page` / `role_resubmit_page`: document picker for portfolio; links field for Event Foxer; l10n strings + `flutter gen-l10n`.
  - [x] Tests: web `uploadRules` + link helper; mobile `role_application_test` (payload, validation) and picker fake.

- [ ] **Phase 4: Automated Verification & Quality Gates**
  - [ ] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [ ] App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
  - [ ] Mobile: `flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, feature isolation scan, `flutter test`.
  - [ ] Manual: Event Foxer apply on web with PDF, DOCX, DOC (accepted) and PNG (refused at picker and, via a forced request, at API); bad link refused; admin sees links and downloads the Word file. Mobile apply with a PDF.

- [ ] **Phase 5: Staging Review & Delivery Gate**
  - [ ] `/code-reviewer` on each repo.
  - [ ] PR mode `auto`: commit, push, open PRs to `staging` with `Closes FORHU/fox-passport-republic-app#371` (never merged by the agent).
  - [ ] `gh pr checks` on each PR.
  - [ ] API PR lands first (migration + new purpose); app and mobile depend on it.

---

## 3. Acceptance Criteria

- [ ] AC-1: Portfolio pickers (web Event Foxer apply, web resubmit, mobile apply, mobile resubmit) offer PDF, DOC, DOCX only, and say so.
- [ ] AC-2: The API refuses an image (or any non-PDF/Word file) as a portfolio through every path: multipart apply, fileId apply, resubmit, with "Use a PDF or Word document (.pdf, .doc, .docx)".
- [ ] AC-3: ID/clearance uploads still accept images and PDF and still refuse Word files.
- [ ] AC-4: Event Foxer and Provider applicants can give portfolio links; invalid ones (not http/https, malformed, too long, more than 5) are refused with a message on the client and by the API.
- [ ] AC-5: Admins see Event Foxer portfolio links and can open a Word portfolio.
- [ ] AC-6: All repo checks pass, or any failure is reported as pre-existing/blocked.
