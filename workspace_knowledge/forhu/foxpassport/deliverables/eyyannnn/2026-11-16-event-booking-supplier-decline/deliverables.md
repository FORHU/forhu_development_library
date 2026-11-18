---
title: Suppliers decline a booked event, Event Foxers edit it Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Deliverables and plan

- [x] **Read and plan** (2026-11-16): epic, sub-issues, code, ADR 0003; ADR 0010 drafted locally.
- [ ] **Decisions:** the epic's five questions answered by the epic author; the item-1 wording confirmed; the api#372 split agreed with As3l.
- [ ] **Item 1:** unmatched Suppliers start `pending_provider_confirmation` (small: `matched` already exists on all three row types).
- [ ] **Item 2:** `decline` transitions for asset, service and venue from `pending` and `approved`, with notifications to the Event Foxer and the citizen.
- [ ] **Item 3:** conflict alerts where the change is made (blocked booked day, paused or removed booked listing).
- [ ] **Item 4:** booked-event editing (proposal, availability re-check, repricing with the Host Markup, shared inbox post, agreement, charge or refund of the difference) and ADR 0010 committed.
- [ ] **Mobile (mobile#439):** Provider and Mayor decline, conflict marker, edit screens, E2E cases. After the API.

## Acceptance criteria

Per the epic's definition of done.
