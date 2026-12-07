---
title: Invitation emails with retries (api#570) Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Invitation emails with retries (api#570) Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

Like a post office with an outbox tray. When someone is invited, the letter goes into the tray at the same moment the invitation is made. A clerk checks the tray every minute and mails what's there. If the post office is closed, the letter stays in the tray and the clerk tries again later, waiting a bit longer each time. Each letter carries a stamp number, so even if the clerk gets confused, the same letter is never delivered twice.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Booker closes the guest list] --> B[Invitation made + letter in the outbox]
  B --> C{Email service working?}
  C -- yes --> D[Guest gets 'You're invited' within a minute]
  C -- no --> E[Try again in 1 min, 5 min, 15 min...]
  E --> C
  D --> F[Guest taps the link and answers]
  F --> G[Booker gets 'Ana is coming']
  F --> H[Guest gets 'You're going' with the address and how to get their pass]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  App[FoxPassport API] --> Tray[(Outbox tray)]
  Clerk[Clerk, every minute] --> Tray
  Clerk --> Post[Resend email service]
  Post --> Inbox[Guest's Gmail]
```

## 4. Will Gmail trust our emails? (checked 2026-12-04)

| Check | What it proves | foxpassport.com |
| :--- | :--- | :--- |
| DKIM (`resend._domainkey`) | The email really came from us, unchanged | In place |
| SPF for the sending address (`send.foxpassport.com`) | Resend is allowed to send for us | In place |
| DMARC (`_dmarc`) | Tells Gmail what to do with fakes, and is expected by Gmail for senders like us | **Missing** |

Missing DMARC doesn't stop delivery, but makes "Spam" more likely. Fix (whoever manages the domain): add a TXT record on `_dmarc.foxpassport.com` with `v=DMARC1; p=none; rua=mailto:<a mailbox you read>`, then tighten to `p=quarantine` after a few weeks of clean reports.

## 5. Privacy

The invitation email never has the address of a private place, other guests or the price. The secret link is scrambled while it waits in the tray and erased once the email is sent.

## 6. Plain-Language Glossary

| Term | Meaning |
| :--- | :--- |
| Outbox | The tray of emails waiting to go out |
| Retry with backoff | Try again later, waiting longer each time |
| Idempotency key | The stamp number that stops the same email going out twice |
| Dead | Gave up after about two days of failures; kept so someone can look |
| DMARC | A public note telling Gmail how to treat emails pretending to be us |
