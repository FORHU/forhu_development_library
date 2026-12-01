---
title: Events list skips a package it cannot read (part of mobile#380)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Events list skips a package it cannot read (part of mobile#380)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in-progress. PR fox-passport-republic-mobile#451 is open against `staging`, not merged; CI passed; waiting for review.
- **Done so far:** The catalog list wraps the row parser so one unreadable package is left out and the rest still show. A test with an unreadable package between two good ones fails without the change. Full suite 1673 pass. Does not explain the QA report: against the local API the browse returned 200 and no package would have thrown. (eyyannnn, 2026-11-17)
- **Next steps:** workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn0
- **Working branches:** `fox-passport-republic-mobile`: `fix/events-list-skip-bad-row` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#380`, board `Dev - Done` (PR linked with addCloseIssueReferences).
- **Blockers and open questions:** review of fox-passport-republic-mobile#451; not tried on a device.
- **Last verified:** 2026-11-17.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded (small change).
