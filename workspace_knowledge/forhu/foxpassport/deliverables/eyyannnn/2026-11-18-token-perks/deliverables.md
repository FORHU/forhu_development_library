---
title: Token perks Deliverables & Execution Plan
status: active
updated: 2026-11-18
created_by: eyyannnn
updated_by: []
---

# Deliverables and plan

Design: https://claude.ai/artifact/FdQfuN4FXvinJDyxrpmwnx. Rules and open decisions: [architecture.md](architecture.md). Nothing is built. Suggested order: venue and host perks first, FoxPassport perks last.

- [x] **Read the design** (2026-11-18): 16 boards read; spec drafted.
- [ ] **Decisions** (owner, see architecture section 4): who offers perks, funding, rate, first kinds, FoxPassport perks, scanners, held Tokens.
- [ ] **API 1, data and Token spend:** `Perk` and `PerkRedemption`, redeem (stock, booking at the venue, balance, atomic spend), list and detail reads, the rate as a reward setting.
- [ ] **API 2, codes and venue check:** rotating code, check (valid or already used), mark used once, who may scan.
- [ ] **API 3, returns and expiry:** expire unused after 30 days and return Tokens; return on booking or event cancel or refund; take-down by the host returns Tokens.
- [ ] **API 4, host and venue offers:** create, edit and take down a perk on an event or venue; quantity; "N left".
- [ ] **API 5, FoxPassport perks** (later): admin creates platform perks with a monthly limit; each kind needs its own feature (early booking, waitlist, passport frame).
- [ ] **Mobile 1, citizen:** Rewards Perks tab, perk detail, booking picker, confirm, live code, My perks, loading, error and empty states; "Perks for this event" on the booked event.
- [ ] **Mobile 2, host:** add a perk on an event; price shown from the peso value.
- [ ] **Mobile 3, venue staff:** scan or type a code, valid and already-used results, mark as used.
- [ ] **Verification:** unit and real-database tests for spend, double use, expiry and returns; phone check of scanning at a venue.

## Acceptance criteria

- A citizen with enough spendable Tokens and a booking at the venue can redeem a perk, sees a code that changes every 30 seconds, and venue staff can validate and mark it used exactly once.
- A used, expired or returned perk never validates.
- An unused perk expires after 30 days and the Tokens come back; a cancelled or refunded booking, a cancelled event, or a taken-down perk also returns them. No Token is lost or created twice.
- Held Tokens cannot be spent on a perk (pending decision 8).
- Perks do not change discounts or the price engine.
