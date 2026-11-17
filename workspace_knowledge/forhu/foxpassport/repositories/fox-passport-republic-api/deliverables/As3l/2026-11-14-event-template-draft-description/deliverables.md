---
title: Event draft without a description — deliverables
status: active
updated: 2026-11-14
created_by: As3l
updated_by: []
---

# Event draft without a description — deliverables

1. Default the description to `""` in `EventTemplateSvc.createTemplate`.
2. Send Prisma errors in create/update through `sendServerError`.
3. `tests/event-template.create.http.spec.ts`: create with no description → 201 + `""`; given description kept; Prisma error → 400 without Prisma text.
4. Run validate, validate:rbac, lint, test, build.
5. PR to `staging` (`Closes #353`); after deploy, e2e WEB-HOST-EVENT-STUDIO-008 passes.
