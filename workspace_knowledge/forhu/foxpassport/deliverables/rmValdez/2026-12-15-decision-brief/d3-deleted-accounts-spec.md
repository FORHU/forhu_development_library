---
title: D3 deleted-account behaviour, final specification (for owner approval)
status: approved # owner, 2026-12-15; built under api#781
updated: 2026-12-15
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Claude Code
---

# D3: what a deleted account looks like (specification, approved 2026-12-15)

> **Approved 2026-12-15:** all four gaps and the name change. Found while building: the `user_profiles` row (photo, phone, address) was also left on deletion; now scrubbed. See the [task](../../../tasks/rmValdez/d3-deleted-account-public-access.md).

Owner direction of 2026-12-15, checked against the deployed code (`main` `b60e9fff`, `src/modules/account-deletion/account-deletion.service.ts`, from api#726 and api#777). **Not approved yet; nothing will be built until it is.** No retention period is set here: record, financial and identity-document retention wait for legal and privacy review.

## Already in place (DEC-005, api#726, api#777)

- Deletion is refused with 409 `ACCOUNT_HAS_OBLIGATIONS` while anything is open (future or active bookings, supplier commitments, accepted appointments, refunds, disputes, payouts, revenue shares), and the message lists what.
- The user row is kept and scrubbed, never hard-deleted.
- Removed: every sign-in (sessions, credential and social accounts, verification codes, password, Google id); email replaced by an undeliverable placeholder; name, username, address, city, state, district, country, phone, photo, bio, links; Foxer roles; follows, blocks, favourites, notifications, unsent email.
- Private documents: stored objects deleted, rows kept and marked deleted (a verification record still shows a document existed).
- Their listings (venues, gear, services, packages, places) archived.
- Kept under the anonymised name: bookings, invoices, payments, refunds, payouts, reviews, conversations, ledger rows.

## Specification and gaps

| Information | Owner direction | Deployed behaviour | Gap |
|---|---|---|---|
| Display name | "Deleted User" | `name = "Deleted user"` | Wording only: capital U. Trivial |
| Profile picture | Default avatar | `image` and `imgId` cleared; clients fall back to their default avatar | None expected; web and mobile fallback not checked on a real deleted account |
| Public profile | Not accessible | Username cleared, so lookup by username fails. **Lookup by id still answers** (`findPublicCitizenProfile` has no `deletedAt` filter) with the anonymised row | **Gap 1:** answer 404 for a deleted account on the public profile routes |
| Email and phone | Removed from user-facing views | Removed from the user row | None on the user row. Note: `audit_logs.actorEmail` / `targetEmail` keep the original email (restricted, admin-only) |
| Reviews | Kept, author anonymised | Kept; author shows the anonymised name | None |
| Booking history | Kept where required | Kept | None |
| Payment history | Kept where required | Kept | None |
| Messages | Kept where justified, sender anonymised | Conversations kept; sender shows the anonymised name | None |
| Passport and stamps | Not publicly accessible | **`GET /passport/:userId` still answers** for a deleted account (no deleted check; only Token balances hidden, DEC-002) | **Gap 2:** answer 404 for a deleted account |
| Personal QR code | (implied: not usable) | **`personalCode` is not cleared**: the public QR page and door lookup (`findPublicByCode`) still resolve it, showing "Deleted user" | **Gap 3:** clear the personal code on deletion, or refuse it for a deleted account. Touches eyyannnn's personal QR work |
| Referral code | (implied) | `referralCode` kept | Gap 4 (minor): clear it, or confirm referrals should still credit |
| Stripe customer / connected account ids | Financial records, restricted | Kept | None: needed for financial records; admin-only |
| Active obligations | Resolve before deletion | Enforced (409) | None |
| Financial and audit records | Restricted access, appropriate retention | Kept indefinitely; admin-only | Retention period: **legal review** |
| Personal document retention | Legal and privacy review | Objects deleted at once; rows kept, marked deleted | Confirm with legal review that immediate object deletion is right (it is the privacy-safe default) |
| Documents uploaded before 2026-10-01 | (A6) | Stored as public media under `users/<id>/uploads/`; deletion removes private documents only | Covered by A6 (deferred, open security risk) |

## Proposed build, once approved

One small API change (api#684 follow-up), with tests:

1. Public profile routes and `GET /passport/:userId`: 404 when the account is deleted (gaps 1, 2).
2. On deletion: clear `personalCode` and `referralCode` (gaps 3, 4); the QR lookup then answers "no such code".
3. Display name "Deleted User" (wording).
4. Check web and mobile show the default avatar and handle the 404s (no client change expected).

Estimated size: small (API only; one integration test per gap). Coordinate gap 3 with eyyannnn (personal QR).

## Needs legal and privacy review (not decided here)

- How long kept financial, booking and audit records are retained, and who may access them.
- Whether audit logs should keep the original email of a deleted person.
- Identity-document retention (today: deleted at once).
