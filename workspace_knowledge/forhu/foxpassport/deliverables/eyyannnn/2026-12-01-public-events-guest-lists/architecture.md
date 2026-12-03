---
title: Public events and guest lists, design decisions (proposal)
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Public events and guest lists: design decisions

Proposal. **Needs the team's agreement** before any issue is created: it makes booked events public, which api#478 deliberately prevents.

Design (private canvas, 28 mobile screens, not checked as rendered): https://claude.ai/artifact/RdAXGcYUFsof2yNodsQXpr

## Decided by eyyannnn (2026-12-01)

- The booking citizen picks private (default) or public, and may add a guest list. A screen lists the free public events citizens can join. Email invitations come after.
- Turning a public event private: everyone who joined is notified and asked to stay or leave; no answer keeps the spot.
- A public event needs an agreement before it is published: the venue owner, and for a package the Event Foxer too. The owner gets a reminder and a deadline. Changing agreed terms needs everyone again.
- No agreement when nobody else owns the location. Private events follow the current flow; no new owner step.
- Agreement comes before payment; normal cancellation rules apply after payment (read from "yes" to both; not corrected by the developer).

## Assumed, not confirmed

Joining is free and instant; the host sets the open spots within the booked guests; the full address shows after joining; reminder at 12 hours, owner, host and payment deadlines of 24 hours each.

## Issue drafts on hold

Created 2026-12-02 (list and join, behind a `PUBLIC_EVENTS` setting, off until the owner agreement exists): api#566 (list and join), mobile#568 (find and join). The web issue waits, to go with the mobile-to-web handoff.

API: public or private events; agreement before payment; list and join; ask people who joined when an event turns private. Mobile: who can come and guest list; agreement; find and join; manage guests. First fix api#539 and api#540.

## Found on the way

- api#539: a booking waiting for an answer is cancelled after 30 minutes and its date stays blocked (reproduced for over-capacity venue bookings; not for package Suppliers).
