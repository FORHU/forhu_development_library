---
title: D6 mandatory rejection reasons, implementation scope (for owner approval)
status: approved # owner, 2026-12-15; built under api#782 and app#570
updated: 2026-12-15
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Claude Code
---

# D6: require a reason on every admin rejection (scope, approved 2026-12-15)

> **Approved 2026-12-15** with: minimum 10 and maximum 1,000 characters, trimmed; shown to the applicant; recorded in the audit event; no internal note; no backfill. Found while building: venue, gear and service rejections never stored their reason (only notified it). See the [task](../../../tasks/rmValdez/d6-mandatory-rejection-reasons.md).

Checked against `main` (API `b60e9fff`, web `37155d5e`, mobile `origin/main`) on 2026-12-15. **Not approved yet; nothing will be built until it is.**

## Today

| Rejection | API route | Reason today | Stored in | Applicant sees it (found so far) |
|---|---|---|---|---|
| Package | `PATCH /admin/event-templates/:id/reject` | **Required** (400 without) | `rejectionReason` | Web package status page |
| Venue | `PATCH /admin/venues/:id/reject` | Optional | `rejectionReason` | To confirm in the Venue Foxer's listing views |
| Gear | `PATCH /admin/assets/:id/reject` | Optional | `rejectionReason` | To confirm |
| Service | `PATCH /admin/services/:id/reject` | Optional | `rejectionReason` | To confirm |
| Event | `PATCH /admin/events/:id/reject` | Optional | `rejectionReason` | To confirm |
| Role application | `PATCH /role-requests/review/:id` | Optional (`rejectionReason`; admin web sends the review note, which may be empty). Separate "request revision" path sends `revisionNote` + flagged documents | `rejectionReason` | **Not shown** on web or mobile (no applicant view reads it) |
| Identity check | `PATCH /identity-verification/:id/review` | Required, non-empty (corrected 2026-12-15; the first version said optional) | `rejectionReason` | Web KYC page, mobile identity page |

The admin web already sends a trimmed reason from its reject dialogs (`AdminVenuesTable`, `AdminAssetsTable`, `AdminServicesTable`, `AdminEventsTable`, `MobileAdminView`). The audit event for each decision stores no reason text (`recordModerationDecision` metadata: target, decision, before and after status, actor role). No mobile admin rejection exists. Out of scope: a Venue Foxer rejecting a venue affiliation (`rejectionReason` optional there too; not an admin moderation).

## Proposed scope

**User-facing reason vs internal note.** `rejectionReason` is what the applicant reads: required, plain language. An optional internal note for admins only is **not** proposed now: nothing in the records asks for one, and adding it needs a new column. If wanted later, it belongs in the audit event's metadata (admin-only), not on the listing.

**API** (one PR, Codex or Claude Code as the owner assigns):
- Every reject route above answers 400 `REASON_REQUIRED` without a reason of at least 10 characters after trimming (same rule and message on every route; packages keep theirs).
- Approve paths unchanged; authorization (`requirePermission`) unchanged; audit events unchanged (decision, before and after status, no reason text).
- Tests: one per route (missing, too short, valid).

**Web:**
- Admin reject dialogs: the confirm button stays disabled until the reason meets the rule; show the API's message on 400.
- Applicant views: show the reason wherever a rejected listing or application appears; fill the gaps found above (role applications at least).

**Mobile:**
- No admin rejection on mobile was found, so no admin change.
- Applicant views: identity page already shows the reason; add it where a rejected Foxer application or listing is shown, if missing. Mobile UI changes go through whoever owns the current mobile redesign.

**Out of scope:** new rejection categories, emails about rejections (existing notifications only), changing existing rejected records.

## Effort and risk

- API small; web small to medium (applicant views); mobile small, subject to the redesign owner.
- Risk: admins who rejected without a reason must now write one (intended). No data migration: old rejections without a reason stay as they are.

## Open points for the owner

1. Minimum length: 10 characters proposed.
2. Who builds it (Codex's queue or Claude Code).
3. Whether mobile applicant views are in this change or follow the redesign.
