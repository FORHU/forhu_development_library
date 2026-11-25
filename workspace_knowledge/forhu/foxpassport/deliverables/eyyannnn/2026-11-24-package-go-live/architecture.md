---
title: Package goes live, expiry, swap and the builder (architecture)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Package goes live, expiry, swap and the builder

Issues: api#461, api#462, mobile#495 (parent api#458), plus the Open packages entry in the Event Foxer's space. Stacked on `feat/open-packages` (api#467, mobile#505).

## Decisions (developer, 2026-11-24)

- Order: open → submit once every **required** Supplier accepted → admin approves → live.
- "Offer a new price" is dropped: the price stays the listing's own (#264 C6). A declined or expired line offers **Swap** (another Provider in that category, partners first) and **Remove**.

## API

- **Schema** (migration `20261124130000_package_request_expiry`): `MatchRequestStatus` gains `expired`; each line table gains `requestedAt` (default now) and `remindedAt?`.
- **Requests:** a line that starts `pending` (attach, re-invite in `matchItem`) sets `requestedAt = now`, `remindedAt = null`, and tells the Supplier ("X wants your Y in Z").
- **Answers:** `respondToMatch` tells the Event Foxer (accepted, or declined with the reason). An `expired` request can't be answered.
- **Sweep** (`jobs/package-request-sweep.job.ts`, hourly): pending lines older than 3 days become `expired` (Supplier and Event Foxer told); pending lines older than 2 days with no `remindedAt` get a reminder.
- **Spots:** `expired`, like `declined`, frees a spot (`takenSpots`).
- **Submit:** `submitTemplate` refuses while any required (not optional) listing line isn't accepted or secured, naming them.
- **Leaving:** `POST /event-templates/matches/:matchId/leave` `{ reason, note? }` by the line's Supplier: an accepted line becomes declined with the reason; if the package is live and the line required, the package goes back to `draft` (open, not public) for future bookings. Bookings already made are untouched (ADR 0010's replacement rules). The Event Foxer is told.

## Mobile

- **Builder (studio Package step):** counts (Accepted, Waiting, Declined); each item shows Required or Optional and, while waiting, how many days are left; a declined or expired item gets Swap (remove, then open the picker on its list) and Remove. Submit for review is blocked, with the reason, while a required item isn't accepted.
- `LineInvite` reads `requestedAt`; `InviteStatus` gains `expired`.
- **Leave package:** in Package invites → "Packages you're in", with the decline reasons.
- **Event Foxer space:** an Open packages entry in More.
