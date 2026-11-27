---
title: Organizer search also matches specialties (api#156)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Organizer search also matches specialties (api#156)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. PR fox-passport-republic-api#379 open against `staging`, not merged; waiting for review.
- **Done so far:** The Organizer picker search now matches specialty names as well as name and city. Added a test, not run locally (module mocking fails on this machine). Then found the main Foxer search already matches name, username, city and event-category specialties, so the card was mostly covered; moved to To QA. (eyyannnn, 2026-11-17)
- **Next steps:** Decide with the user whether to close api#379 (it changes a different search than the card describes). Do not delete the branch.
- **Working branches:** `fox-passport-republic-api`: `feat/organizer-search-specialty` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-api#156`, board `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/eyyannnn0`.
- **Blockers and open questions:** review of fox-passport-republic-api#379; not tried on a device or against real data.
- **Last verified:** 2026-11-17.

## Objective

Organizer search also matches specialties (api#156). Acceptance criteria are in fox-passport-republic-api#156.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded (small change).
