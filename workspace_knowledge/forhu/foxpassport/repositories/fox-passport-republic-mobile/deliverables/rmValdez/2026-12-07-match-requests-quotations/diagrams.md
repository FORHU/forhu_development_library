---
title: Match Requests with Venue, Place and Quotations on Mobile Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-07
created_by: rmValdez
updated_by: []
---

# Match Requests with Venue, Place and Quotations on Mobile Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

In the phone app, a guest asks an event organiser (an Event Foxer) to run their event: one of the organiser's packages, at one of the organiser's venues, or the guest's own idea at a place the guest saved. Nothing is charged when asking. The organiser says yes or no; for a venue or own idea they send a price list (a quotation). The guest pays only after agreeing. Everyone involved sees the same request page.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Guest opens an organiser's profile] --> B[Chooses a package, a venue, or own idea at a saved place]
  B --> C[Picks the day and guests, sends]
  C --> D{Venue owner must agree?}
  D -- yes --> E[Venue owner says yes or no]
  D -- no --> F[Organiser says yes or no]
  E --> F
  F --> G{Package?}
  G -- yes --> I[Guest pays]
  G -- no --> H[Organiser sends a price list]
  H --> J{Guest agrees?}
  J -- yes --> I
  J -- no --> H
  I --> K[Booked]
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  P[Phone app] --> S[FoxPassport server]
  P --> C[Card payment screen]
  C --> S
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  R[Request page] --> Q{Is this person on the request?}
  Q -- no --> N[Server shows nothing]
  Q -- yes --> Y[Sees it, with only the buttons their role allows]
  A[Saved place] --> B[Only its name and city are shown until booked]
```

---

## 5. Plain-Language Glossary

| Term | Meaning |
| :--- | :--- |
| Match request | Asking an organiser to run your event |
| Event Foxer | An event organiser on FoxPassport |
| Mayor | The owner of the venue, who agrees to the event there |
| Place | A spot the guest saved, like a garden or a house |
| Quotation | The organiser's price list for the request |
