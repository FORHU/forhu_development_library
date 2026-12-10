---
title: Independent Software Engineering Audit & Meeting Notes Triage
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Independent Software Engineering Audit & Meeting Notes Triage

## Status and resume point

- **State:** in progress (read-only audit report complete; awaiting owner decision on which Phase 0 remediation track or open feature card to start first)
- **Done so far:**
  - Completed a strictly read-only, independent 13-section software engineering audit across all four repositories (`fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`, `fox-passport-republic-partners-app`), approved requirements, and 16 ADRs. Saved to [`audit-report.md`](../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md).
  - Verdict: **NOT READY FOR PRODUCTION RELEASE (NO-GO)** — **41 verified findings** (**10 Critical**, **17 High**, **10 Medium**, **4 Low**) across Functional (6), Security (10), Database (7), Architecture (3), Integration (12), and QA (3).
  - Cross-checked team meeting notes and Ian's (`eyyannnn`) four newly created To-Do cards (`api#653`, `api#654`, `api#655`, `app#526`) against current `staging` code:
    - **Built on `staging`:** Supplier decline reasons + full-plan preview (`api#476`, `api#600`, `app#474`); Foxer unavailability calendar + busy filtering on replacements (`api#557`, `app#453`); Event Foxer ↔ Provider matching & partner-first replacement notifications (`event-edit.service.ts`, `event-conflict.service.ts`); Event package lifecycle (`draft` → `pending` → `published`, `api#617`, `app#486`, `api#458`, `api#624`); Organizer-as-Provider consolidation (`api#527`, `api#608`, `api#614` / PR `#615`).
    - **Open / blocked on decisions:** `api#653` (replacement providers within venue radius), `api#654` (citizen custom-event specific-provider request fee), `app#526` (distinct calendar colour per role — ready to build), `api#655` (low-priority finance/market-price/AI file check; code-level finance audit already covered in the audit report), and clarification on whether Provider application "tags" means existing specialties or new free-form tags.
- **Next steps:**
  1. Owner chooses which Phase 0 audit release-blocker track to authorize first (with GitHub issues + task branches):
     - **Financial & Settlement (`INT-01`–`INT-05`)**: payout status filter, Checkout-paid refund query, Asset/Service webhook settlement, USD/PHP currency default mismatch, and refund lock/idempotency.
     - **Security & Privacy (`SEC-01`–`SEC-05`)**: `eventId`/`priority_access` booking IDOR & unpaid payout chain, `event-transactions` authorization, S3 private bucket fallback/signing.
     - **Database & Deletion (`DB-01`–`DB-03`)**: `refunds` FK migration drift, soft-deleted `Asset` exposure, and `User` deletion cascade/PII cleanup.
     - **Partners App scope (`FUNC-01`)**: confirm whether `fox-passport-republic-partners-app` is deferred from initial production launch.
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
- **Last verified:** 2026-12-10

## Objective

Maintain a single verified record of the FoxPassport independent engineering audit findings, production readiness blockers, and meeting-note / To-Do card triage so remediation can proceed cleanly by priority.

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-app`
- `fox-passport-republic-mobile`
- `fox-passport-republic-partners-app`

## Deliverables & Architecture Reference

- **Audit Report:** [`audit-report.md`](../../deliverables/rmValdez/2026-12-10-independent-engineering-audit/audit-report.md)
