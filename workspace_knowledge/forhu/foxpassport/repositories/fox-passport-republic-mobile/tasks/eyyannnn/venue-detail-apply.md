---
title: Apply to host events from a venue's page (mobile#390)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Apply to host events from a venue's page (mobile#390)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. PR fox-passport-republic-mobile#448 open against `staging`, not merged; waiting for review.
- **Done so far:** New VenueApplyStrip on the venue page for Event Foxers: Apply to host events here (same confirm and API call as Partners), or the application status; none for others. Five new tests; full suite 1677 pass; analyze clean. (eyyannnn, 2026-11-17)
- **CI note:** the first run failed the feature-isolation rule (the venue feature imported spaces); fixed by moving the strip into spaces and passing it in from the route; CI now passes. Run `bash tools/check_feature_isolation.sh` before opening mobile PRs.
- **Next steps:** Wait for review of mobile#448; check on a phone. Overlaps mobile#443 in venue_detail_page.dart and its test, so the second to merge may need a small conflict fix.
- **Working branches:** `fox-passport-republic-mobile`: `feat/venue-detail-apply` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#390`, board `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/eyyannnn0`.
- **Blockers and open questions:** review of fox-passport-republic-mobile#448; not tried on a device or against real data.
- **Last verified:** 2026-11-17.

## Objective

Apply to host events from a venue's page (mobile#390). Acceptance criteria are in fox-passport-republic-mobile#390.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded (small change).
