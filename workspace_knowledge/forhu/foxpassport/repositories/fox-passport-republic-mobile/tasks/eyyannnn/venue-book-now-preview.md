---
title: Disable Book now on the Mayor's View public page (mobile#391)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Disable Book now on the Mayor's View public page (mobile#391)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in-progress. PR mobile#443 open against `staging`, not merged; waiting for review.
- **Done so far:** The public preview (`?preview=1`) opens `VenueDetailPage(previewOnly: true)`, whose Book now is disabled; the normal page is unchanged. Format, analyze and the related tests passed. (eyyannnn, 2026-11-17)
- **Next steps:** Wait for review of #443; QA on a phone: Mayor's View public page shows Book now greyed out.
- **Working branches:** `fox-passport-republic-mobile`: `fix/venue-book-now-preview` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#391`, board `In progress`.
- **Blockers and open questions:** review of mobile#443; not tried on a device.
- **Last verified:** 2026-11-17 (related tests and analyze; full `flutter test` not re-run).

## Objective

Disable Book now on the Mayor's View public page (mobile#391). Acceptance criteria are in mobile#391.

## Affected repositories

- `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded (small fix).
