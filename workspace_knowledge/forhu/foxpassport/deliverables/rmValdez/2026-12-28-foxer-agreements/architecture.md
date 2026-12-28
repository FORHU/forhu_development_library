---
title: Foxer agreements, architecture
status: active
updated: 2026-12-28
created_by: rmValdez
updated_by: []
---

# Foxer agreements: architecture (epic api#941)

Each Foxer role signs an agreement with the company operating FoxPassport. The design and its reasons are in the API's `docs/adr/0016-foxer-agreements.md` (api#951).

- **Data:** a template per role, its versions, the agreements, their signatures, and an event for every change. The database refuses changes to anything published or signed.
- **Signing:** the Foxer sends back the SHA-256 of the text and terms they were shown. An admin with `agreements:countersign` signs for the company. Nobody signs for the company on their own agreement.
- **Standard texts:** `src/modules/agreement/event-foxer.draft.ts` and `foxer-drafts.ts`. A version that still has a `[TO BE DECIDED]` can't be published.
- **Later:** each transaction keeps the id of the agreement it was made under (api#945).

## Collisions

- `public-agreement` (api#578, eyyannnn) is something else: a venue owner agreeing to one event going public. No shared tables or routes.
- api#945 will touch the payout and refund code of the open financial PRs. Start it on top of them.
