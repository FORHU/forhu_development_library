---
title: Independent Software Engineering Audit & Meeting Notes Triage
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Independent Software Engineering Audit & Meeting Notes Triage

## Status and resume point

- **State:** in progress (audit complete; fixed on `staging`: INT-01 to INT-05, SEC-01, SEC-02, SEC-05, DB-01, DB-02; open: SEC-03 api#679 (needs a dev private bucket), SEC-04 api#680 (Provider fields decision) and app#536 (web part in review: PR app#543, branch `fix/admin-review-all-fields` `c3fbb057`, CI passed, 2026-12-11), DB-03 api#684 (anonymisation rules))
- **IDE:** Claude Code owns this task and its fix tracks; Antigravity owns the As3l/Luwijiiiiiiii takeover ([ide-work-split](ide-work-split.md)).
- **Done so far:**
  - Completed a strictly read-only, independent 13-section software engineering audit across all four repositories (`fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`, `fox-passport-republic-partners-app`), approved requirements, and 16 ADRs. Saved to [`audit-report.md`](../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md).
  - Verdict: **NOT READY FOR PRODUCTION RELEASE (NO-GO)** — **41 verified findings** (**10 Critical**, **17 High**, **10 Medium**, **4 Low**) across Functional (6), Security (10), Database (7), Architecture (3), Integration (12), and QA (3).
  - Cross-checked team meeting notes and Ian's (`eyyannnn`) four newly created To-Do cards (`api#653`, `api#654`, `api#655`, `app#526`) against current `staging` code:
    - **Built on `staging`:** Supplier decline reasons + full-plan preview (`api#476`, `api#600`, `app#474`); Foxer unavailability calendar + busy filtering on replacements (`api#557`, `app#453`); Event Foxer ↔ Provider matching & partner-first replacement notifications (`event-edit.service.ts`, `event-conflict.service.ts`); Event package lifecycle (`draft` → `pending` → `published`, `api#617`, `app#486`, `api#458`, `api#624`); Organizer-as-Provider consolidation (`api#527`, `api#608`, `api#614` / PR `#615`).
    - **Open / blocked on decisions:** `api#653` (replacement providers within venue radius), `api#654` (citizen custom-event specific-provider request fee), `app#526` (distinct calendar colour per role — ready to build), `api#655` (low-priority finance/market-price/AI file check; code-level finance audit already covered in the audit report), and clarification on whether Provider application "tags" means existing specialties or new free-form tags.
- **Next steps:**
  1. Owner chooses which Phase 0 audit release-blocker track to authorize first. Each track becomes its own task record and GitHub issue, worked in Claude Code:
     - **Financial & Settlement (`INT-01`–`INT-05`)**: payout status filter, Checkout-paid refund query, Asset/Service webhook settlement, USD/PHP currency default mismatch, and refund lock/idempotency. `INT-01` (owner's pick, 2026-12-10): api#660, [task](../../repositories/fox-passport-republic-api/tasks/rmValdez/payout-skip-unpaid-lines.md). `INT-01` merged to `staging` (api#661). `INT-02` in review: api#663, PR api#664, [task](../../repositories/fox-passport-republic-api/tasks/rmValdez/refund-checkout-paid-bookings.md). `INT-03` in review: api#666, PR api#667 ([task](../../repositories/fox-passport-republic-api/tasks/rmValdez/webhook-settles-item-bookings.md)). `INT-04` in review: api#668, PR api#669 ([task](../../repositories/fox-passport-republic-api/tasks/rmValdez/listing-currency-default.md)); after merge, run `pnpm listings:backfill-currency` on dev. `INT-05` api#670, PR api#671. All five merged to `staging` 2026-12-10. Security group: `SEC-01` api#672, PR api#674 and `SEC-02` api#676, PR api#677 merged to `staging` 2026-12-10, issues closed; `SEC-03`–`SEC-05` next, one PR each. `SEC-03` issue [api#679](https://github.com/FORHU/fox-passport-republic-api/issues/679) created 2026-12-10 (board `To-Do`, not started; dev has no `AWS_S3_PRIVATE_BUCKET` in the `staging` environment or `deploy-dev.yml`, so a private bucket must exist before its boot check merges). Issues for the rest, created 2026-12-10, all board `To-Do`, not started: `SEC-04` [api#680](https://github.com/FORHU/fox-passport-republic-api/issues/680) (server) and [app#536](https://github.com/FORHU/fox-passport-republic-app/issues/536) (admin review fields); `SEC-05` [api#681](https://github.com/FORHU/fox-passport-republic-api/issues/681); `DB-01` [api#682](https://github.com/FORHU/fox-passport-republic-api/issues/682); `DB-02` [api#683](https://github.com/FORHU/fox-passport-republic-api/issues/683); `DB-03` [api#684](https://github.com/FORHU/fox-passport-republic-api/issues/684) (needs the anonymisation rules agreed first). Each finding re-checked on `staging` before its issue was written. Merged to `staging` 2026-12-10 (issues closed, `Dev - Done`): `DB-01` PR api#685, `SEC-05` PR api#686, `DB-02` PR api#687 (tasks `refund-itemized-fks`, `private-reads`, `deleted-gear-listings`). Release PRs to `main` opened 2026-12-10: api#678, app#535, mobile#625 ([task](../../repositories/fox-passport-republic-api/tasks/rmValdez/cancel-refund-once.md)).
     - **Security & Privacy (`SEC-01`–`SEC-05`)**: `eventId`/`priority_access` booking IDOR & unpaid payout chain, `event-transactions` authorization, S3 private bucket fallback/signing.
     - **Database & Deletion (`DB-01`–`DB-03`)**: `refunds` FK migration drift, soft-deleted `Asset` exposure, and `User` deletion cascade/PII cleanup.
     - **Partners App scope (`FUNC-01`)**: answered: building is paused until the plan is agreed (owner, 2026-12-10; [partners-app-epic](../../repositories/fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md)).
  2. Resolve product decisions to unblock Ian's To-Do cards:
     - `api#653`: default venue radius and handling of providers with no saved location.
     - `api#654`: fixed vs. percentage fee, fee recipient, and refund rule on provider decline/conflict.
     - Provider application form: confirm whether "tags" means existing Provider specialty categories or new free-form tags.
  3. Decide execution priority between Phase 0 audit blockers, `app#526` (calendar role colours), and the agreed queue (`api#645` group chat, `api#646` location reels).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; no code branches opened or modified for this audit.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** References `fox-passport-republic-api#653`, `fox-passport-republic-api#654`, `fox-passport-republic-api#655`, `fox-passport-republic-app#526` (all To-Do, untouched during read-only audit).
- **Blockers and open questions:**
  - Prioritization decision between Phase 0 audit blockers vs. new feature cards (`api#645`, `api#646`, `app#526`, `api#653`, `api#654`).
  - Live staging verification still needed for `UNVERIFIED` runtime/infra items in Section 5 of the audit report (live Stripe webhooks, S3 bucket policies, production env vars, real device checks).
- **Last verified:** 2026-12-11

## Verification and corrections (2026-12-10, second pass)

The 10 Critical findings were re-checked by reading the code on the newer `origin/staging` (api `3f7c841`, after api#652), not the audit's baseline `23d9d28`. All 10 still hold. The 31 High, Medium and Low findings were not re-checked one by one; DB-04 was spot-checked and is described accurately.

| Finding | Re-check on `staging` | Correction |
|---|---|---|
| INT-01 | Holds. `createPayoutsForEventBooking` filters only `included: true`; a replaced line is set to `cancelled` but stays `included` (`event-edit.service.ts`), and the payout loop never checks `status`. | None. |
| INT-02 | Holds. `getBookingPayments` finds the invoice only through a `booking`-type invoice item; Event Checkout writes `event_*_transaction` items, so cancel sees no paid payment, runs `cancelUnpaid` and refunds nothing. | None. |
| INT-03 | Holds when the webhook arrives before the browser's `confirm-payment`. The intent's `metadata.bookingId` is the gear/service booking id; with no recorded payment, `createPayment` looks it up in `booking` (`payment.repository.ts`), throws "Booking not found", logs `[PAYMENT-ATTENTION]` and returns 200. | Scope: only when the client never confirms. |
| INT-04 | Partly holds. `Asset`/`Service` default to `USD`, and `item-payment.ts` refuses a listing whose currency isn't the country's (`CURRENCY_MISMATCH`). Mobile sends its base currency; the web listing builder sends none. | Affects web-created gear and services, not every listing. |
| INT-05 | Holds. `stripe.refunds.create` in `cancelWithRefunds` has no idempotency key, and the method has no lock or atomic claim. | None. |
| SEC-01 | Holds. The existing-event branch of `createBooking` loads any `eventId` with no `clientId` check; `priority_access` sets `confirmed`; a confirmed booking is what unlocks a private Place (`place.service.ts`, `confirmedGuest`). | None. |
| DB-01 | Holds. Migration `20260922085243` drops the three refund foreign keys; no later migration restores them; the columns are plain ids in `money.prisma`. | Severity: an integrity gap with no live money loss; High rather than Critical. |
| DB-02 | Holds. `AssetRepo.findAssetById` has no `deletedAt` filter, and the asset service never checks it (services do). | Severity: High rather than Critical. |
| DB-03 | Holds in substance. Admin delete is a hard `user.delete` in one transaction, with no KYC file clean-up in S3 and no guard for users with bookings, invoices or payouts. The exact cascade set and the `P2003` case were not traced. | Partly verified. |
| FUNC-01 | True: the partners app on `staging` is still the template. | Not a defect: the owner paused building on 2026-12-10 until the plan is agreed (PR #11 only upgrades Next 16 and Tailwind 4). |

Other corrections:

- **"NO-GO for production":** there is no production yet. `dev.foxpassport.com` is the test site and deploys from `main`, and the Play Store build is a test release with no live users. These findings block the launch, not a running service.
- **DB-04 (Place addresses):** the fix for unused Places is in api#642, with web app#520 and mobile#596, all still open. Places that are in use are only archived, so scrubbing their addresses remains follow-up work, as the audit says.
- **Meeting-notes triage, statuses since the audit:** api#494, #495 and #496 (Included items) are done, merged and closed. app#527 (event page shows the saved package lines and their status) is in review as PR app#528, CI passed. Guest invitations (api#568) wait on its four product decisions.

## Objective

Maintain a single verified record of the FoxPassport independent engineering audit findings, production readiness blockers, and meeting-note / To-Do card triage so remediation can proceed cleanly by priority.

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-app`
- `fox-passport-republic-mobile`
- `fox-passport-republic-partners-app`

## Deliverables & Architecture Reference

- **Audit Report:** [`audit-report.md`](../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md)
