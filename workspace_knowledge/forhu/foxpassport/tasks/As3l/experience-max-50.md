---
title: Years of Experience capped at 30, with CV-verified claims up to 50
status: done
updated: 2026-11-26
created_by: As3l
updated_by: []
owner: As3l
---

# Years of Experience capped at 30, with CV-verified claims up to 50

## Status and resume point

- **State:** done (merged into `staging`)
- **Done so far:**
  - linked api#423 and moved it to In progress; created branches from `origin/staging` in the app and api (As3l, 2026-11-26)
  - 30-year cap with in-field refusal and message on the web, and the API check for every role (As3l, 2026-11-26)
  - the "more than 30 years" claim: up to 50 with a CV that has references, a migration, and admin review actions (As3l, 2026-11-26)
  - `/code-reviewer` passed with no blockers. Committed and pushed both repos, opened app#441 and api#508 to `staging`, linked both to api#423, and posted the check results on each (As3l, 2026-11-26)
  - mobile left out of scope because As3l doesn't own it. My mobile edits were reverted and a note for the mobile owner was drafted (As3l, 2026-11-26)
  - the lead merged app#441 and api#508 into `staging`. api#423 is closed (completed); the board shows `Dev - Done` (As3l, 2026-11-26)
- **Next steps:**
  1. Not done before the merge: a browser check of the full flow on staging (see Testing requirements)
  2. Pass the mobile note to the mobile owner. Mobile still allows 0–100 with no CV
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/182, merged into `staging`)
  - `fox-passport-republic-app`: `fix/experience-max-50`, commit `d4edcd0f`, PR https://github.com/FORHU/fox-passport-republic-app/pull/441 (Merged into `staging`)
  - `fox-passport-republic-api`: `fix/experience-max-50`, commit `8ac1895`, PR https://github.com/FORHU/fox-passport-republic-api/pull/508 (Merged into `staging`; includes migration `20261126120000_experience_claim_cv`)
- **PR mode:** `manual` for this task. As3l first said not to open a PR, then asked for code review and PRs (2026-11-26). Both PRs are open and are never merged here.
- **Issues:** `fox-passport-republic-api#423` (https://github.com/FORHU/fox-passport-republic-api/issues/423), board status `Dev - Done`, closed (merged to staging)
- **Blockers and open questions:** mobile allows 0–100 with no CV, so after this ships mobile users entering 31 or more get the API's 400. The mobile owner needs to change it (see Known limitations).
- **Last verified:** 2026-11-26

## Objective

api#423: Years of Experience is capped at 30, and a value over the cap is refused in the field with an explanation. Someone with more than 30 years ticks "I have more than 30 years of experience". They may then enter up to 50, and must upload a CV listing their roles, with references. An admin checks the CV and its references, and then either:
- approves at the claimed number, or
- if they can't confirm it, sets experience to 30 and flags the CV for re-upload with a note.

The claim is kept, so the admin can still approve at the claimed number once a better CV comes back. This covers the Event Foxer, Provider and Organizer forms.

## Affected repositories

- `fox-passport-republic-app`: the cap, the claim checkbox with its CV upload, and the admin claim badge and actions
- `fox-passport-republic-api`: validation, CV enforcement, the `claimedExperience`/`portfolioFileId` columns, and the review `experienceDecision`
- `fox-passport-republic-mobile`: not edited (not ours). Its owner gets a note.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-26-experience-max-50/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-26-experience-max-50/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-26-experience-max-50/diagrams.md)

## Requirements

- **In scope:** every Years of Experience input, its API check, the CV claim, and admin review of the claim
- **Out of scope:**
  - other numeric fields
  - reference fields separate from the CV
  - existing rows above 30 (they stay as they are)
  - mobile code (its owner's change)

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-26-experience-max-50/deliverables.md#acceptance-criteria-423).

## Testing requirements

- app: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`
- api: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`; apply the migration to a dev database
- Browser, for each form (Event Foxer, Provider, Organizer):
  1. A fresh form shows no "more than 30 years" box.
  2. Type `3`, `1`: refused with "Maximum is 30 years. More than that? Tick the box below.", and the box appears.
  3. Tick the box and enter `42`: "42 years counts as 40+" appears. With no CV, Continue is blocked.
  4. Upload a PDF CV and submit.
  5. As admin, "Claims 40+ years" is shown. "Can't confirm" with a note sets the application to revision requested, flags the CV, and sets experience to 30.
  6. As the applicant, re-upload the CV: the application is pending again.
  7. As admin, "Approve at 40+ years": approved with 40 (shown as 40+).
  8. As the applicant, `/kyc` Documents: the approved role shows "40+ years of experience".

## Dependencies and open questions

None.

## Implementation notes

Decided with the developer on 2026-11-26:
- **30 cap, claims up to 50:** api#423 asked for 30. Veterans with more than 30 years may claim up to 50, a full working life (18 to 68), with a CV that an admin verifies.
- **All three forms**: Event Foxer, Provider and Organizer.
  - Provider and Organizer gained a `portfolioFile` (the CV). It is shown only when a claim is made.
  - Event Foxer's existing optional Portfolio / Resume is that same file.
- **Claims are bracketed:** a claim is stored as its bracket's start, in both `experience` and `claimedExperience`. The applicant still types a number, and the form shows its bracket.
  - 31–34 → 30+ (30)
  - 35–39 → 35+ (35)
  - 40–44 → 40+ (40)
  - 45–49 → 45+ (45)
  - 50 → 50

  The API sets `claimedExperience` only from a checked claim, never from the client. The label shows in the form summary and the admin review (`@/shared/lib/experienceBracket`, and the API's `experienceBracket`). For a 30+ claim the admin has no separate "Approve at 30", because the value is the same. A 30+ claim that is lowered still reads 30+; the flagged CV and the revision note show that it wasn't confirmed. (As3l, 2026-11-26)
- **The claim CV is PDF only** (As3l, 2026-11-26), because a browser can't preview Word for the admin.
  - Web: the upload takes `accept="application/pdf"` and `experienceCvError`. Ticking the box clears any earlier Event Foxer portfolio, which may be Word.
  - API: `assertPdfCv` runs on submit and on re-upload when `claimedExperience` is set ("The CV behind more than 30 years of experience must be a PDF").
  - A plain Event Foxer Portfolio / Resume can still be PDF or Word.
- **The applicant sees approved experience on `/kyc`** (As3l, 2026-11-26).
  - Each approved application in Documents shows "40+ years of experience" (or "30 years…", "50 years…", "12 years…").
  - Built with `experienceLine` in `src/app/kyc/_components/experienceLine.ts`, using the shared `experienceLabel`.
  - Not shown before approval, because review may still change it. No API change: `/role-requests/my` already returns these fields.
  - Nowhere else user-facing shows experience. Admins see it in Role Applications.
- **References go inside the CV:** no separate fields.
  - The form says the CV must list every role with dates, and at least 2 references (name, relationship, phone or email).
- **Admin "can't confirm"** sends one review call: `revision_requested` + `flaggedDocuments: ["portfolioFile"]` + a required note + `experienceDecision: "base"`, which sets experience to 30 and keeps the claim. On approval the admin picks "Approve at 42" (`claimed`) or "Approve at 30" (`base`).
- **The box appears only after a refusal:** "I have more than 30 years" shows once an entry over 30 is refused (e.g. `31`), and then stays, so it can be ticked or unticked. Most applicants never see it. (As3l, 2026-11-26)
- **Admin can find the CV:**
  - The claim badge has an "Open CV" button.
  - The document tile reads "CV (claims N years)".
  - The claim actions sit in one compact footer: Approve at N, Approve at 30, Can't confirm CV, Reject / Flag. The old two-row footer hid the CV tile. (As3l, 2026-11-26)
- **Refuse and explain:** a digit edit over the active limit (30, or 50 with the box ticked) is refused with a message. Non-digit input is kept and flagged, because of app#327.
- **No new issue:** everything is under api#423, at the developer's request.

## QA outcomes

Run on 2026-11-26 from a `C:\` path, after the claim flow was added:

**app**
- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- eslint on `role-application` and `AdminSubmissionsTable`: 0 errors. The 8 warnings are the existing label rule in files this task didn't write. The one warning `ExperienceClaim` had was fixed.
- Tests: 62 of 62 passed, covering:
  - the `role-application` util, hook and `ExperienceClaim` tests;
  - the new `AdminSubmissionsTable.experienceClaim` test. It caught `onApprove` dropping the decision, which is now fixed.
- Full `pnpm test`, from the earlier run: 1298 of 1299 passed. The one failure is `permissions.test.ts › vocabulary matches the API's`, a cross-repo drift check unrelated to this task. Not re-run after the claim flow.

**api**
- `pnpm validate`, `pnpm validate:rbac` and `pnpm build`: passed.
- eslint on the changed files: clean.
- 118 of 118 tests passed across nine specs:
  - `organizer-role`, `role-request-apply-validation`, `provider-application-details`;
  - the new `role-request-experience-decision`;
  - `role-approval-once`, `migrations.schema-coverage`, `portfolio-documents`, `retired-supply-roles`, `provider-application-specialties`.
- Migration `20261126120000_experience_claim_cv`:
  - its SQL was reviewed (nullable columns plus two FKs);
  - it was applied to the local dev database (`localhost:5433`), together with two pending staging migrations;
  - `prisma migrate diff` against the schema came back empty.
- Full `pnpm test` (earlier run): blocked by the environment. Integration and HTTP specs fail with Prisma errors against the local database, and the count differs between runs. None are role-request specs.

**After the box was made to appear only after a refusal:** `role-application` and admin claim tests 64 of 64, `pnpm type-check` and `pnpm validate` passed, and eslint shows 0 errors.

**After bracketing** (2026-11-26):
- app: 80 of 80 tests (`role-application` + admin claim); `pnpm type-check` and `pnpm validate` passed; eslint shows 0 errors (8 warnings, the existing label rule).
- api: 108 of 108 tests across the experience specs (including the new `years-of-experience.spec.ts`); eslint on the changed files is clean; `pnpm validate` and `pnpm build` passed.

**Bugs found while testing in the browser (As3l, 2026-11-26), fixed:**
- **Light experience field.**
  - Cause: Chrome's autofill and form-history style (`#E8F0FE`) on the input named `experience`. It isn't our `.field-invalid` style.
  - Fix: `autoComplete="off"` on the three Years of Experience inputs.
- **A Word CV showed as a broken image from "Open CV".**
  - Cause: `FilePreviewModal` only knew PDFs (`iframe`) and images (`img`).
  - Fix: shared `isPdfFile` and `isWordFile` helpers. The modal now shows "Word documents can't be previewed in the browser." and a download link.
- Re-run: 81 of 81 tests (`role-application` + admin claim, including a new Word CV test); `pnpm type-check` and `pnpm validate` passed; eslint shows 0 errors.

**After the claim CV became PDF only:**
- app: 82 of 82 tests; `pnpm type-check` and `pnpm validate` passed; eslint is clean.
- api: 95 of 95 across the experience and portfolio specs (including the new `experience-cv-pdf.spec.ts`); eslint is clean; `pnpm validate` and `pnpm build` passed.

**After adding experience to `/kyc`:** 90 of 90 app tests (the new `experienceLine` test, `role-application` and admin claim); `pnpm type-check` and `pnpm validate` passed; eslint is clean.

**Browser check:** in progress by As3l. The two bugs above came from it.

## Known limitations

- **Mobile:** it caps at 100 and has no claim or CV.
  - Its users entering 31 or more get the API's 400 "Claiming more than 30 years of experience needs a CV with references".
  - The API stores a claim as its bracket start (30/35/40/45/50), and the claim CV must be a PDF.
  - The mobile owner should cap at 30 for now, or add the claim and a CV upload. The API accepts `portfolioFileId`, or a multipart `portfolioFile`, for all three roles.
- **Autofill elsewhere:** other inputs in the app can still get Chrome's light autofill background, because there's no app-wide `:-webkit-autofill` style. This predates the task and is left as a possible follow-up.
- **Verification is manual:** the admin reads the references in the CV and contacts them outside FoxPassport. Nothing records that they were contacted.

## Permanent documentation updated

None yet.
