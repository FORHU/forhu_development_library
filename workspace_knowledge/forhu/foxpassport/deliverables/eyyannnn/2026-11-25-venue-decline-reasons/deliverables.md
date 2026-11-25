---
title: Venue declines a booking with a reason and can block the day (execution plan)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Execution plan

- [ ] `BookingDeclineReason` and its cause; `VenueRequest.venueId`.
- [ ] `BookingDeclineSheet`.
- [ ] Wire it into `answerVenueRequest` (decline) and `declineBookedRequest`; block the day after.
- [ ] Copy; `flutter gen-l10n`.
- [ ] Tests: sheet (block ticked for Already booked), cause mapping, block called with the venue and day, failed block message.
- [ ] Format, analyze, isolation scan, `flutter test`; code review; PR to `staging` (`Closes #511`).
- [ ] Follow-up (API, separate issue): store the reason and note and show them to the Event Foxer.

## Acceptance criteria

- [ ] Declining asks why.
- [ ] A venue can block the day in the same step.
- [ ] Leaving a booked event sends `busy` for Already booked, `other` otherwise.
