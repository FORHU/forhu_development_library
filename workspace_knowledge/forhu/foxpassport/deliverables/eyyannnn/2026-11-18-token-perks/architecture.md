---
title: Token perks (Event Foxer, venue and FoxPassport perks) Feature Architecture
status: active
updated: 2026-11-18
created_by: eyyannnn
updated_by: []
---

# Token perks Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/eyyannnn/2026-11-18-token-perks/architecture.md`.
Source: the Claude design "Token Perks Design" (https://claude.ai/artifact/FdQfuN4FXvinJDyxrpmwnx, 16 boards, last updated 2026-11-13). **Status: the citizen, host and venue sides are built and in review (api#391, api#394, mobile#461, mobile#464); FoxPassport's own perks are not.** Every rule marked *(design)* is read from a board; every rule marked *(proposed)* is my reading and needs the owner.

## 1. Feature overview

- **Purpose:** Tokens can be spent on more than discounts. A citizen spends Tokens on a **perk** (a free welcome drink, a starter, a +1 guest, a free reschedule), gets a short-lived code, and venue staff check it at the door. An Event Foxer (host) or a venue sets the perks; FoxPassport also offers a few of its own.
- **Scope:** `fox-passport-republic-api` (new perk and redemption models, endpoints, code check, expiry and refunds) and `fox-passport-republic-mobile` (citizen Perks tab, host add-a-perk, venue scan). Web is not in the design.
- **Not in scope:** discounts (the existing `CoinReward` catalogue and `Promotion` keep working unchanged); paying real money for perks.

## 2. How it works

### Who offers a perk *(design)*

| Issuer | Label | Funded by | Limits |
|---|---|---|---|
| Venue (Mayor) | "Offered by venue" | the venue | quantity |
| Event host (Event Foxer) | "Offered by [Event host]" | the host | quantity, tied to the host's event package (every booking of it); "3 left" |
| FoxPassport | "Offered by FoxPassport" | the platform | a monthly limit per person (e.g. early access "1 a month") |

"Perks are funded by the venue or partner, not the platform fee."

### The citizen flow *(design)*

1. **Rewards, Perks tab** (beside All and Discounts): perks from events you booked, perks from venues, "Perks from FoxPassport", and "My perks · N ready". A perk you cannot afford yet shows a progress bar and "260 Tokens to go".
2. **Perk detail:** issuer, "Use it on" a booking (Change opens the booking picker), how it works, the Token price and your balance, **Redeem**.
3. **Pick a booking:** only bookings **at that venue** qualify; others show "Different venue, not eligible". No eligible booking: "Book it first, then come back."
4. **Confirm:** "Use 500 Tokens?", shows the booking, cost and balance left, and "If the booking is cancelled or the perk goes unused, your Tokens come back."
5. **Perk ready:** a live code that **changes every 30 seconds** (so a screenshot fails) with a countdown, plus a text code (`FP-XXXX-XXXX`), valid until a date (30 days), paid amount.
6. **My perks:** Ready, Used, Expired. An expired perk shows "400 Tokens returned to your wallet".
7. List states: loading, could not load, empty.

### The host flow *(design)*

**Add a perk** (from the host's event): which event, what you give (title and description), **worth in pesos** and **how many**. The citizen price is **set from the peso value at 5 Tokens = ₱1** (₱100 gives 500 Tokens), "so the price is fair at every event". The host is told: "You provide this perk, so it costs you and not the platform. If you cancel the event or take the perk down, anyone who bought it gets their Tokens back."

### The venue-staff flow *(design)*

1. **Scan a perk code** (camera, or type the code, then Check).
2. **Valid perk:** perk, guest first name, booking and date, valid until; **Mark as used** ("Once marked, this code cannot be used again").
3. **Already used:** "Do not give the perk. This code was used before", with when and where.

### FoxPassport perks *(design)*

"Work with any event. No booking needed." Examples: **Early access** (300 Tokens: an early pass for one event that allows early booking, one a month, valid 30 days), **Priority waitlist** (200), **Passport frame** (250, yours to keep). These need other features (early booking, a waitlist, passport frames) that do not exist yet.

### Proposed data model *(proposed)*

- `Perk`: `id`, `issuerType` (`venue` | `host` | `platform`), `issuerUserId`, `venueId?`, `templateId?` (the event package; each booking of a package is its own Event row), `title`, `description`, `worthPhp`, `tokenCost` (derived: `worthPhp * 5`), `quantity`, `remaining`, `monthlyLimitPerUser?`, `kind` (`venue_item` | `guest` | `reschedule` | `early_access` | `waitlist` | `cosmetic`), `active`, `expiresAfterDays` (30).
- `PerkRedemption`: `id`, `userId`, `perkId`, `bookingId?`, `tokensSpent`, `status` (`ready` | `used` | `expired` | `returned`), `expiresAt`, `usedAt`, `usedByUserId`, `usedAtVenueId`. Own table rather than extending `CoinRedemption`/`CoinReward`, because a perk has an issuer, stock, a booking and a venue, and a one-shot code.
- **Code:** a short text code stored per redemption, plus a rotating value derived from a per-redemption secret and the 30-second window (TOTP-style); the check accepts the current and previous window. A used redemption always fails the check.
- **Tokens:** spend through the existing ledger so it stays atomic and idempotent (see `reward.service.ts` and the held-Tokens design); a return is a ledger credit.

## 3. How it integrates and where it collides

- **Tokens ledger (RR-1 to RR-8):** perks spend Tokens and refund them. Uses the same grant and return paths; no new Token source. The wallet's "held" Tokens (not yet spendable until a first paid booking) must not be spendable on perks.
- **Rewards catalogue and admin settings (RR-8):** the admin catalogue is `CoinReward`. Perks are separate; admin needs a way to create platform perks and set the 5 Tokens = ₱1 rate (a `RewardSetting`, not a constant).
- **Bookings and check-in:** a perk is bound to one booking; a cancelled or refunded booking returns the Tokens. Venue-staff scanning reuses the **appointments** model (venue team and Check-in Helpers) for who may scan; today that is the ticket QR scan (mobile#172).
- **Event Foxer events and ADR 0010 (api#386):** a cancelled event, or a supplier decline that changes the booked event, must return perks bought for it. Coordinate with api#372 so the return runs from the same event-cancel path.
- **Promotions:** unchanged. A perk is not a discount; no overlap in the price engine.
- **Mobile:** the Rewards screen gains a Perks tab (design shows All, Discounts, Perks); the Passport and Event pages gain "Perks for this event"; the venue space gains a scan screen. Feature isolation rule: perks is its own `lib/features/perks/`.
- **Risks:** screenshot reuse (the rotating code), double use (mark-as-used must be atomic), a perk bought and then the event cancelled (automatic return), Token price drift if the rate changes (price is fixed at purchase), host over-issuing (quantity cap).

## 4. Open decisions (owner)

1. **Who may offer perks:** any Event Foxer for their own events, and any venue for its venue? Needs approval or review before a perk is visible?
2. **Funding:** the host and venue "provide" the perk. Does the host get anything for each redeemed perk (a payout credit), or is it simply their cost?
3. **Rate:** is 5 Tokens = ₱1 final? The wallet note in the design says "about ₱248" for 1,240 Tokens, which matches 5 per peso.
4. **Which kinds ship first:** the design lists venue items, +1 guest and free reschedule. A +1 and a reschedule change the booking (guest count, date) and depend on ADR 0010. Suggest venue items first.
5. **FoxPassport perks:** early access, priority waitlist and passport frames each need a feature that does not exist. Defer, or build them with their own issues?
6. **Perks by level:** the open owner question in `open-items.md` (what happens to perks unlocked by level now that levels are gone) is separate; this design does not answer it.
7. **Who may scan:** the venue's Mayor and Check-in Helpers only, assumed.
8. **Held Tokens:** confirm perks cannot spend held Tokens.

## 5. Data flow

```mermaid
sequenceDiagram
  participant C as Citizen app
  participant API as API
  participant L as Tokens ledger
  participant V as Venue staff app
  C->>API: Redeem perk (perkId, bookingId)
  API->>API: check stock, booking at this venue, balance
  API->>L: spend tokens (atomic)
  API-->>C: redemption (status ready, expires in 30 days)
  C->>API: live code (rotates every 30s)
  V->>API: check code
  API-->>V: valid (guest, booking) or already used
  V->>API: mark used
  API->>API: status used (once)
  Note over API,L: expired unused, or booking or event cancelled: status returned, tokens credited back
```
