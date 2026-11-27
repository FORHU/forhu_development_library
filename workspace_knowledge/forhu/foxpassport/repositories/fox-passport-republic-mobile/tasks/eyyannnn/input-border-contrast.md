---
title: Input border contrast (mobile#388)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Input border contrast (mobile#388)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. PR mobile#450 open against `staging`, not merged; waiting for review.
- **Done so far:** measured the old field border at about 1.2:1 (field) and 1.3:1 (page). Added `AppColors.inputBorder` (3.8:1 and 4.2:1) and used it in the input theme (default and enabled), with a 2px focused border; error stays red; disabled keeps the quiet hairline. The four screens with their own field styling (booking flow, item booking, match request, chat composer) use the same token. New `input_border_contrast_test.dart`; full suite 1675 pass; analyze and the feature-isolation script clean. (eyyannnn, 2026-11-17)
- **Next steps:** wait for review of mobile#450; look at a few screens on a phone (sign-in, search, booking form, chat) to check the lighter border still suits the design. Dark only; the app has no light mode.
- **Working branches:** `fox-passport-republic-mobile`: `fix/input-border-contrast` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#388`, board `In progress`.
- **Blockers and open questions:** review; not tried on a device.
- **Last verified:** 2026-11-17.

## Objective

Make input field borders clearly visible against their background, consistently, in every state. Acceptance criteria are in mobile#388.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded.
