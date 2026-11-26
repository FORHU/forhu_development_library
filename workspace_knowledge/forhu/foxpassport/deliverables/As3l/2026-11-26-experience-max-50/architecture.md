---
title: Years of Experience capped at 30, with CV-verified claims up to 50 — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Years of Experience capped at 30, with CV-verified claims up to 50 — architecture

Task: [experience-max-50](../../../tasks/As3l/experience-max-50.md) · Issue: fox-passport-republic-api#423

## Scope

api#423 caps Years of Experience at 30 and asks for the limit to be enforced in the field. The developer added a way for veterans to go beyond it: tick "more than 30 years", enter up to 50, attach a CV with references, and an admin verifies it.

What was there before:

| Where | Before |
|---|---|
| Web forms (Event Foxer `HostApplicationClient`, Provider and Organizer `FoxerApplicationClient`) | Any text accepted, "Enter whole years (0–100)" |
| API | Organizer and Provider 0–100; **Event Foxer unchecked** (`experience String?`) |
| CV / Portfolio file | Event Foxer only (`portfolioFile`, PDF or Word) |
| Admin (`AdminSubmissionsTable`) | Shows "N years"; previews files; Approve, Reject, or flag documents for re-upload |

## Design

**API**
- `src/utils/years-of-experience.ts` holds the rules:
  - `BASE_MAX_YEARS_OF_EXPERIENCE = 30` and `MAX_YEARS_OF_EXPERIENCE = 50`;
  - `checkYearsOfExperience` accepts 0–50;
  - `applyExperienceClaim` makes anything over 30 require a CV, and stores the claim as its bracket start (`experienceBracket`: 31–34→30, 35–39→35, 40–44→40, 45–49→45, 50→50) in `experience` and `claimedExperience`.
- **Schema** (migration `20261126120000_experience_claim_cv`, nullable columns only):
  - `claimedExperience Int?` on all three application models;
  - `portfolioFileId` + `portfolioFile` relation on `ProviderFoxerApplication` and `OrganizerApplication`.
- **Apply:**
  - The client's `claimedExperience` is always dropped.
  - Event Foxer and Provider are checked before any upload is stored. A CV counts if it's `portfolioFileId` or a multipart `portfolioFile`.
  - The Organizer is checked in `validateOrganizerApplication`.
- **Review:** `PATCH /role-requests/review/:id` takes `experienceDecision`:
  - `"base"` sets `experience` to 30;
  - `"claimed"` restores `claimedExperience`;
  - it is refused when there's no claim;
  - it goes through `RoleRequestRepo.updateApplicationExperience`;
  - the Event Foxer value is stored as text.
- The admin list includes `portfolioFile` for Provider and Organizer, so the existing preview, flag and re-upload flow covers the CV.

**Web**
- `utils/yearsOfExperience.ts`:
  - the limits are 30 and 50;
  - every helper takes `max`;
  - `experienceClaimError` asks for more than 30 years plus a CV when the claim is ticked.
- `useYearsOfExperienceInput(max)` refuses an edit over the active limit and explains it. At 30 the message points to the checkbox.
- `ExperienceClaim` appears only after an edit over 30 is refused (`offerClaim`, which stays set), or while claiming. It holds the checkbox, the CV upload (`purpose="portfolio"`) and the references instructions. All three forms use it.
  - On the Event Foxer form, the Documents step's optional Portfolio/Resume is hidden while claiming, because the CV is that file.
- `AdminSubmissionsTable`:
  - a "Claims N years — check the CV and its references" badge, plus "currently 30" once it has been lowered;
  - "Approve at N" and "Approve at 30";
  - "Can't confirm: set to 30 and flag the CV". It opens the revision modal with the CV pre-flagged and the claim checkbox ticked, and a note is required.

```mermaid
flowchart TD
  T[Applicant types years] --> G{over the limit?<br/>30, or 50 if ticked}
  G -- yes --> R[Refused: 'Maximum is 30 years. More than that? Tick the box below.']
  G -- no --> C{more than 30?}
  C -- no --> S[Submit]
  C -- yes --> CV{CV uploaded?}
  CV -- no --> B[Blocked: 'Upload your CV to claim more than 30 years']
  CV -- yes --> S
  S --> API{API: 0–50, CV if over 30}
  API -- no --> X[400]
  API -- yes --> DB[(experience + claimedExperience + portfolioFile)]
  DB --> A{Admin checks CV and references}
  A -- confirmed --> OK[Approve at claimed]
  A -- "can't confirm" --> L[experience = 30, CV flagged + note]
  L --> RU[Applicant re-uploads CV] --> A
  A -- partly --> OK30[Approve at 30]
```

## Collisions and edge cases

- **Existing data:** rows over 30 are untouched. Validation runs only on new applications.
- **Migration:** adds nullable columns and FKs to the files table, with no backfill. It's safe on populated tables (API AGENTS.md §5).
- **Re-upload:** this reuses `resubmitDocuments`. `DOCUMENT_FIELD_TO_DB_COLUMN` already maps `portfolioFile` → `portfolioFileId`, and the new columns make it work for Provider and Organizer.
- **Security:** `claimedExperience` is never taken from the client. The CV passes the existing `assertOwnDocuments` and `assertPortfolioDocument` (PDF or Word, uploaded by the applicant).
- **Auth / RBAC:** unchanged. The review route is still admin-only.
- **Mobile:** not changed here. 31 or more without a CV now gets a 400. See the task's Known limitations.
- **app#327:** non-digit input is still kept as typed and flagged.
