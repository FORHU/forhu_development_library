---
title: FoxPassport full-system audit — consolidated report (interim)
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# FoxPassport full-system audit — consolidated report (interim, 2026-12-12)

Evidence and per-item detail: [coverage-matrix.md](coverage-matrix.md) and [findings.md](findings.md). Dated work log: [progress-log.md](progress-log.md).

## 1. Executive summary

**Verdict: NOT production-ready.**

| Group | Open items |
|---|---|
| HIGH | SYS-001/api#704, SYS-005/api#705, SEC-004/api#706, SYS-006/api#684, SYS-008/api#708, SYS-009/api#709, SEC-003/api#679/#700 |
| MEDIUM | SYS-004/web#552, SEC-005/web#554, SYS-007/api#707, SEC-006/api#711/#712 (PR #714) |
| LOW–MEDIUM / LOW | SYS-003/web#553, UX-001/web#555; SYS-002/api#704, QA-003/web#550/#551 |
| Open financial verification | api#702: completed Service/Gear refund versus already-created/transferred payout requires approved lifecycle rule and genuine sandbox verification |
| Unverified essential workflows | Stripe Connect payouts; rate limiting; mobile; deployed storage exposure |

The highest-impact findings:
- **api#704:** a cancelled paid event still admits its guests.
- **SEC-003 (#679, PR #700):** deployed identity-document exposure is unverified; the public-bucket fallback and link authorization path require the isolated security gate.
- **api#684:** account deletion fails.
- **api#705:** paid booking invoices remain pending on both payment paths.
- **api#706:** production errors can disclose raw database/runtime details.
- **api#708 / api#709:** manual refunds were uncapped and no-policy cancellations returned 0%; fixes are in review.

What held up well:
- authentication on the 493 endpoints that require sign-in (78 of the 571 are public by design), and role guards on 166 for Citizen and Admin Secretary. Resource ownership was runtime-tested on only 43 read and 19 write endpoints;
- object-level access on reads and listing writes;
- webhook signature, replay and idempotency;
- payment-amount integrity, including forged and reused PaymentIntents;
- inventory and venue races;
- upload content validation;
- Favorites lists remain caller-scoped; the new cross-account path regression passed.
- listing moderation;
- check-in authorization;
- the real Stripe refund path.

Baseline:
- API `staging` `25161fbe375016488ad502ab7db9b9fa976311f0`;
- web `staging` `3d36bc931b4af2cd73490b4b7c1dbae1d256ced8`;
- mobile `staging` `cfd94e8d1db9d156e5cce03dc27c68a429cf414c` (not exercised).

Environment: local isolated stack with synthetic accounts and the shared Stripe **test** account. Dev was used only for one hosted-Checkout test and read-only header checks. Nothing touched production.

## 2. Role-by-role assessment

All 12 accounts sign in through the real web form and land on the right home. Route guards held in the browser for 73 static pages per account. API sweeps confirmed that authentication and permissions match.

| Role | Assessment |
|---|---|
| Guest | Guards correct. Sees the categories 404 (web#553). |
| Citizen | Booking, payment, cancel, guests, Places, identity verification, registration all work. Affected by the waitlist page (web#552) and no confirmation notice (api#707). |
| Event Foxer | Application → approval → access verified. Quotes with own listings verified. Package creation and supplier requests NOT TESTED. |
| Venue Foxer / Mayor | Venue create → review → approve, blocked dates, check-in verified. |
| Provider (Service/Gear/Performer) | Listing create → review verified for services. Item bookings verified. |
| Event Coordinator | Check-in pages load. Appointment-based check-in NOT TESTED. |
| Investor | Offer create/cancel and ownership verified. Partnerships, revenue share and withdrawals NOT TESTED. |
| Admin Secretary | Can moderate listings, venues and identity. Can't review role applications or refund (403), as intended. |
| Admin | Approvals verified. Account deletion fails (api#684). Bookkeeping refund unbounded (DEC-004). |

## 3. Feature and business-flow assessment

| Status | Count | Flows |
|---|---|---|
| PASS | 15 | sign-in; registration/verification/reset; identity verification; Event Foxer application; venues/Places; listings; package booking; concurrency; hosted Checkout; webhooks; cancel/slot release; item bookings; match requests and quotes; guests/invitations; check-in |
| PARTIAL | 5 | discovery; Foxer Score; ledger/payouts; investor; stamps/rewards |
| FAIL | 4 | paid-event cancel/refund records; waitlist; notifications on webhook confirmation; account deletion |
| BLOCKED | 1 | Stripe Connect onboarding |
| NOT TESTED | 4 | package creation/approval; supplier requests; admin moderation beyond listings/venues/roles; reviews data |

## 4. Security assessment

**PASS:**
- authentication on every endpoint that requires it (not resource ownership on every endpoint);
- role permissions;
- Admin vs Admin Secretary boundary;
- IDOR on reads and listing writes;
- OTP lockout;
- session revoke on password reset;
- cookie flags;
- CORS/CSRF;
- upload content sniffing;
- webhook signature, stale timestamp, replay and concurrency;
- server-set payment amounts;
- forged or reused PaymentIntents refused;
- one refund per cancel.

**Open:**
- SEC-003, private documents: fix in PR #700 (owned by the other agent); deployed exposure unverified (needs the infra admin).
- SEC-004, raw 500 errors in production (api#706).
- SEC-005, missing web security headers (web#554).
- SEC-006 / DEC-002: Passport Token balances were exposed publicly. Existing api#711 tracks the same defect; this continuation also opened duplicate audit issue api#712 and PR #714. PR #714 is open and mergeable to `staging`; required CI run 48942299051 and Vercel checks passed, but review is pending and no merge was performed.
- Dependency scanning: `pnpm audit --prod` reported API 85 entries (5 low, 40 moderate, 36 high, 4 critical) and web 116 entries (12 low, 61 moderate, 39 high, 4 critical). Critical-alert reachability triage is partial; reviewed package advisories have no confirmed attacker-controlled application path under the current code/configuration, while test/build-tool exposure and all remaining advisories still require review. This is not a security clearance.
- DEC-003 is resolved: Favorites are private by default and the route returns the caller's own list.
- OBS-010: account enumeration accepted by design.
- Rate limiting untested: it is off in development mode.

## 5. Database and architecture assessment

Integrity checks on the e2e database:
- 135 tables, all with primary keys; 291 foreign keys;
- no orphan bookings, no duplicate tickets, no ticketed pending bookings;
- unique indexes on payment references, Stripe event IDs and ticket codes.

Open:
- **Financial state is inconsistent:** paid bookings keep a `pending` invoice on both payment paths (api#705). A cancelled paid event leaves the booking `confirmed` (api#704).
- **Manual bookkeeping refunds were not capped** (SYS-008/api#708); the focused fix is in review and is not merged.
- **Not reviewed:** transaction and rollback behaviour, background jobs, performance and scale.

## 6. UI/UX and accessibility assessment

- **Layout:** no horizontal overflow on 73 pages at 1366, 820 and 390 px.
- **Keyboard:** keyboard-only sign-in works, with visible focus styles.
- **Images and language:** every image has alt text; the page language is set.
- **Accessibility gaps (web#555):** unnamed Republic post buttons, Settings switch, leaderboard filters and application upload fields.
- **Broken screens:** the waitlist page (web#552) and the categories request (web#553).
- **Not done:** a heuristic review of each journey (friction, empty and error states) and the Gestalt-based UX audit from decision 8.

## 7. Test results

All checks were scripted against the running system, with database rows verified. Scripts live in the session scratchpad (not kept in the library).

| Kind | Coverage |
|---|---|
| Browser | 12 accounts × 73 pages; 4 role/width combinations × 73 pages; keyboard sign-in; Stripe hosted Checkout ×2 (dev, local) |
| API + database | authN sweep of 493 sign-in endpoints (of 571); 166 permission routes as Citizen; Admin Secretary boundary; 54 IDOR reads; listing-write IDOR; ~20 flow scripts |
| Payments (genuine Stripe test mode) | 2 hosted Checkout payments; 4 PaymentIntents confirmed with `pm_card_visa`; 1 policy refund ₱21,000. Real Stripe events forwarded to the signed local webhook ("forwarded", as `stripe listen` does) |
| Simulated | Event day, by moving the start time of 3 local bookings |
| Not used | Mocked or seeded results as evidence of a pass |

Existing automated suites were not re-run in this pass. PR #700's own run: 29/29 focused tests passed.

## 8. Confirmed defects by severity

| Severity | ID | Issue |
|---|---|---|
| HIGH | SYS-001 | api#704 |
| HIGH | SEC-003 | api#679 / PR #700 |
| HIGH | SYS-005 | api#705 |
| HIGH | SEC-004 | api#706 |
| HIGH | SYS-006 | api#684 |
| HIGH | SYS-008 | api#708 |
| HIGH | SYS-009 | api#709 |
| MEDIUM | SYS-004 | web#552 |
| MEDIUM | SEC-005 | web#554 |
| MEDIUM | SYS-007 | api#707 |
| MEDIUM | SEC-006 | api#711 / api#712; PR #714 |
| LOW–MEDIUM | SYS-003 | web#553 |
| LOW–MEDIUM | UX-001 | web#555 |
| LOW | SYS-002 | in api#704 |
| LOW | QA-003 | web#550 / web#551 |
| UNVERIFIED | — | api#702 payout reversal; lifecycle rule and genuine sandbox verification remain outstanding |

## 9. GitHub issues and PRs

**Filed in this audit:**
- API: #701, #702, #704, #705, #706, #707, #708, #709, #712;
- web: #552, #553, #554, #555;
- partners app: #12.

**Existing related privacy issue:** API #711 already tracks the Passport Token balance exposure. PR #714 links both #711 and the duplicate continuation record #712; the work on #711 was left untouched.

**Commented:** api#684, #680, #653, #654.

**PRs:**
- api#700 (#679), being hardened by the other agent;
- api#703 (ADR 0015, docs);
- api#714 (Passport balance privacy; open to staging, required CI and Vercel checks passed, review pending);
- web#551, held for your approval.

## 10. Unverified workflows and blockers

| Workflow | What it needs |
|---|---|
| Stripe Connect onboarding and payouts | A browser walk-through with a Connect test account |
| Rate limiting | A production-mode run |
| Mobile | An emulator run; a physical device needs a person |
| Deployed private-bucket exposure | The infra admin, likely Clyde (maegju) |
| Production payout counts | An authorized DB admin |
| Facebook login | Your account |
| Play internal release | Testers, Joel's key, devrm cleanup |
| Package creation, supplier requests | Time (next in queue) |
| Reviews, Tokens/rewards redemption | Time (next in queue) |
| Partnership proposals, revenue share, withdrawals | Time (next in queue) |
| Admin moderation of events, reports and users | Time (next in queue) |
| Provider/Venue/Investor applications | Time (next in queue) |
| Upload size limits, audit-log coverage, background jobs, performance | Time (next in queue) |

## 11. Recommended remediation order

1. **api#704:** cancelled paid events must stop admitting, and refunds must be recorded correctly.
2. **SEC-003:** merge PR #700 only after its security gates pass; provision the private bucket and check existing uploads through an authorized owner.
3. **api#684:** account deletion and anonymization, per decision 2b.
4. **api#705 + api#702:** make invoices, refunds and payouts consistent; #702 remains unverified pending its lifecycle rule and genuine sandbox checks.
5. **api#708 + api#709:** verify the focused refund-cap and no-policy refund fixes on staging.
6. **api#706 + web#554 + SEC-006:** verify safe errors, web security headers and Passport-balance privacy. PR #714 remains unmerged pending review and owner approval.
7. **api#707 and web#552:** the user-facing notification gap and the broken waitlist page.
8. **LOW issues and accessibility.**

## 12. Production-readiness assessment

**Not ready:**
- 7 HIGH and 4 MEDIUM confirmed defects remain open or in review;
- Passport balance privacy is under review in PR #714; issue #711 is the existing finding, and #712 is a duplicate audit record;
- dependency scanning reports unresolved high and critical alerts; reachability review is incomplete;
- Stripe Connect payouts, rate limiting and mobile are unverified;
- deployed document-storage exposure is unknown.

Re-assess once items 1–6 above are merged and re-tested on staging.
