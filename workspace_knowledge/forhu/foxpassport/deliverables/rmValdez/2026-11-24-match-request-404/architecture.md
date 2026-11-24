# Architecture: Match Request 404 (api#465)

## Overview

QA reported that "Send Match Request" (`POST /matches`) answered **404** for a package the Foxer built in the app ("test"), and that it was fine for seeded packages. The screenshot shows `POST https://dev.foxpassport.com/api/proxy/matches`, which returned 404.

## Root cause (API `staging` `194a73a`)

`MatchSvc.createMatchRequest` runs one Prisma transaction. Since the 2026-09-17 refactor that made it atomic, it creates the template (when needed), the Event, the Booking and the supplier lines in that transaction. Two reads inside it still used the bare `prisma` client, which can't see rows the transaction hasn't committed:

1. `EventRequestSvc.spawnRequestFromTemplate` calls `EventTemplateRepo.findTemplateById(templateId)`. When the Foxer has no package (or for a venue match), the template is created in the transaction, so this read finds nothing and throws `notFound("Event template")`, giving **404**. This is what the screenshot shows.
2. `EventTransactionSvc.createTransactionsFromTemplate(eventId, bookingId, tx)` calls `EventRequestRepo.findById(eventId)`. The Event was just created in the transaction, so this read throws `Error("Event not found")`, giving **500**. This hits **every** match request that gets as far as reusing an existing package.

Reproduced both against the local test database before the fix.

It also always used the Foxer's **first** package (`foxerTemplates[0]`), whatever the client picked. The match page sends the picked package's name as `style`.

## Fix

- `EventRequestRepo.findById(id, tx = prisma)` and `EventTemplateRepo.findTemplateById(id, tx = prisma)` take an optional client. Other callers are unchanged.
- `spawnRequestFromTemplate` reads the template through its `tx`. `createTransactionsFromTemplate` reads through `externalTx ?? prisma`.
- `createMatchRequest`:
  - uses the Foxer's package whose name equals `style`, falling back to the first;
  - an unknown `foxerId` answers `404 Foxer not found`, instead of failing on a foreign key mid-transaction.

## Collision analysis

- These are read-only signature extensions with defaults, so existing callers behave the same.
- No schema change.
- Web and mobile send the same request, so no client change is needed.

## Out of scope

- Matching by package id instead of name. The web app sends only the name. It would be a small API and client change if two packages ever share a name.
