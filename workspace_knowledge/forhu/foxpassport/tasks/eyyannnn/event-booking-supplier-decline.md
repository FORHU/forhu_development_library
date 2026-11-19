---
title: Suppliers decline a booked event, Event Foxers edit it (epic api#371)
status: active
updated: 2026-11-19
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Suppliers decline a booked event, Event Foxers edit it

Saved at the project level: API (api#372, co-assigned with As3l), mobile (mobile#439), web (app#318, not mine). Parent epic: [api#371](https://github.com/FORHU/fox-passport-republic-api/issues/371), written by yzaBellaSP.

## Status and resume point

- **State:** in progress. The decline half is merged into `staging`. Editing a booked event is built in four stacked PR pairs, all open and unmerged. Nothing has been tried on a phone yet.
- **Decisions:**
  - ADR 0010 and ADR 0011 are accepted (2026-11-18).
  - Accepting is refused if the price moved since the proposal (code review, 2026-11-19).
  - Added 2026-11-19 (the developer chose):
    - The replacement deadline is 48 hours from when a line needs attention, but never later than 24 hours before the event.
    - After that deadline, the citizen may cancel for a 100% refund.
    - Auto-booking only matched Suppliers sits behind `AUTO_BOOK_MATCHED_ONLY`, off by default.
    - Paid bookings settle the difference: the citizen pays the extra, or the difference is refunded.
- **Design decisions (2026-11-19, canvas only, not built):**
  - Every decline needs a reason.
  - Suppliers accept or decline package invites, and a package is published only when every required Supplier has agreed. This removes the "stuck until the venue accepts" wait.
  - Providers can block days.
  - Providers become one role, with a category-specific application form and admin approval per category.
  - Designs: https://claude.ai/artifact/Kv5W9iFc9YkhS6dvHr3TGi (private). It has one page per role, web screens, the wording of every notification, and an "Overall flow" diagram.
  - Category list: see the memory `project-provider-categories`. It still needs team agreement.
- **Merged into `staging`:** api#397, #399, #401, #402, #403, #386, #400; mobile#466–#469.
- **Open PRs** (each stacked on the one above it; all MERGEABLE on 2026-11-19):
  1. Slice 1, replace a Supplier on an unpaid booking: [api#406](https://github.com/FORHU/fox-passport-republic-api/pull/406) → `staging`, CI passed. [mobile#472](https://github.com/FORHU/fox-passport-republic-mobile/pull/472) → `staging`, CI passed.
  2. Slice 2, the 48 h deadline and full-refund cancel: [api#408](https://github.com/FORHU/fox-passport-republic-api/pull/408), CI passed. [mobile#473](https://github.com/FORHU/fox-passport-republic-mobile/pull/473), no CI on a stacked base.
  3. Auto-book only matched Suppliers: [api#410](https://github.com/FORHU/fox-passport-republic-api/pull/410), CI passed. [mobile#474](https://github.com/FORHU/fox-passport-republic-mobile/pull/474), no CI on a stacked base.
  4. Slice 3, paid bookings settle the difference: [api#411](https://github.com/FORHU/fox-passport-republic-api/pull/411), CI passed. [mobile#475](https://github.com/FORHU/fox-passport-republic-mobile/pull/475), no CI on a stacked base.
  - Each was verified locally with the full suites and `flutter test`. Slice 3 was checked end to end in Stripe test mode against the dev DB.
- **Next steps:**
  1. Get api#406 and mobile#472 reviewed and merged, then retarget each next PR to `staging`. Mobile CI runs on them once they target `staging`.
  2. Try the whole flow on a phone against a local API.
  3. Share the designs with As3l and yzaBellaSP, and agree on the category list and the package-invite flow before building them.
  4. Later: date changes, and checking the host's own calendar at booking time.
  5. Review follow-ups (not blocking):
     - The candidate list runs up to 20 locked availability checks.
     - Tickets makes one proposals request per unpaid package ticket.
     - The new Supplier's notification has no link.
     - The citizen isn't told when a proposal is withdrawn.
- **Working branches:**
  - Library: `docs/eyyannnn-foxpassport-workspace`; checkpoint PR [library#166](https://github.com/FORHU/forhu_development_library/pull/166) merged into `staging` 2026-11-19.
  - API: `feat/event-edit-swap` → `feat/event-replacement-deadline` → `feat/auto-book-matched-only` → `feat/event-edit-paid`, all pushed and clean. The clone is currently on `fix/profile-sync-fields`.
  - Mobile: the same four branch names, pushed. The clone is on `feat/event-edit-paid`, clean.
  - Scratch worktrees, never to be committed: `active_workspace/adr0010-wt`, `adr0011-wt`, `fix-venue-wt`, `qa-build-mobile`.
- **Gotcha:** run the API's vitest from PowerShell with the `C:\` path. The full suite takes about 25 minutes, and some auth specs time out under load.
- **PR mode:** `auto`. The PRs say "part of #372" / "part of #439" and are linked to those issue cards on the board, so merging them won't close the issues.
- **Issues:** `fox-passport-republic-api#372` (shared with As3l): board `Dev - Done`, with api#406, #408, #410 and #411 linked. `fox-passport-republic-mobile#439`: board `Dev - Done`, with mobile#472–#475 linked. Both were moved 2026-11-19 under the rule "open PR = Dev - Done". The epic api#371 belongs to As3l and was not touched.
- **Blockers and open questions:** none blocking. Not tested on a phone.
- **Last verified:** 2026-11-19

## Objective

Let a matched or unmatched Supplier decline a booked event, tell the Event Foxer about conflicts, and let the Event Foxer swap a Supplier or change the date, agreed in the event's chat.

## Affected repositories

- `fox-passport-republic-api`: decline transitions, conflict alerts, editing endpoint, ADR.
- `fox-passport-republic-mobile`: decline and edit screens (after the API).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-event-booking-supplier-decline/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-event-booking-supplier-decline/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-event-booking-supplier-decline/diagrams.md)

## Requirements

- **In scope:** the four items in the epic.
- **Out of scope:** the web screens (app#318).

## Acceptance criteria

See the epic: its open decisions are answered, and the API, web and mobile sub-issues are done with E2E cases.

## Testing requirements

Unit tests for the new transitions, conflict detection and repricing; the API checks; the mobile checks.

## QA outcomes

Automated only (see the PRs). Not tested on a phone.
