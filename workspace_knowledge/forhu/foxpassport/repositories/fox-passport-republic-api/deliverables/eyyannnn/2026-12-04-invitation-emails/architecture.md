---
title: Invitation emails with retries (api#570) Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Invitation emails with retries (api#570) Feature Architecture

Issue: [api#570](https://github.com/FORHU/fox-passport-republic-api/issues/570), part of [api#568](https://github.com/FORHU/fox-passport-republic-api/issues/568). Builds on api#569 ([architecture](../2026-12-04-guest-invitations/architecture.md)), not merged yet: branch `feat/invitation-emails` from `feat/guest-invitations`. Draft, nothing built.

---

## 1. Feature Overview & Objectives

Emails go out through Resend today (`src/utils/emails/`), but a failed send is lost: `sendResendEmail` tries Resend, then SMTP, then gives up and returns `false`. Guest invitations must reach people who aren't on FoxPassport, so they need delivery that survives Resend being down, never sends twice, and is reusable by other emails.

## 2. How The New Feature Works

- **Outbox table (`email_outbox`).** One row per email to send: `kind`, `to`, `payload` (what the template needs), `status` (`pending` | `sent` | `dead`), `attempts`, `nextAttemptAt`, `lockedUntil`, `lastError`, `sentAt`, `providerId`, and a unique `dedupeKey` (for example `invitation:<attendeeId>:<invitedAt>`), so writing the same email twice writes one row.
- **Written with the change that causes it.** `InvitationSvc.sendForBooking` claims the guest and writes their outbox row in the same transaction (api#569's `claim` takes a transaction client). If the database write fails, neither happens; if Resend is down, the invitation is still valid and the row waits.
- **Sender job** (`src/jobs/email-outbox.job.ts`, `node-cron` every minute, like the other jobs). Takes up to 20 due rows with `FOR UPDATE SKIP LOCKED` and a 5-minute lease (`lockedUntil`), so two API instances never take the same row. Renders the template from `kind` + `payload`, sends with Resend using the row id as the **idempotency key**, marks `sent`. On failure: `attempts + 1`, `nextAttemptAt` by backoff (1 min, 5 min, 15 min, 1 h, 3 h, 6 h, then every 12 h), `dead` after 10 attempts (about 2 days) with `lastError` kept for an admin to see.
- **Never twice.** The dedupe key stops a second row; the lease stops two senders; Resend's idempotency key (24 h) stops a second delivery when a send succeeded but marking it `sent` failed.
- **The token problem.** api#569 stores only the token's hash, but the email needs the raw link, and the row is written before the email goes out. The link goes into the row's payload **encrypted** (AES-256-GCM, key from a new `OUTBOX_ENCRYPTION_KEY`), and the payload is wiped once the row is `sent` or `dead`. The raw token is never in plaintext in the database, and only for as long as the email is waiting. (Open question 2.)
- **Resend replaces the link.** A resend (api#569) writes a new outbox row with a new dedupe key and marks any still-`pending` invitation row for that guest `dead` (`lastError: "replaced"`), so an old link never goes out after a new one.
- **First users of the outbox:** the invitation; booker told of an answer; guest after accepting; and the existing guest cancellation and new-date emails (api#585, api#588), which today call `sendGuestEventCancelledEmail` / `sendGuestEventMovedEmail` straight from `booking-guest-notice.ts`.

## 3. How It Collides & Integrates With The Project

- **`sendResendEmail` stays** for every other email (auth codes must not wait a minute). The job uses a new `deliverEmail` in `base.ts` that throws on failure instead of returning `false`, passes the idempotency key, and doesn't fall back to SMTP in production (an SMTP send can't be deduplicated). Locally, without `RESEND_API_KEY`, it uses the SMTP/Ethereal fallback as today.
- **api#569:** `claim` and `replaceToken` take a transaction client; `deliver(guest, token, occasion)` writes the outbox row for email guests (in-app stays as is). The booker's answer notification also enqueues an email.
- **`booking-guest-notice.ts`:** the email branch enqueues instead of sending. Same text, same templates.
- **Templates (`src/utils/emails/invitation.ts`)** in the existing `wrapEmail` style: escaped with `escapeHtml`, logo, the existing footer plus a "not me" line.
- **No address before accepting:** the invitation template only takes event name, date, city, place name and first names; the address is not in its payload type at all, so it can't leak.
- **Migration:** one new table and enum, additive.
- **Admin visibility:** out of scope; `dead` rows with `lastError` are queryable. A later admin screen can list them.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Causes
    L[Guest list locked / booking confirmed] --> IS[InvitationSvc.sendForBooking]
    RS[Resend link] --> IS2[InvitationSvc.resend]
    AN[Guest answers] --> IA[InvitationSvc.answer]
    GN[Booking cancelled / moved] --> TG[booking-guest-notice]
  end
  IS & IS2 & IA & TG --> OB[(email_outbox)]
  J[email-outbox job, every minute] -->|SKIP LOCKED, lease| OB
  J --> T[templates in src/utils/emails]
  J -->|idempotency key = row id| R[Resend]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant API
  participant DB as DB (attendee + outbox)
  participant Job as Outbox job
  participant R as Resend
  API->>DB: one transaction: claim guest + outbox row (link encrypted)
  Job->>DB: take due rows (SKIP LOCKED, lease 5 min)
  Job->>R: send (Idempotency-Key = row id)
  alt sent
    Job->>DB: status sent, sentAt, providerId, payload wiped
  else failed
    Job->>DB: attempts+1, nextAttemptAt (backoff), lastError
  end
```

## 5. Data Contracts & Interfaces

```prisma
model EmailOutbox {
  id            String            @id @default(uuid())
  kind          String            // "guest_invitation", "invitation_answer", ...
  to            String
  payload       Json?             // template data; secrets encrypted; null once sent/dead
  dedupeKey     String            @unique
  status        EmailOutboxStatus @default(pending)
  attempts      Int               @default(0)
  nextAttemptAt DateTime          @default(now())
  lockedUntil   DateTime?
  lastError     String?
  providerId    String?
  sentAt        DateTime?
  createdAt     DateTime          @default(now())
  updatedAt     DateTime          @updatedAt
  @@index([status, nextAttemptAt])
  @@map("email_outbox")
}
enum EmailOutboxStatus { pending sent dead }
```

`EmailOutboxSvc.enqueue({ kind, to, payload, dedupeKey }, tx?)`: returns quietly when the dedupe key exists.

## 6. Security, Permissions & Access Control

- The raw link is encrypted in the row and wiped after sending; never logged (`sendResendEmail`'s console preview of the body must not run for outbox emails, since it prints the link).
- Emails carry first names only, never other guests, payment or (before accepting) the address.
- No new routes.

## 7. Decisions (eyyannnn, 2026-12-04: the proposal in each point below was accepted)

All four proposals below were accepted as written: (1) "You're going" email with the address and how to get the pass, no QR; (2) link encrypted with a new `OUTBOX_ENCRYPTION_KEY`, wiped after sending; (3) a "Not you?" line with the decline link, no unsubscribe list; (4) the booker is always emailed on each answer.

The original questions, kept for the record:

1. **"Admission QR ticket" email after accepting.** The issue asks for it, but decisions 7 and 10 (2026-12-03) remove the per-guest ticket code: the pass is the citizen's personal QR in the app (api#605). Proposed: the after-accept email says "You're going", gives the address, and "Get FoxPassport to get your pass" with the sign-up hint, no QR.
2. **Encrypting the link in the outbox** with a new `OUTBOX_ENCRYPTION_KEY` (proposed), or derive it from `BETTER_AUTH_SECRET`, or store the rendered email in plaintext until sent (simplest, weakest).
3. **"Unsubscribe or not me":** these are one-off transactional emails, so proposed: a "Not you? You can ignore this email, or tell the host you can't make it" line with the decline link, and no unsubscribe list for now.
4. **Booker emails on each answer** in addition to the in-app notice: proposed yes as the issue says, but only for bookers who didn't open the app in the last day? (Simpler: always.)
