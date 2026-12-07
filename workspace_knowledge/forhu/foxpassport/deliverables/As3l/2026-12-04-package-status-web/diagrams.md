---
title: Event Foxer package status on the web Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Event Foxer package status on the web Visual Diagrams & Plain-Language Guide

## 1. In plain English

An Event Foxer builds a package from venues, gear and services that belong to other people (Suppliers). Each Supplier has 3 days to say yes or no. The website now shows, for each package, who has said yes, who is still deciding and how long they have, and who said no and why. When everyone needed has said yes, the Event Foxer sends it to the admin, and once the admin approves it goes live.

Packages that are still being built are now private: only their creator, the admins and the Suppliers on them can open them. A Supplier's reason for saying no is seen only by the creator and the admins.

## 2. A package's way to guests

```mermaid
flowchart LR
  B[Building: Suppliers asked] --> A{Every required Supplier said yes?}
  A -->|no: someone declined or didn't answer| S[Swap or remove them in the builder]
  S --> B
  A -->|yes| R[Ready: Send for review]
  R --> V[Admin review]
  V -->|approved| L[Live]
  V -->|rejected| X[Rejected, with the admin's reason]
```

## 3. Who can open a package

```mermaid
flowchart TD
  Q[Someone opens a package] --> P{Is it live?}
  P -->|yes| OK[They see it, without Suppliers' reasons]
  P -->|no| W{Creator, admin, or a Supplier on it?}
  W -->|yes| OK2[They see it]
  W -->|no| NF[Not found]
```

## 4. Glossary

| Term | Meaning |
|---|---|
| Package | An event template: a venue plus gear and services, built by an Event Foxer. |
| Supplier | The owner of a venue, gear or service on the package. |
| Required / optional | A required line must be accepted before the package can be sent. An optional line isn't needed to publish. |
| Expired | The Supplier didn't answer within 3 days. |
