---
title: Comments sheet, tap or hold to record, review before sending (mobile)
status: in progress
updated: 2026-12-16
created_by: Justieean
updated_by: []
owner: Justieean
---

# Comments sheet: tap or hold to record, review before sending

## Status and resume point

- **State:** in progress.
- **Done so far:** (Justieean, 2026-12-16)
  - `HoldToRecord` replaced by `VoiceRecorderBar` (`lib/shared/voice/widgets/voice_recorder_bar.dart`). Tap or hold to record. Release, Stop or 60 s go to review (play, Delete, Send). A failed send keeps the draft.
  - Comments sheet redesign: composer with @ inside the field, banner chip, rows on the 4 grid, empty state, voice comment menu without Copy text or Edit, and a "Discard voice comment?" dialog on close.
  - `flutter test` 2,533 passed, `flutter analyze` clean, format clean, feature isolation clean. Local review done; one double-start race fixed.
  - Not checked: phone run, TalkBack, 320 dp, and drag-to-dismiss of the sheet with a draft.
  - Preview app with this branch installed on the Pixel, running against the API preview on port 6002. Paul has not tapped through it yet.
- **Next steps:** (Paul continues 2026-12-17) try the flow on the Pixel: tap, Stop, play, Send; hold and release; slide to cancel; close with a draft; drag the sheet down with a draft. Fix what shows. Push and open the PR only on Paul's request (base `feat/voice-requests` until #686 merges).
- **Working branches:** mobile `feat/voice-comment-review` (from `feat/voice-requests`) in `fox-passport-republic-mobile.worktrees/voice-comment-review`, committed locally `45a4d0b` (not pushed), merged into the mobile preview.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** `fox-passport-republic-mobile#689`, board 29 `In progress`.
- **Last verified:** 2026-12-16

## Objective

Let people hear a voice comment before it posts, record by tap or by hold, and redesign the comments sheet within the Night out tokens.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- Builds on [2026-12-16-voice-requests](../../deliverables/Justieean/2026-12-16-voice-requests/architecture.md).
