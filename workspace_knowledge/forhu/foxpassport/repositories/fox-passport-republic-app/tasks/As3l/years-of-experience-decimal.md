---
title: Years of Experience keeps what was typed (app#327)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Years of Experience keeps what was typed (app#327)

## Status and resume point

- **State:** done (merged into `staging`: `app#353` (2026-11-19); archived by rmValdez, 2026-12-10)
- **Done so far:** Confirmed the cause on `origin/staging`.
  - `replace(/\D/g, "")` turns `2.5` into `25` in three places: Provider (`handleProviderExperienceChange`), Organizer (inline `onChange`) and Event Foxer (`HostApplicationClient.handleExperienceChange`).
  - Keeping only the leading digits isn't enough, because typing key by key still gives `25`.
  - Created `fix/years-of-experience-decimal` from `origin/staging` at `79429527`. Moved #327 to In progress. (As3l, 2026-11-19)
  - Implemented deliverables 1–6, uncommitted:
    - New `utils/yearsOfExperience.ts` and its test.
    - `IconField` takes `error` and uses the shared `FieldControl` / `FieldError` / `field-invalid`.
    - Provider, Organizer and Event Foxer keep the value as typed, with no `pattern`, and show the inline error.
    - Each step's `validate` blocks on an invalid value.
    - Provider and Organizer submit `toYearsOfExperience`. Event Foxer sends the trimmed string.
  - `/code-reviewer`: pass. (As3l, 2026-11-19)
  - At the user's request, committed `40669da5`, pushed, and opened PR #353 to `staging`, assigned to As3l.
  - Linked it to #327 with GraphQL `addCloseIssueReferences` (`issueId` + `pullRequestIds`). Verified: `closingIssuesReferences` = [327].
  - CI `Lint, Build & Test` passed (3m46s). (As3l, 2026-11-19)
- **Next steps:**
  1. Browser check on the three forms.
  2. Mark done.
  3. The lead reviews and merges PR #353 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/years-of-experience-decimal` (from `origin/staging` at `79429527`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/353, Open (Awaiting review).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#327` (https://github.com/FORHU/fox-passport-republic-app/issues/327), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Years of Experience takes whole years from 0 to 100 and never turns what was typed into a different number. A decimal or out-of-range value shows "Enter whole years (0–100)" and blocks the step.

## Affected repositories

- `fox-passport-republic-app`: `src/features/role-application/components/FoxerApplicationClient.tsx` and `HostApplicationClient.tsx`; a new `src/features/role-application/utils/yearsOfExperience.ts` with tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-19-years-of-experience-decimal/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-19-years-of-experience-decimal/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-19-years-of-experience-decimal/diagrams.md)

## Requirements

- **In scope:** the Years of Experience field on the Provider, Organizer and Event Foxer applications (web app).
- **Out of scope:**
  - The API, which already rejects non-integers for Provider and Organizer.
  - The Event Foxer payload shape (still a string).
  - The mobile app (finding F7, a separate repo).

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-19-years-of-experience-decimal/deliverables.md#acceptance-criteria).

## Testing requirements

- Run `pnpm type-check`, `pnpm lint` and `pnpm test` (uppercase `C:\` cwd).
- `pnpm validate` and `pnpm build` are skipped, because the change stays inside the role-application feature. If the change grows, run them.

## QA outcomes

2026-11-19 (As3l):
- `pnpm validate`: passed. `pnpm type-check`: passed.
- Lint (role-application): passed. 0 errors; the 8 `label-has-associated-control` warnings were already there.
- New test `yearsOfExperience.test.ts`: 19 of 19 passed.
- Full `pnpm test`: 148 of 149 files passed (1055 of 1056 tests). **Pre-existing failure:** `src/__tests__/data/permissions.test.ts` "same names, same order" (the app's PERMISSIONS don't match the sibling API clone's).
- `pnpm build`: skipped, because the change stays inside one client feature with no routing or caching. Also, on `staging` it exits 1 at Next.js's security-advisory gate (`next` 16.4.2), as recorded on app#326.
- Prettier: the touched files are clean.
- Browser check: pending.
- **Follow-up (not changed here):** the mobile app has the same bug (finding F7).
