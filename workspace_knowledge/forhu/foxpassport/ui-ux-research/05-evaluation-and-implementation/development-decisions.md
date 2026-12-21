---
title: UI/UX Development Decisions
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: [rmValdez]
---

# Development Decisions

Canonical log of UI/UX design and architecture decisions agreed upon by the team during and after this initiative.

| Date | Decision | Rationale | Decided By | Affected Repos |
|---|---|---|---|---|
| 2026-12-07 | Dedicated UI/UX Research workspace created at `workspace_knowledge/forhu/foxpassport/ui-ux-research/` with 5 numbered kebab-case phase folders | Preserves design research, audits, principles, prototypes, and roadmap inside the Development Library so it syncs with the team and compounds across features | rmValdez | library, api, app, mobile |
| 2026-12-19 | WUIX-06 comprehension check approved, run with five **synthetic** participants; results recorded as simulated, separate from real-user research | Roadmap requires a check before any terminology change; synthetic only, no real addresses | rmValdez | app |
| 2026-12-19 | Venue heart wording standardised from "favorites" to "wishlist" (app#601, PR app#602); copy only, no merge without owner approval | Saved venues live in Wishlists; the venue heart was the only venue surface saying "favorites" | rmValdez | app |
| 2026-12-19 | "My places" label kept for now; simulated proposals (heart feedback text, pointer to Wishlists on My places, who sees a private place's address) need separate owner approval | Simulated evidence is not enough to rename a navigation item | rmValdez | app |
| 2026-12-19 | app#602 (venue heart says wishlist) approved and merged to `staging`; no deployment to `main` | Owner approval after CI pass | rmValdez | app |
| 2026-12-19 | WUIX-06 follow-ups: non-intrusive "Saved to wishlist" / "Removed from wishlist" feedback approved; no prominent Wishlists link inside My places yet, instead clearer descriptions of both pages with independent navigation (app#603) | Say where a save went without merging the two destinations | rmValdez | app |
| 2026-12-19 | Private place address visibility: owner's proposed policy (creator and authorized organizers; confirmed and paid attendees when needed; no unbooked or public access; approximate public location; entitlement respected) recorded as a proposal, reviewed against current code; implementation needs owner approval | Current behaviour differs in places (suppliers, admins, no time window, invitation links, public joins, tickets omit Places); see `wuix-06-address-visibility-policy.md` | rmValdez | api, app, mobile |
| 2026-12-19 | Private place address policy decided: suppliers only when assigned and operationally required; admins temporary, purpose-bound, audited; paid, free and ₱0 bookings qualify; accepted invitations bound to authenticated accounts; attendee access ends 24 h after the scheduled end; cancellation or revocation removes access at once; public listings never show exact address or coordinates | Owner decision on the WUIX-06 policy proposal | rmValdez | api, app, mobile |
| 2026-12-19 | Implementation (api#840 Codex, app#605 Claude, mobile#733 Codex) blocked until the owner approves the API authorization contract; security review covers invitation links, email payloads, caching, signed links and public Place names | Privacy-sensitive change needs an agreed contract first | rmValdez | api, app, mobile |
| 2026-12-19 | My places privacy line corrected to describe authorized sharing; app#604 merged to `staging` (`d91a7600`), no deployment | "Only you see their addresses" was inaccurate | rmValdez | app |
| 2026-12-19 | api#840 authorization contract approved as proposed, with admin grants limited to 60 minutes; implementation unblocked (API first, then Web app#605 and Mobile mobile#733) | Owner approval | rmValdez | api, app, mobile |
| 2026-12-19 | Organizer address access corrected: event owners and coordinators keep access only while actively responsible for the event and its operational follow-up, never from role membership alone. Attendee 24-hour post-event grace unchanged. 60-minute admin grant confirmed, with automatic expiry and audit logging. API-first sequence approved; app#605 and mobile#733 wait for api#840's contract fields | Owner correction to the approved api#840 contract | rmValdez | api, app, mobile |
| 2026-12-19 | Contract terms aligned: Event Foxer keeps address access while responsible for the event and its operational follow-up; Event Coordinator while assigned; assigned suppliers only when operationally necessary; admins audited 60-minute grants; confirmed attendees until 24 h after the event; cancelled or revoked attendees lose it at once; invitation acceptance requires authentication. No separate Event Owner role. api#840 handed to Codex | Owner instruction | rmValdez | api, app, mobile |
| 2026-12-19 | Attendee address access ends 24 hours after the event's scheduled end time, not actual completion; access starts with a valid confirmed booking or accepted invitation; a reschedule updates the scheduled end time; cancellation or revocation removes access at once; Event Foxer and Event Coordinator access stays responsibility-bound. Contract confirmed; api#840 handoff to Codex accepted. Order: api#840, then app#605 and mobile#733 once the API response contract is implemented and approved; mobile#732 separate | Access must not depend on an organizer updating the event's status | rmValdez | api, app, mobile |
