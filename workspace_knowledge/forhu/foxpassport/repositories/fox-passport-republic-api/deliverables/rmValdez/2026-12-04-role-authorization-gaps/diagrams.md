---
title: Role authorization gaps (api#608) Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Role authorization gaps (api#608) Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

Three doors were open that shouldn't be. Anyone could make themselves an event host with one hidden request. A supplier could become an event coordinator, who sees guest lists and sales, just by collecting a few good reviews, skipping the background check. And anyone could send or receive a match request. This change closes all three, and lets admins note why they changed someone's role.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Someone wants to host events] --> B[Applies as Event Foxer] --> C{Admin approves?}
  C -->|Yes| D[Event Foxer]
  C -->|No| E[Stays a Citizen]
  F[Supplier wants to coordinate events] --> G[Applies with a background clearance] --> H{Approved?}
  H -->|Yes| I[Event Coordinator: can be appointed]
  H -->|No| J[Provider only]
  K[Citizen] --> L[Sends a match request] --> M[Only to an Event Foxer]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  App[Website / phone app] --> API[FoxPassport server: checks who you are and what you're approved for]
  API --> DB[(Accounts, approved applications, clearances)]
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  A[Asked to coordinate an event] --> B{Provider?}
  B -->|No| X[Refused]
  B -->|Yes| C{Approved application with background clearance?}
  C -->|No| X
  C -->|Yes| OK[Can be appointed: sees guests and sales for that event only]
```

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Event Foxer | Someone approved to host events and receive match requests |
| Event Coordinator | A supplier approved, with a background check, to help run a specific event |
| Background clearance | The police/NBI clearance a coordinator uploads, checked by an admin |
| Match request | A Citizen asking an Event Foxer for an experience |
| Admin reason | A short note an admin writes when changing someone's role, kept in the audit log |
