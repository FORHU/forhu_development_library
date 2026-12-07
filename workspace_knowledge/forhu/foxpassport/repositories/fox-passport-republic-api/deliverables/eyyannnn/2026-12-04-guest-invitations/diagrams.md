---
title: Guest invitations (api#569) Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Guest invitations (api#569) Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

Like a wedding RSVP card. When the person who booked closes their guest list, every guest gets an invitation with a private link. The guest opens it, sees what, when and where (roughly), and says yes or no. The person who booked sees who answered. Each link works for one guest only, stops working when the event starts, and can be replaced if it gets lost.

Today guests are added silently and never hear about it.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Booker adds guests] --> B[Booker closes the guest list]
  B --> C{Guest has a FoxPassport account?}
  C -- yes --> D[Notification in the app]
  C -- no --> E[Email with a link, coming in api#570]
  D --> F[Guest opens the invitation]
  E --> F
  F --> G{Accept or decline}
  G -- accept --> H[Sees the address, booker is told]
  G -- decline --> I[Booker is told, nothing is refunded]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  App[Phone or web] --> Gate[Link check]
  Gate --> Engine[Invitation rules]
  Engine --> Shelf[(Guest list)]
  Engine --> Bell[Notifications]
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  L[Someone opens a link] --> V{Link real, not replaced, event not started, guest not removed?}
  V -- no --> X[Invitation not found]
  V -- yes --> S[Shows event, date, city, booker's first name]
  S --> Q{Guest accepted?}
  Q -- no --> H[Address of a private place stays hidden]
  Q -- yes --> A[Address shown]
```

Other guests, phone numbers and payments are never shown on an invitation.

## 5. Plain-Language Glossary

| Term | Meaning |
| :--- | :--- |
| Invitation link | A private web address that works for one guest only |
| Token | The secret part of that link; we keep only a scrambled copy |
| Lock / close the list | The booker says the guest list is final; invitations go out then |
| Resend | Sends a new link; the old one stops working |
| Cancelled | The booker took the guest off after inviting them |
