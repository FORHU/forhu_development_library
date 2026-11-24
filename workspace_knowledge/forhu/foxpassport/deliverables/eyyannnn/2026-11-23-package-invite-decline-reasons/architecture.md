---
title: Package invites — accept or decline with a reason (architecture)
status: active
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
---

# Package invites: accept or decline with a reason

Issues: [api#447](https://github.com/FORHU/fox-passport-republic-api/issues/447),
[mobile#491](https://github.com/FORHU/fox-passport-republic-mobile/issues/491); the web
change is tracked under api#447.

## What exists

An Event Foxer adds a Provider's item to a package line (`POST /event-templates/:id/match`),
which sets `matched` and leaves `matchRequestStatus = pending` on
`EventTemplateAsset` / `EventTemplateService` / `EventTemplateVenue`. The Provider answers with
`PATCH /event-templates/matches/:matchId/respond` (`type`, `status`). Lists:
`GET /event-templates/matches/incoming` (Provider) and `/matches/outgoing` (Event Foxer),
both cached in `eventTemplateCache`. The web Passport page uses all three; mobile has none.

Gaps: no reason, an invite can be answered again at any time, answering never clears the
cached lists, and the incoming list carries no price.

## Design

**API**
- Enum `MatchDeclineReason`: `unavailable_on_date`, `price_too_low`,
  `not_my_kind_of_event`, `too_far`, `no_capacity`, `other`.
- New nullable columns on the three line tables: `declineReason`, `declineNote`,
  `respondedAt`. One additive migration.
- `respond`: a decline needs `reason`; `other` needs `note` (1–300 chars), otherwise the note
  is optional. Accepting ignores both. Only a `pending` invite can be answered (409
  otherwise). Owner check unchanged. Answering clears the template cache so both lists show it.
- `incoming` and `outgoing` also return `agreedPrice`, `currency`, `declineReason`,
  `declineNote`, `respondedAt`.

**Mobile** (Provider space)
- A Package invites list, an invite screen (details, Decline, Join package) and a decline
  sheet (reason list, note required for Other), from the canvas Provider page.
- The Event Foxer sees a declined line's reason on their package.

**Web**
- The Passport decline button asks for the same reason before sending.

## Collisions

- Web Passport calls `respond`: updated in the same task so declining keeps working.
- Booking-line declines (`event-transaction` `reviewItem`, `cause: busy|other`) are a
  different flow and stay as they are.

## Out of scope

A 3-day answer window with expiry, "new price offered" re-invites, leaving a package, and
publishing a package only once every Provider agreed.
