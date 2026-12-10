---
title: Remove the unscoped POST /event-transactions (api#676) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: remove the unscoped POST /event-transactions (api#676)

## Before

`POST /event-transactions` called `createTransactionsFromTemplate(eventId, bookingId)` for any signed-in caller: no owner check, no check that the booking is the event's, Suppliers' dates reserved and lines inserted.

## After

The route and controller method are removed. `createTransactionsFromTemplate` stays, called only by the server (`MatchSvc`, `MatchRequestSvc`). The module's other write routes were already scoped: Event Foxer (`organizerId`) for replacement and reschedule, provider (`row.providerId`) for line answers, booking owner for line cancel.
