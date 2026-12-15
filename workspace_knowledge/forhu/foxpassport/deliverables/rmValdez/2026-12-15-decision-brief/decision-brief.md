---
title: FoxPassport owner decision brief (D1–D9)
status: active
updated: 2026-12-15
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Claude Code
---

# Owner decision brief: D1–D9

Prepared 2026-12-15 by Claude Code from the [decision register](../../../owner-decisions-and-actions.md), the [release tracker](../../../release-tracker.md), the audit [findings](../../../audits/system-audit-2026-12-12/findings.md) and the linked GitHub issues. Nothing here is decided: each section ends with a recommendation for the owner. No pending decision has been implemented.

The order follows the owner's suggested priorities (2026-12-15): security and data governance, core business, administration, future product.

**Two register entries are out of date** (D2, D3): the questions behind their closed issues were already answered on 2026-12-12 and built. What is still genuinely open is stated in each section.

**Follow-up (later 2026-12-15):** the owner's proposed directions are recorded in the register. D2 was verified and closed. Documents for approval: [D3 final specification](d3-deleted-accounts-spec.md), [D5 design plan](d5-supplier-withdrawal-design.md), [D6 implementation scope](d6-rejection-reasons-scope.md).

---

## Priority 1: security and data governance

### D2: Provider fields (api#680, audit finding SEC-04)

- **Original requirement:** SEC-04 (High): the server accepted Venue, Event and Provider Foxer applications with no identity documents, and Provider had no required fields.
- **Why the issue is closed while D2 is open:** the owner answered the question on api#680 on 2026-12-12 ("identity documents required for every Foxer application, enforced server-side; reuse an approved identity check; Provider tags are the existing specialty categories, no free-form tags"). api#735 built exactly that (merged, released in #740, on dev). The register entry, written 2026-12-14, summarised SEC-04 as "which Provider fields are public", a wording that matches no record: no request about public Provider profile fields exists in the library or the issue.
- **Current behaviour:** documents required server-side for every Foxer role (verified on dev 2026-12-15 as part of the storage smoke test: an Event Foxer application with 5 documents is accepted); approved identity check reused; specialty categories as tags.
- **Proposed:** close D2 as answered on 2026-12-12. If the owner did mean a separate question (which Provider profile fields the public sees), restate it as a new decision.
- **Recommendation:** close D2 as answered.
- **Business / technical impact:** none; records only.
- **Dependencies:** none.
- **Risk of approving:** none. **Risk of deferring:** a stale "open" decision keeps appearing as a release question.

### D3: Deleted-account anonymisation (api#684, audit finding DB-03, DEC-005)

- **Original requirement:** DB-03 (Critical): account deletion hard-deleted users, destroyed other people's records, crashed on bookings (500) and left documents in storage.
- **Why the issue is closed while D3 is open:** the core rule was decided on 2026-12-12 (DEC-005: refuse deletion while obligations are open with 409 `ACCOUNT_HAS_OBLIGATIONS`; otherwise revoke sessions, remove personal data and documents, anonymise, keep legal and financial records) and built by api#726 (merged 2026-12-12, now on dev). api#777 (2026-12-15) also removes private documents from the one bucket on deletion. What the issue itself left "to be agreed" and nobody has decided: **how long** the kept records are retained, and **what other users see** for a deleted account (name and photo on old reviews, bookings, messages). The pending-deletion state for Foxers with open obligations is a separate, deferred design (api#724).
- **Current behaviour:** deletion refused while obligations are open; otherwise anonymised with bookings, payments, reviews and audit records kept indefinitely; display of the deleted person is whatever the anonymised fields produce (not specified).
- **Proposed:** (a) a retention period for kept financial and legal records (for example, the legal minimum for Philippine bookkeeping records, to be confirmed by the owner or counsel); (b) a fixed display, for example "Deleted user" with no photo, on everything others still see.
- **Recommendation:** decide (b) now (small, user-visible, privacy-relevant); set (a) with legal advice before real users; keep api#724 deferred.
- **Business impact:** privacy promise to users; legal record keeping. **Technical impact:** (b) is a small display rule; (a) needs a scheduled clean-up job later.
- **Dependencies:** legal input for (a).
- **Risk of approving:** low. **Risk of deferring:** before real users, deleted people may still be shown by name, and records are kept with no stated limit.

---

## Priority 2: core business

### D1: Booking architecture migration (ADR 0015)

- **Original requirement:** one consistent model for booking methods (Admission, Reservation, Experience, Package), with Request as a workflow and a shared lifecycle.
- **Current behaviour:** the existing architecture is kept as the baseline (event, item and legacy match domains). All 7 open questions were answered on 2026-12-12 and recorded in ADR 0015; the migration itself is **not** authorized ([booking-architecture](../../../tasks/rmValdez/booking-architecture.md)).
- **Proposed:** authorize the migration in phases, or keep the current model for v1.
- **Reason a decision is needed:** the answers exist but no build is authorized; known gaps found during the review (for example item refunds after completion don't reverse payouts; F4/api#702 covers the v1 case) stay as they are.
- **Recommendation:** **defer the migration past v1** (the "simplest v1 reusing what exists" direction); keep ADR 0015 as the target; fix gaps only as defects.
- **Business impact:** none for v1 if deferred. **Technical impact:** a migration touches API, web and mobile booking flows: large.
- **Dependencies:** stable v1 release; Stripe sandbox verification (api#738).
- **Risk of approving now:** large change during stabilisation. **Risk of deferring:** the three booking domains stay inconsistent; acceptable for v1.

### D5: Supplier leaving a package (DEC-006, api#725)

- **Original requirement:** when a Supplier leaves a Package that has bookings, the Event Foxer can replace them; bookings are not auto-cancelled; paid bookings keep their price, and a replacement needs the Citizen's consent.
- **Current behaviour:** a Supplier can leave (verified in the release-validation pass, task 2): the package goes back to draft and is hidden, new bookings are refused, **existing bookings are unchanged and the Citizen is not told**.
- **Proposed:** design, then build, the replacement flow per DEC-006.
- **Reason:** decided in principle (DEC-006) but building is not authorized.
- **Recommendation:** **authorize the design only** (no build) now; decide the build after D1's direction for v1.
- **Business impact:** Citizens with an affected booking aren't informed today. **Technical impact:** notifications, re-pricing, consent flow: medium to large.
- **Dependencies:** api#725; D1 (booking lifecycle).
- **Risk of approving the build now:** scope growth during stabilisation. **Risk of deferring:** an affected Citizen's booking silently points at a package whose supplier left; low frequency before real users.

### D9: Waitlist later phases (claims, reservations, notices)

- **Original requirement:** Citizens on a waitlist for a full package get notified of an opening and can claim it.
- **Current behaviour:** Phase 1 on dev: per-package join, leave and status, only for capacity-limited packages that are full (2 of 87 published packages on dev have a limit). Codex is building api#751 (safeguards), api#752 (my waitlist list) and app#559 (dashboard), owner-authorized 2026-12-15.
- **Proposed (to decide):** claim duration; whether a claim reserves capacity; notification channels; Citizen eligibility; ordering (FIFO proposed). See the [waitlist roadmap](../2026-12-14-citizen-waitlist/deliverables.md).
- **Reason:** api#753, #754, #755 can't be built without these rules.
- **Recommendation:** **defer** until Phase 1 and api#751/#752/app#559 are verified; then decide with FIFO, in-app plus email, a short claim window, and no capacity reservation in the first version.
- **Business impact:** limited today (few capacity-limited packages). **Technical impact:** reservations and expiry need careful concurrency work.
- **Dependencies:** api#752 contract; D1 if reservations touch the booking lifecycle.
- **Risk of approving early:** building claim and reservation logic before Phase 1 is proven. **Risk of deferring:** none for v1.

---

## Priority 3: administration

### D6: Require a reason when rejecting a listing or role application

- **Original requirement:** only a draft requirement says rejections need a reason; packages already require one.
- **Current behaviour:** listing rejections (venue, service, gear) and role-application rejections accept no reason (200); package rejection requires one (found in release validation, task 3).
- **Proposed:** require a reason on every rejection, shown to the applicant.
- **Recommendation:** **approve**: small, consistent, and it tells applicants what to fix.
- **Business impact:** fewer confused applicants and support questions. **Technical impact:** small (validation plus the admin web form).
- **Dependencies:** none.
- **Risk of approving:** admins need one more field. **Risk of deferring:** rejected applicants get no explanation.

### D7: Admin-managed listing categories

- **Original requirement:** raised 2026-12-14: admins should add service and gear categories.
- **Current behaviour:** categories are fixed in code (for example gear: furniture, sound system, decorations, equipment, lighting, other).
- **Recommendation:** **defer** (not needed for v1; the register already says "recommended later").
- **Impact:** a new category needs a code change and release until then. **Risk of deferring:** low.

---

## Priority 4: future product

### D4: Which "Truffle" product the UI/UX research means

- **Original requirement:** the UI/UX research initiative names "Truffle" as a reference product.
- **Current behaviour:** research paused at Phase 1 because the reference is ambiguous ([ui-ux-research-initiative](../../../tasks/rmValdez/ui-ux-research-initiative.md)).
- **Recommendation:** answer with a link or name when the research resumes; no urgency under the scope freeze.

### D8: Restart the Partners app

- **Original requirement:** Partners app (Republic Events) foundation and portal.
- **Current behaviour:** paused by the owner on 2026-12-10 ("we won't start on the partners yet, we need to make a plan"); handed to Luwijiiiiiiii; PR #11 waits.
- **Recommendation:** **keep paused** until after the v1 release; then review the plan in the [partners deliverables](../2026-11-27-partners-app-foundation/deliverables.md).

---

## Summary

| Decision | Recommendation | Urgency |
|---|---|---|
| D2 Provider fields | Close: answered 2026-12-12, built in #735 | Now (records only) |
| D3 Deleted accounts | Decide the display of deleted users now; retention period with legal advice | Before real users |
| D1 Booking migration | Defer past v1 | After v1 |
| D5 Supplier leaving | Authorize design only | Soon |
| D9 Waitlist later phases | Defer until Phase 1 work is verified | After api#751/#752/app#559 |
| D6 Rejection reasons | Approve | Small, any time |
| D7 Admin categories | Defer | After v1 |
| D4 Truffle | Answer when research resumes | Low |
| D8 Partners app | Keep paused | After v1 |
