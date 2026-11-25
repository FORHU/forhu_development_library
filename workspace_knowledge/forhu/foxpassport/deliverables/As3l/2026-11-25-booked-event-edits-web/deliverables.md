---
title: Booked-event decline, conflicts and edits on web (app#318) Deliverables & Execution Plan
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Deliverables and plan

Branch `feat/318-booked-event-edits` in `fox-passport-republic-api` and `fox-passport-republic-app`. PR mode is **manual**: nothing is committed, pushed or opened as a PR until the developer asks.

## 1. Deliverables

1. API date change (migration, `EventRescheduleSvc`, routes, specs, ADR 0010 amendment).
2. Web decline for Providers and Mayors (Marketplace Requests).
3. Web conflict alerts (Needs your attention, notification icons, `?eventId=` redirect, row markers).
4. Web booked-event editing (swap, change date, open the event chat, host decline).
5. Web citizen proposal card (accept or decline, pay the difference, deadline and full-refund notice).
6. Markdown E2E catalogue: `repositories/fox-passport-republic-app/testing/event-booking-edits-e2e.md`.

## 2. Steps

- [ ] **Phase 1, contracts:**
  - API migration and Prisma schema;
  - web `src/shared/types/eventEdit.ts`.
- [ ] **Phase 2, API:**
  - `event-reschedule.service.ts`;
  - edits to `event-edit.service.ts` and `event-conflict.service.ts`;
  - routes, controller and Joi;
  - notification links;
  - specs;
  - ADR 0010.
- [ ] **Phase 3, web:**
  - slice A, decline;
  - slice B, alerts;
  - slice C, editing;
  - slice D, citizen card;
  - date-change UI.
- [ ] **Phase 4, checks:**
  - API related specs, then the full vitest suite;
  - web `pnpm validate`, `lint`, `type-check`, `test`, `build`;
  - the E2E catalogue walked against the local stack;
  - `/code-reviewer` on both repositories.
- [ ] **Phase 5, delivery:** report to the developer and wait for `/commit-pr-workspace` (manual PR mode).

## 3. Acceptance criteria (from app#318)

- [ ] Provider decline on booked-event items in `/foxer/marketplace-requests`
- [ ] Mayor decline on booked events for their venue
- [ ] Conflict alerts: the Event Foxer sees which booked event clashes and with which Supplier (a notification and a marker)
- [ ] Booked-event editing: swap a Mayor or Provider in the same category, or change the date; the new price is shown and the proposal goes to the event's chat
- [ ] All four work against the local stack
- [ ] The E2E catalogue has cases for them
