---
title: Role application validation (api#366) — architecture
status: active
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
---

# Role application validation (api#366) — architecture

## How it works

`POST /role-requests/apply` (`src/modules/role-request/role-request.controller.ts`, `RoleRequestController.apply`) now runs three things the issue asked for:

1. **Readable `data`.** `parseApplicationData` reads the multipart JSON string (or a JSON-body object). Invalid JSON, an array, or a non-object answers 400 "The application details could not be read." instead of the parser's text.
2. **Required fields per role, before any document is stored.** `checkRequiredFields(roleType, data)` validates a per-role Joi schema (`REQUIRED_APPLICATION_FIELDS`) with `abortEarly: false` and answers through `sendValidationError` (400, `code: "VALIDATION"`, `fields[]`, same shape as the rest of the API). Defaults are written back into `data`.

   | Role | Checked | Defaulted |
   |---|---|---|
   | venueFoxer | `businessName`, `contactNumber`, `address`, `tinNumber` (non-empty, trimmed) | `specializations` → `[]` |
   | eventFoxer | none | `specializations` → `[]` |
   | organizer | (other fields stay in `validateOrganizerApplication`) | `specializations` → `[]` |
   | investor | `investmentRange` number 0 – 9,999,999,999.99 | `interests` → `[]` |
   | providerFoxer | unchanged (`ProviderSpecialtySvc.check`) | none |

   Only columns the database requires (`String`/`String[]`/`Decimal` without a default) are listed. Anything this check refuses was already refused by Postgres/Prisma before, so no client that worked starts failing.
3. **No Prisma text in responses.** The catch block sends any Prisma Client error (`isPrismaError`, new in `src/utils/errors.ts`) to `sendServerError`: recognised codes get their fixed message (`fromPrisma`), anything else is logged with its stack and answered 500 `INTERNAL`. Plain `Error`s from the service ("…already pending") keep their message and 400 via `sendFailure`.

## How it collides / integrates with the project

- **Clients:** the web app always sends `specializations`/`interests`; mobile (`role_application.dart`) sends `specializations` always and `tinNumber` only when filled. A Venue application from mobile without a TIN failed at the database before; now it gets "TIN Number is required." Clients that read `message` keep working. `fields[]` and `code` are new, optional extras.
- **Shared utils:** adds `isPrismaError` to `src/utils/errors.ts`. `event-template.controller.ts` has a local copy of the same check; left alone (out of scope), can switch later.
- **Dev vs prod:** `sendServerError` echoes the original message in a 500 when `NODE_ENV !== "production"` (existing convention); production always says "Something went wrong".
- **Layers:** controller-only change plus a util; `pnpm validate` passes. No schema change, no migration.

## Data flow

```mermaid
sequenceDiagram
  participant C as Client (web / mobile)
  participant Ctl as RoleRequestController.apply
  participant S3 as FileSvc (private docs)
  participant Svc as RoleRequestService
  participant DB as Prisma / Postgres
  C->>Ctl: roleType + data (+ files)
  Ctl->>Ctl: parseApplicationData → 400 if unreadable
  Ctl->>Ctl: role check, checkRequiredFields → 400 VALIDATION + fields[]
  Ctl->>Ctl: Provider specialties, TIN, contact number
  Ctl->>S3: store documents (only after checks pass)
  Ctl->>Svc: submitApplication
  Svc->>DB: roleRequest.create
  DB-->>Ctl: Prisma error? → sendServerError (mapped 4xx or logged 500)
  Ctl-->>C: 201 application
```
