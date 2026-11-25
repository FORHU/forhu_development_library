---
title: Store a Supplier's decline reason and note (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Store a Supplier's decline reason and note

Issue: api#476. Follows mobile#511 (the decline sheet). Mobile sends and shows them in a follow-up.

## Today

- `PATCH /event-transactions/:id/review` `{ type, action, cause?: busy | other }`; Joi rejects other keys.
- `TransactionStatusSvc.transition` writes a fixed `rejectionReason` (`provider_declined` for reject, `supplier_declined` / `supplier_declined_busy` for decline) and `attentionSince`.
- `EventConflictSvc` builds the booked-event detail and needs-attention rows from `rejectionReason` (`reason: declined`, `cause: busy | null`).
- `EventTransactionSvc.notifyDeclined` tells the Event Foxer and the citizen on decline.

## Change

- **Schema:** enum `SupplierDeclineReason { already_booked, closed, not_suitable, other }`; `declineReason SupplierDeclineReason?` and `declineNote String? @db.VarChar(300)` on `EventVenueTransaction`, `EventAssetTransaction`, `EventServiceTransaction`. Hand-checked additive migration (new type, nullable columns).
- **Controller:** `reason` (enum) and `note` (trimmed, max 300) allowed only for `reject` / `decline`; `note` required when `reason` is `other`. `cause` defaults from `reason` (`already_booked` → `busy`).
- **Transition:** on `reject` / `decline` writes `declineReason` and `declineNote` (null when not given); other actions leave them.
- **Read side:** `BookedSupplierRow` and `ConflictIssue` gain `declineReason` and `declineNote`, set when the line needs replacing because its Supplier said no (declined, or a replacement turned down).
- **Notification:** the decline message names the reason.

## Collisions

- `rejectionReason` keeps its machine meaning; the new columns sit beside it.
- Old clients (no `reason`) are unchanged.
- The note is free text from the Supplier, shown to the Event Foxer only (not the citizen).
