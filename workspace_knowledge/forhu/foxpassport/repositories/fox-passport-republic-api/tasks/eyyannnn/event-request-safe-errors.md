---
title: Event requests: a missing template is a 404 (part of mobile#380)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Event requests: a missing template is a 404 (part of mobile#380)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. PR api#381 open against `staging`, not merged; waiting for review. It does not close mobile#380.
- **Done so far:** requesting an event from a template that no longer exists now throws the shared `notFound("Event template")` (404, "Event template not found") instead of a plain Error answered with a bare 400. The event-request controller's four catch blocks use a new `sendFailure` in `utils/errors.ts`: AppError and Prisma errors get safe messages; plain service messages keep their text and status. Four tests (fail before, pass now); lint and typecheck clean for the touched files. Other specs fail locally because module mocking does not work on this machine, so CI is the check for the rest. (eyyannnn, 2026-11-17)
- **Next steps:** wait for review and CI on api#381. For mobile#380 itself, get the event ID (or the account) from the QA screenshot to find which event or template is broken; the list code already prices each template on its own and the approved-events query does not throw per row, so the "whole Events section fails" part is not explained from the code.
- **Working branches:** `fox-passport-republic-api`: `fix/event-request-safe-errors` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#380`, board `In progress`.
- **Blockers and open questions:** the broken event or template is unknown; needs the event ID or database access.
- **Last verified:** 2026-11-17.

## Objective

Make a missing event template answer clearly and safely, as part of the "Template not found" report in mobile#380.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded.
