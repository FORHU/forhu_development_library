---
title: A cancelled paid booking frees its dates, deliverables
status: active
updated: 2026-12-03
created_by: eyyannnn
updated_by: []
---

# A cancelled paid booking frees its dates: deliverables

1. [x] Answer the issue's two questions from the code (payouts only on completion; the other endings).
2. [x] `BookingRepo.cancelAndFreeDates`; used by the paid cancellation and the match decline.
3. [x] Database spec: full, half and no refund each free venue, gear and service dates and refund the policy's amount, no payout; an active booking keeps its lines; a completed one is left; a declined paid match frees its dates.
4. [x] One-off tool to count and free dates already stuck; dry run on the local dev database.
5. [x] validate, validate:rbac, lint, build, full suite (see the task record); PR api#598 (`Closes #545`).
6. [ ] Run the tool's dry run on staging and production, and agree with the team before `--apply`.
