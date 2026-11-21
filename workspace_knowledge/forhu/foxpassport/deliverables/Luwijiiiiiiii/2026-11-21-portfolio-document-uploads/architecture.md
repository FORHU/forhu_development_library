---
title: Portfolio Document Uploads and Links Feature Architecture
status: active
updated: 2026-11-21
created_by: Luwijiiiiiiii
updated_by: []
---

# Portfolio Document Uploads and Links Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/architecture.md`.
Technical design for app#371: portfolio uploads take documents only (PDF, DOC, DOCX), and portfolio links stay available and are validated.

---

## 1. Feature Overview & Objectives

- **Purpose:** A role applicant's portfolio/resume upload currently takes any image (JPG, PNG, WebP, GIF) or a PDF. The issue asks that it accept documents only (PDF, DOC, DOCX), that the server reject anything else even when the client is bypassed, and that applicants can still give links to externally hosted portfolios, with invalid links refused.
- **Issue:** [app#371](https://github.com/FORHU/fox-passport-republic-app/issues/371).
- **Scope:** `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`.
- **Decisions (Luwijiiiiiiii, 2026-11-21):**
  - Formats: PDF, DOC, DOCX, recognised from the file's bytes.
  - Event Foxer gets a portfolio links field (new `portfolioUrls` column), as Provider already has.
  - Mobile adds the `file_picker` dependency for the portfolio slot; ID slots keep the photo picker.

## 2. How It Works Today (staging, 2026-11-21)

| Role | Portfolio file | Portfolio links |
|---|---|---|
| Event Foxer (`EventFoxerApplication`) | `portfolioFileId` (optional), image or PDF | none |
| Provider (`ProviderFoxerApplication`) | none | `portfolioUrls String[]`, comma-separated input, not validated |

Upload paths for the portfolio file:

- **Web:** `HostApplicationClient` → `FileUploader private` (accept = `UPLOAD_ACCEPT.document`) → `POST /files/upload-private` → `S3Svc.uploadPrivateFile` → `checkUpload(..., "document")` (image or PDF). The returned `fileId` is sent as `data.portfolioFileId` to `POST /role-requests/apply`.
- **Mobile:** `role_application_page` `DocumentRow` (photo picker) → multipart `portfolioFile` on `POST /role-requests/apply` → `FileSvc.storePrivateDocument` → same `"document"` check.
- **Resubmit:** `PATCH /role-requests/:id/resubmit-documents` takes already-uploaded fileIds keyed by field (`portfolioFile` included). `RoleRequestService.resubmitDocuments` checks ownership (`assertOwnDocuments`), not type.

The API's `src/utils/file-signature.ts` is the single list of formats; the web's `src/shared/lib/uploadRules.ts` mirrors it ("change both together").

## 3. How The Change Works

### 3.1 API

- **File signatures:** add a `document` file kind (`pdf`, `doc`, `docx`):
  - DOC: OLE compound file header `D0 CF 11 E0 A1 B1 1A E1`, mime `application/msword`.
  - DOCX: ZIP local header `PK\x03\x04` whose entries include `word/document.xml` (or `[Content_Types].xml` + `word/`). A plain ZIP, XLSX or PPTX is refused. Mime `application/vnd.openxmlformats-officedocument.wordprocessingml.document`.
  - New upload purpose `portfolio` = PDF, DOC, DOCX, with its own `FILE_UNSUPPORTED.portfolio` message ("Use a PDF or Word document (.pdf, .doc, .docx)") and a 15 MB cap.
  - The existing `document` purpose (IDs, clearances, proof of funds) is unchanged: images + PDF. A Word file is still refused for an ID.
- **Private upload:** `POST /files/upload-private` accepts an optional `purpose` form field (`document` default, `portfolio`). `S3Svc.uploadPrivateFile` takes the purpose. Word files are stored as-is (no transcode).
- **Apply (multipart, mobile):** the `portfolioFile` multipart field is stored with purpose `portfolio`, so an image is refused before anything is stored. The multer size limit stays 15 MB.
- **Apply / resubmit (fileId, web):** when `portfolioFileId` (apply) or `documents.portfolioFile` (resubmit) is set, the service loads the `File` row (already loaded for the ownership check) and refuses it unless its stored `type` is a portfolio mime. This closes the bypass where a client uploads an image as a `document` and then names it as the portfolio.
- **Links:** one helper `checkPortfolioUrls(list)` used by Provider and Event Foxer applications: at most 5 links, each at most 2,048 characters, parsed with `new URL`, `http:`/`https:` only, with a host that contains a dot. It answers a message naming the bad link. Stored trimmed and de-duplicated.
- **Schema:** `EventFoxerApplication.portfolioUrls String[] @default([])`. Additive, with a default, so it is safe on a populated table (no backfill). Hand-check the generated SQL; it should be one `ALTER TABLE "event_foxer_applications" ADD COLUMN "portfolioUrls" TEXT[] DEFAULT ARRAY[]::TEXT[]`.
- **Reads:** `role-request.repository.ts` already returns the application row, so `portfolioUrls` comes back for admins automatically. Confirm the admin list includes it.

### 3.2 Web app

- `uploadRules.ts`: mirror the new `portfolio` purpose (types, `UPLOAD_ACCEPT.portfolio` including `.pdf,.doc,.docx` extensions as well as mimes, since some browsers give `.doc` an empty `File.type`), plus its message. `checkUploadFile` falls back to the extension when `file.type` is empty.
- `HostApplicationClient`: the portfolio `FileUploader` gets `accept={UPLOAD_ACCEPT.portfolio}` and `purpose="portfolio"`, with hint copy "PDF, DOC or DOCX, up to 15MB". Add a "Portfolio links (optional)" field, validated inline with the same rules as the API, and send `portfolioUrls`.
- `FoxerApplicationClient` (Provider): validate the existing links field inline with the shared helper.
- `FileUploader`: pass `purpose` through to `/files/upload-private`. A Word file has no inline preview, so show the file name and icon instead.
- `ResubmitDocumentsClient`: `portfolioFile` gets the portfolio accept and purpose.
- `AdminSubmissionsTable`: show Event Foxer `portfolioUrls` as links (`rel="noopener noreferrer"`, `target="_blank"`). A Word portfolio offers a download instead of an inline preview.

### 3.3 Mobile

- Add `file_picker` to `pubspec.yaml`. Use a portfolio picker limited to `pdf`, `doc`, `docx` (`FileType.custom`), behind a small interface in `lib/shared/` so tests can fake it.
- `RoleApplication.portfolioFile` becomes a picked document (name, bytes, mime), not a `PickedPhoto`. The multipart part sends the right content type.
- Event Foxer form gets the links field (`portfolio` → `portfolioUrls`), as Provider has. Both validate links on the client with the same rules.
- `role_resubmit_page`: the `portfolioFile` slot uses the document picker.
- New strings go through `lib/l10n/app_en.arb` and `flutter gen-l10n`.

## 4. How It Collides & Integrates With The Project

- **Affected layers:** API file-signature util, S3/file services, role-request controller/service/repository, Prisma schema + migration; web role-application, shared upload and admin components; mobile roles feature and a new shared picker.
- **Shared contracts:** `file-signature.ts` ↔ `uploadRules.ts` must change together (documented in both files). Mobile mirrors the formats in its picker.
- **Existing portfolio files:** already-stored image portfolios stay readable. Only new uploads and resubmits are checked. An admin can still flag an old image portfolio for resubmission.
- **Admin preview:** private files are served through short-lived links (`utils/private-files.ts`). Check the content type is preserved so a DOCX downloads with the right name.
- **Mobile build:** a new native plugin (`file_picker`) needs `flutter pub get` and a rebuild. Check Android release build (the Stripe lint issue in mobile#371 showed release builds are sensitive to new plugins).
- **Older mobile builds:** they still send an image as `portfolioFile`. After this change the API refuses it with the portfolio message. This is intended, but the old app shows that error on submit. Note it in the PR.
- **Boundaries:** API layer rules (`pnpm validate`): the URL/format helpers live in `src/utils/`, the type check on a stored file lives in the service (repository does the read). Mobile: picker in `lib/shared/`, no cross-feature imports.

## 5. Data Flow

```mermaid
sequenceDiagram
  autonumber
  actor A as Applicant
  participant W as Web / Mobile form
  participant F as POST /files/upload-private
  participant R as POST /role-requests/apply
  participant S as RoleRequestService
  participant DB as Postgres (File, *Application)

  A->>W: Picks portfolio file, types links
  W->>W: Client check (pdf/doc/docx, 15MB, URL rules)
  alt Web (two steps)
    W->>F: file + purpose=portfolio
    F->>F: checkUpload(bytes, "portfolio")
    F->>DB: File { type: pdf/msword/docx }
    F-->>W: fileId
    W->>R: data { portfolioFileId, portfolioUrls }
  else Mobile (one multipart request)
    W->>R: portfolioFile part + data { portfolioUrls }
    R->>R: checkUpload(bytes, "portfolio") then store
  end
  R->>R: checkPortfolioUrls(portfolioUrls)
  R->>S: submitApplication
  S->>DB: own file? type is a portfolio mime?
  S->>DB: create EventFoxerApplication
  S-->>A: 201, or 400 with the reason
```

## 6. Data Contracts

```typescript
// API src/utils/file-signature.ts
export type FileKind = "image" | "video" | "pdf" | "word";
export const UPLOAD_KINDS = {
  image: ["image"],
  media: ["image", "video"],
  document: ["image", "pdf"],   // unchanged: IDs, clearances, proof of funds
  portfolio: ["pdf", "word"],   // new
} as const;

// POST /files/upload-private  (multipart)
//   file: binary, purpose?: "document" | "portfolio"   (default "document")

// POST /role-requests/apply  data (JSON string), Event Foxer and Provider
interface PortfolioFields {
  portfolioFileId?: string;     // Event Foxer only
  portfolioUrls?: string[];     // Event Foxer (new) and Provider; ≤5, http(s), ≤2048 chars
}
```

## 7. Security, Permissions & Access Control

- File type is decided from bytes, never from the name or client Content-Type (existing rule).
- The portfolio's type is checked again at apply/resubmit from the stored `File.type`, so uploading through the `document` route and naming the file as the portfolio doesn't work.
- Ownership check on referenced files is unchanged (`assertOwnDocuments`).
- Links: `http(s)` only, so no `javascript:`/`data:` links reach the admin panel. Admin renders them with `rel="noopener noreferrer"`.
- Word files are stored in the private bucket and never rendered inline, so no macro/HTML preview runs in the admin's browser.
