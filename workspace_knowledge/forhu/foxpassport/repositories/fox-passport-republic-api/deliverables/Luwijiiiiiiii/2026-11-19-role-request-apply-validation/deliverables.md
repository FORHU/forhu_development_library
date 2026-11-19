---
title: Role application validation (api#366) — deliverables
status: active
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
---

# Role application validation (api#366) — deliverables

## Deliverables

- Per-role required-field check on `POST /role-requests/apply`, with left-out list columns stored as `[]`.
- Prisma errors from the endpoint mapped or hidden (logged 500), never echoed.
- Regression spec `tests/role-request-apply-validation.spec.ts`.

## Step-by-step

1. **Contracts & schema:** none. No migration; response shape reuses `sendValidationError` (`code: "VALIDATION"`, `fields[]`).
2. **Server logic:** `parseApplicationData`, `REQUIRED_APPLICATION_FIELDS` + `checkRequiredFields` in `role-request.controller.ts`, run before any document is stored; catch block uses `isPrismaError` → `sendServerError`, else `sendFailure(…, 400)`. `isPrismaError` added to `src/utils/errors.ts`.
3. **Clients:** no change needed. Web and mobile already send what the database requires; mobile Venue without TIN now gets a clear message instead of a Prisma one.
4. **Verification:** new spec; Venue fixture in `provider-application-specialties.spec.ts` completed (it lacked DB-required fields and only passed because the service was stubbed); `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
5. **Delivery:** `/code-reviewer`, then PR to `staging` (`Closes #366`), PR mode `auto`, never merged by the agent.

## Acceptance criteria & checklist

- [x] Applying without `specializations` succeeds and stores `[]` (venueFoxer, eventFoxer, organizer); never a Prisma message.
- [x] Required `data` fields per role validated up front with field-level messages (Venue, Investor; Organizer keeps `validateOrganizerApplication`; Provider keeps `ProviderSpecialtySvc`).
- [x] Unexpected database errors return a generic 500 and are logged on the server (production; dev echoes, existing convention).
