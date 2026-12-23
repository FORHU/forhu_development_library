---
title: Citizen polish architecture
created_by: eyyannnn
updated_by: []
---

# Architecture

Small UI fixes only; no data or API changes.

- `chat_hold.dart`: the hold overlay is wrapped in a transparent `Material`, so its text uses the app text style.
- `booking_calendar.dart`: strike-through is only for booked days that are not in the past.

**Collisions:** `item_booking_detail_page.dart` is left alone while rmValdez's PR #749 is open. No overlap with Justieean's Messages voice PR #743 (different files).
