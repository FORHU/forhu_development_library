---
title: Package goes live, expiry, swap and the builder (execution plan)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Execution plan

## Steps

- [ ] API: migration (`expired`, `requestedAt`, `remindedAt`); requests stamp `requestedAt` and tell the Supplier.
- [ ] API: answers tell the Event Foxer; expired can't be answered; expired frees a spot.
- [ ] API: hourly sweep (expire after 3 days, remind after 2).
- [ ] API: submit refused until required lines are accepted.
- [ ] API: Supplier leaves a package; live package back to open if the line was required.
- [ ] API tests and checks.
- [ ] Mobile: builder counts, Required/Optional, days left, Swap and Remove, submit blocked with the reason.
- [ ] Mobile: Leave package; Open packages in the Event Foxer's space; `expired` status.
- [ ] Mobile tests and checks.
- [ ] Code review, PRs stacked on api#467 and mobile#505.

## Acceptance criteria

- [ ] A request not answered in 3 days expires; a reminder goes a day before.
- [ ] The Event Foxer is told of every answer and every expiry.
- [ ] A package can't be sent for review until its required Suppliers accepted.
- [ ] A declined or expired line can be swapped or removed.
- [ ] A Supplier can leave a package; a live package missing a required Supplier is open again.
