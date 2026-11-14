---
title: Admin Audit Log (MA-10, MA-11) Visual Diagrams & Plain-Language Guide
status: completed
updated: 2026-11-13
created_by: rmValdez
updated_by: [rmValdez]
---

# Admin Audit Log Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-12-platform-audit-logging/diagrams.md`.

---

## 1. What Is This Feature in Plain English?

- **Real-world analogy:** A logbook at the front desk. Every time a staff member invites someone, changes a fee, or approves or rejects a payout, a line is written: who, what, which record, when, and what changed.
- **The problem it solves:** Today, if a fee changes or a payout is rejected, there is no easy way to see who did it or what the old value was.
- **What changes:** Admins get an "Audit Log" page where they can filter by staff member, type of action and date.

---

## 2. User Journey

```mermaid
flowchart LR
  A["Admin asks: who changed this?"] --> B["Opens Audit Log in the admin menu"]
  B --> C["Filters by staff member, action, date"]
  C --> D["Sees who, what, when, before and after"]
```

---

## 3. How The Pieces Fit Together

```mermaid
flowchart TD
  Action["Staff action: invite, role change, fee change, payout decision"] --> Log["Logbook entry written"]
  Log --> Store[("Audit log table - entries are never edited or deleted")]
  Page["Audit Log page (web)"] --> Gate{"Is the user an admin?"}
  Gate -->|"No"| Deny["Access denied"]
  Gate -->|"Yes"| Store
```

---

## 4. Everyday Glossary

| Term | Meaning |
| :--- | :--- |
| Audit log | The logbook of important staff actions. |
| Actor / staff member | The person who did the action. |
| Target | The record that was changed (an invite, a fee setting, a payout). |
| Before / after | The old value and the new value. |
