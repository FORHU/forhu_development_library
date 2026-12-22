---
created_by: eyyannnn
updated_by: []
updated: 2026-12-22
---

# Book a Provider's gear or service step by step: deliverables

1. [x] Issue mobile#764. It is not on the board yet: `gh` lacks the `project` scope.
2. [x] Steps When, Details, Review, then Pay and You're booked, in `ItemBookingPage`, plus new widgets in `item_booking_steps.dart`.
3. [x] 9 new strings in `app_en.arb`.
4. [x] Tests:
   - 6 new in `item_booking_steps_test.dart`;
   - 6 updated in `item_booking_test.dart`;
   - full suite: 2781 passed;
   - format, analyze and isolation are clean (Flutter 3.47.7).
5. [x] PR mobile#765 to `staging`.
6. [ ] CI on #765.
7. [ ] Owner checks it on the iPhone (the change is cherry-picked onto `local/preview-auth`).
8. [ ] Review and merge (team lead), after #742 if that lands first.
