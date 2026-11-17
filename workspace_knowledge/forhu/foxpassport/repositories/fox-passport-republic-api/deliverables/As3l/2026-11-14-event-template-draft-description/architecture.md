---
title: Event draft without a description — architecture
status: active
updated: 2026-11-14
created_by: As3l
updated_by: []
---

# Event draft without a description — architecture

Task: [event-template-draft-description](../../../tasks/As3l/event-template-draft-description.md) · Issue: [api#353](https://github.com/FORHU/fox-passport-republic-api/issues/353)

## Cause
- App Save Draft (`useEventBuilder.ts`) sends `description: description || undefined`.
- `POST /v1/event-templates` Joi: `description` optional.
- `EventTemplate.description` is `String` (required, no default); `createTemplate` passed nothing → Prisma "Argument `description` is missing".
- The controller catch returned `error.message`, so Prisma's raw text reached the Studio toast.
- Publish isn't affected: it sends the fallback "Event created via Creator Studio.".

## Design
- `EventTemplateSvc.createTemplate`: `description?: string`, stores `data.description ?? ""`. No schema change or migration.
- Controller create/update: Prisma errors go to `sendServerError` (maps via `fromPrisma`, else a generic 500) instead of `error.message`.

## Collisions
- None. Readers still get a `string`. Update leaves a missing description untouched.
