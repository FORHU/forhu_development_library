---
title: D5 supplier leaving a package — obligations, notices, audit, no new commitments
status: in progress
updated: 2026-12-15
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Claude Code     # Antigravity: not yours; skip this task on resume
issues: [fox-passport-republic-api#725]
prs: [fox-passport-republic-api#796]
---

# D5: a Supplier leaving a package

The owner approved the four-gap scope on 2026-12-15. The business rules and the check against the code are in the [D5 design record](../../deliverables/rmValdez/2026-12-15-decision-brief/d5-supplier-withdrawal-design.md). Issue: [api#725](https://github.com/FORHU/fox-passport-republic-api/issues/725). This builds on ADR 0010 and DEC-006 and rebuilds none of them.

## Status and resume point

- **Now (2026-12-15):** built on API branch `fix/supplier-withdrawal-obligations`, worktree `active_workspace/_wt-api-d5`, from `staging` `ce3cd7d1` (which includes D3 and D6). Test database `foxpassport_d5_test`.
- **Gap 1, new bookings (high):**
  - **Reproduced first:** a booking made after the Supplier left an optional line still got a row for them.
  - **Fix:**
    - In `bookFromTemplate`, a line whose Supplier left (`declined` or `expired`) gets no row and isn't in the price.
    - A required line that was left refuses the booking (409 `PACKAGE_SUPPLIER_LEFT`).
    - Inside the booking transaction, the lines it books are read again and held `FOR SHARE`, so a booking that read the package before the Supplier left is refused, never made with them.
    - A booking and a withdrawal at the same moment always agree: either the booking is among what the Supplier owes, or it doesn't include them.
- **Gap 2, the Supplier is told what they still owe (high):** a `PACKAGE_SUPPLIER_OBLIGATIONS` notice with booking dates and references only, no Citizen details. It links to their requests page.
- **Gap 3, the Event Foxer is told which bookings are affected (high):** the existing "A Supplier left" notice now names the bookings still owed, with their ids in the metadata. Nothing is cancelled, and no Citizen is notified.
- **Gap 4, audit (medium):** `package.supplier.left` on the package, with the actor, line, type, listing, reason, note, whether the package reopened, and the open bookings.
- **Unchanged:**
  - existing bookings, unpaid and paid (no decline, no repricing, no `attentionSince`);
  - pending, unanswered requests;
  - ADR 0010 replacement, repricing, approval, deadline and refunds.
- **Changed test:** an api#459 unit test expected a required line its Supplier had declined to be asked again. Under D5 that booking is refused, so the test was updated to the new rule.
- **Tests:** `tests/supplier-withdrawal.integration.test.ts` (11 tests, 3 runs in a row). Locally: validate, RBAC, lint (0 errors), build and the full suite (356 files / 4,578 tests) passed.
- **PR:** [api#796](https://github.com/FORHU/fox-passport-republic-api/pull/796), commit `713ca5aa`, targets `staging`, closes #725. **CI passed** (Lint, Build & Test; Vercel). Mergeable. Board: In progress.
- **Next action:** CI on #796, then the owner’s review and merge decision. **Do not merge without the owner.** After a release: dev check (leave an optional line on a synthetic package, book, confirm no row).
- **Clients:**
  - API changes are additive: `openBookings` is added to the leave response, plus a new notice type and a new 409 code.
  - Mobile: the leave flow can optionally show `openBookings` (Paul).
  - Web: no leave screen, so no change.
- **Last verified:** 2026-12-15.
