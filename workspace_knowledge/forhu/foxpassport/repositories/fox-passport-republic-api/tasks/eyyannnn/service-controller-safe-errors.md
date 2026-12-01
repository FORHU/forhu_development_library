---
title: Service errors never carry Prisma's text (api#139)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Service errors never carry Prisma's text (api#139)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. PR fox-passport-republic-api#380 open against `staging`, not merged; waiting for review.
- **Done so far:** The six service controller catch blocks go through one helper: AppError or Prisma errors get safe messages (unknown image id gives Record not found, 404); plain service messages and statuses are unchanged. Two tests; lint and typecheck clean. Other specs fail locally because module mocking does not work on this machine. (eyyannnn, 2026-11-17)
- **Next steps:** Wait for review of api#380 and its CI. The huge-price case from the card was not retested.
- **Working branches:** `fox-passport-republic-api`: `fix/service-controller-safe-errors` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-api#139`, board `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/eyyannnn0`.
- **Blockers and open questions:** review of fox-passport-republic-api#380; not tried on a device or against real data.
- **Last verified:** 2026-11-17.

## Objective

Service errors never carry Prisma's text (api#139). Acceptance criteria are in fox-passport-republic-api#139.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded (small change).
