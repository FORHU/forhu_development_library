---
title: Comments sheet, tap or hold to record, review before sending (mobile)
status: done
updated: 2026-12-18
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Comments sheet: tap or hold to record, review before sending

## Status and resume point

- **State:** done. mobile#692 merged into `staging` (2026-12-18) together with #700; issue mobile#689 closed and moved to `Merged at staging`. TalkBack, 320 dp and drag-to-dismiss with a draft were never checked.
- **Done so far:** (Justieean, 2026-12-16)
  - `HoldToRecord` replaced by `VoiceRecorderBar` (`lib/shared/voice/widgets/voice_recorder_bar.dart`). Tap or hold to record. Release, Stop or 60 s go to review (play, Delete, Send). A failed send keeps the draft.
  - Comments sheet redesign: composer with @ inside the field, banner chip, rows on the 4 grid, empty state, voice comment menu without Copy text or Edit, and a "Discard voice comment?" dialog on close.
  - `flutter test` 2,533 passed, `flutter analyze` clean, format clean, feature isolation clean. Local review done; one double-start race fixed.
  - Live waveform fixed on the Pixel (2026-12-17): it filled slowly, lagged and then stuttered. Now `lib/shared/voice/widgets/live_waveform.dart` scrolls bars at a constant rate on a 60 fps ticker, one bar per 60 ms, taking the latest level; levels map -45 to -15 dBFS with a square root, sampled every 60 ms (`voice_recorder.dart`). Paul confirmed it is smooth. No test covers the widget; `flutter analyze` clean and the voice and comments tests pass.
  - Not checked: the rest of the phone run (stop and play, send, hold, slide to cancel), TalkBack, 320 dp, and drag-to-dismiss of the sheet with a draft.
  - Preview app with this branch (waveform fix included) installed on the Pixel, running against the API preview on port 6002. Paul checked the waveform only; the rest of the flow is not tapped through yet.
- **Next steps:** (Paul continues 2026-12-17) try the flow on the Pixel: tap, Stop, play, Send; hold and release; slide to cancel; close with a draft; drag the sheet down with a draft. Fix what shows. Push and open the PR only on Paul's request (base `feat/voice-requests` until #686 merges).
- **Working branches:** mobile `feat/voice-comment-review` (from `feat/voice-requests`) in `fox-passport-republic-mobile.worktrees/voice-comment-review`, committed locally, 5 commits `45a4d0b`..`795643ca` (not pushed), merged into the mobile preview.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** `fox-passport-republic-mobile#689`, board 29 `In progress`.
- **Last verified:** 2026-12-18

## Objective

Let people hear a voice comment before it posts, record by tap or by hold, and redesign the comments sheet within the Night out tokens.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- Builds on [2026-12-16-voice-requests](../../deliverables/Justieean/2026-12-16-voice-requests/architecture.md).
