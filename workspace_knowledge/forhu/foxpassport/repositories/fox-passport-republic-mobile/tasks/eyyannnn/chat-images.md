---
title: Chat: several photos per message, and open a sent photo (mobile#286, #287)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Chat: several photos per message, and open a sent photo (mobile#286, #287)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in progress. PR mobile#449 open against `staging`, CI passed, not merged; waiting for review.
- **Done so far:** the attach button picks several photos (up to 10, the API's limit) through a new `MultiPhotoPicker`; chosen photos show as thumbnails with a close button each; send uploads them in order and sends one message with all attachment URLs. Sent photos show larger (one) or as a grid (several) and open in the existing full-screen viewer on tap. Two new tests; full suite 1674 pass; analyze clean. (eyyannnn, 2026-11-17)
- **Next steps:** wait for review of mobile#449; check on a phone (gallery multi-select, the grid with many photos on a small screen). The "cannot be viewed" report in #287 was not reproduced; if the cause is images failing to load (URL or network), this does not fix it.
- **Working branches:** `fox-passport-republic-mobile`: `feat/chat-images` (pushed). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#286`, `#287`, board `In progress`.
- **Blockers and open questions:** review; not tried on a device.
- **Last verified:** 2026-11-17 (full `flutter test`, analyze, CI).

## Objective

Let a person send several photos in one chat message, and open the photos they sent. Acceptance criteria are in mobile#286 and #287.

## Deliverables & Architecture Reference

Pending: no deliverables package scaffolded.
