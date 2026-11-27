---
title: Hold Next on a venue step with required fields missing (mobile#392)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Hold Next on a venue step with required fields missing (mobile#392)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in-progress. PR mobile#445 open against `staging`, not merged; waiting for review.
- **Done so far:** Next and the step header are held while a step's required fields are empty; the fields get a red border, a Required line and an asterisk, and a banner names what is missing. Venue studio and navigation tests updated and extended (55 pass). Format, analyze and the related tests passed. (eyyannnn, 2026-11-17)
- **Next steps:** Wait for review of #445; QA on a phone; Barangay, city, country and pin are only named in the banner, not flagged on the field.
- **Working branches:** `fox-passport-republic-mobile`: `fix/venue-edit-required-steps` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#392`, board `In progress`.
- **Blockers and open questions:** review of mobile#445; not tried on a device.
- **Last verified:** 2026-11-17 (related tests and analyze; full `flutter test` not re-run).

## Objective

Hold Next on a venue step with required fields missing (mobile#392). Acceptance criteria are in mobile#392.

## Affected repositories

- `fox-passport-republic-mobile`.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded (small fix).
