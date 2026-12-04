---
title: Invitation emails with retries (api#570) Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Invitation emails with retries (api#570) Deliverables & Implementation Plan

Design: [architecture.md](architecture.md). Repository: `fox-passport-republic-api`, branch `feat/invitation-emails` from `feat/guest-invitations` (api#569, unmerged). Open questions in architecture section 7 come first.

---

## 1. Deliverables Breakdown

- `email_outbox` table and `EmailOutboxSvc` (enqueue, take due, mark sent/failed), reusable by any email.
- `email-outbox` job: every minute, `SKIP LOCKED` lease, backoff, dead after 10 attempts.
- `deliverEmail` in `base.ts`: throws on failure, Resend idempotency key, no body logging.
- Templates: you're invited; booker told of an answer; guest after accepting.
- api#569 wiring: claim + outbox row in one transaction; resend kills the pending old row.
- api#585 / api#588 guest cancellation and new-date emails moved onto the outbox.

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts & Data Schema
1. `EmailOutbox` model and `EmailOutboxStatus` enum; additive migration, SQL checked by hand.
2. `OUTBOX_ENCRYPTION_KEY` in config and `.env.example` (if decided); AES-256-GCM helper in `utils`.

### Phase 2: Core Server Logic
1. `email-outbox.repository.ts`: insert (skip on dedupe), take due with `FOR UPDATE SKIP LOCKED`, mark sent / retry / dead.
2. `email-outbox.service.ts`: `enqueue(row, tx?)`, `runOnce(now)` (render, send, record), backoff table.
3. `src/jobs/email-outbox.job.ts`, scheduled in `server.ts`.
4. `deliverEmail` in `src/utils/emails/base.ts`.
5. `src/utils/emails/invitation.ts`: three templates, address never in the invite payload type.
6. api#569: `claim` / `replaceToken` with a transaction client; `deliver` enqueues for email guests; answers enqueue the booker email.
7. `booking-guest-notice.ts`: enqueue instead of sending.

### Phase 3: Frontend Client & UI Components
None. The link points to `FRONTEND_URL/invite/<token>` (web app#456, mobile#569).

### Phase 4: Automated Verification & Quality Gates
Tests: Resend down → retried, sent once when it recovers; same email enqueued twice → one row, one send; send succeeded but marking failed → no second delivery (idempotency key passed); two runners at once → each row sent once; resend → old pending row dead, new one sent; template never contains the address before accepting; payload wiped after sent; dead after 10 attempts.
Five checks: `pnpm validate`, `validate:rbac`, `lint`, `test` (PowerShell, `C:\` path), `build`.
Staging check: the guest cancellation and new-date emails arrive from staging (issue criterion).

### Phase 5: Staging Review & Delivery Gate
PR to `staging` with `Closes #570` after api#569 merges (rebase onto `staging` then), card to Dev - Done.

## 3. Acceptance Criteria

As in [api#570](https://github.com/FORHU/fox-passport-republic-api/issues/570), with the after-accept email per open question 1.

## 4. Outside the code (team)

- Add a DMARC record for foxpassport.com (see [diagrams.md](diagrams.md) section 4). SPF and DKIM for Resend are in place (checked 2026-12-04).
- A real https `FRONTEND_URL` on staging and production.
