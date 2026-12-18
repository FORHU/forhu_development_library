---
title: D5 supplier leaving a package — obligations, notices, audit, no new commitments
status: in progress
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex (active execution; Claude Code historical contributor)
issues: [fox-passport-republic-api#725]
prs: [fox-passport-republic-api#796, fox-passport-republic-api#798]
---

# D5: a Supplier leaving a package

The owner approved the four-gap scope on 2026-12-15. The business rules and the check against the code are in the [D5 design record](../../deliverables/rmValdez/2026-12-15-decision-brief/d5-supplier-withdrawal-design.md). Issue: [api#725](https://github.com/FORHU/fox-passport-republic-api/issues/725). This builds on ADR 0010 and DEC-006 and rebuilds none of them.

## Status and resume point

- **Execution handoff and acceptance refresh (2026-12-18):** Codex is the active agent, as authorized by the owner; `rmValdez` remains the human owner. Historical Claude Code authorship, findings, and branches are preserved below. Current source review against the approved W1/W2 direction finds two acceptance gaps:
  - **W1 FAIL:** `WITHDRAWN_MATCH` still classifies every `declined` or `expired` request as a Supplier withdrawal. The booking path consequently blocks a required line after an ordinary declined/expired invitation, contrary to the current direction that those invitations remain retryable or replaceable. A distinct withdrawal signal/state is needed; no code change was made because the linked api#725 is already closed and the GitHub issue/claim workflow is unavailable through the current network proxy.
  - **W2 PARTIAL:** booking-time price calculation excludes withdrawn optional asset/service lines, but the prior review found the pre-booking displayed price still includes an optional withdrawn line. Cross-client presentation and the price flow for existing unpaid bookings are not yet verified. Paid/confirmed commitments must remain unchanged.
  - **Other W1/W2 criteria:** source contains required-line blocking, optional-line exclusion at booking, and locking to serialize booking against supplier withdrawal. Existing paid commitments and API/Web/Mobile behavior still need isolated synthetic acceptance tests.
- **Verified this session:** current staging refs in the local API worktree include the seed follow-up release head; the D5 task worktree is clean but 15 commits behind local `origin/staging`. GitHub and Docker access are currently unavailable, so exact live PR/deployment state and database-backed/API-Web-Mobile acceptance could not be refreshed. No code, database, deployment, or issue state was changed.
- **Next action:** restore GitHub access and establish a claimed active D5 issue/branch from current staging; implement/test a distinct withdrawal marker for W1 and coordinated price-preview handling for W2; then run synthetic cross-client acceptance. Keep issue closure gated on acceptance.

- **Latest (checkpoint 2026-12-15, evening):** issue api#725 closed (merged to staging), Dev - Done.
  - **Merged into `staging`:** api#796 at `713ca5aa` (08:32 UTC, owner's account), before the formal review finished. Not on `main` or dev.
  - **Independent review:** WARN, no blockers. 12 of 14 checks passed. Two points:
    - **W1 (owner decision):** the check treats *any* declined or expired line as gone, not only a Supplier who left. A Supplier who declined the first invite, or an invite that expired, on a published package now blocks booking (409) instead of being asked again (the old api#459 behaviour). The changed api#459 test is justified by this wider rule, not masking another regression, but the rule is wider than the D5 wording. Narrowing it to real withdrawals needs a marker column (a migration).
    - **W2:** the price shown before booking still includes a withdrawn optional line; the booking itself charges correctly. A server-only fix would make the web subtract the line twice, so it needs a coordinated web/mobile change.
  - **Fixed after review:** a departed venue always blocks a booking, even on an old row marked optional, and the 409 message no longer says a Supplier "left". Commit `77633d62`, follow-up PR [api#798](https://github.com/FORHU/fox-passport-republic-api/pull/798) (open, not merged). D5 tests 19/19, type-check and lint clean.
  - **Next action:** owner decision on W1 and W2; owner review of api#798.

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
