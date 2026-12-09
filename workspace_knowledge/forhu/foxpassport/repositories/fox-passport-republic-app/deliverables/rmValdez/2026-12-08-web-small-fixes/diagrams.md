---
title: Web Small Fixes (app#482, app#470) Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Web Small Fixes (app#482, app#470) Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

- **Admin roles:** after giving someone a role, an admin can change it again right away; before, the button stayed greyed out until the page was reloaded.
- **Guest count:** when someone types a big guest number, the box widens so the whole number shows.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Admin adds Venue Foxer] --> B[Apply roles] --> C[Saved]
  C --> D[Admin removes it] --> E[Apply roles works]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

Only the two screens change; nothing on the server.

## 4. Privacy & Access Control (Why Data Is Safe)

Who may change roles is still decided and recorded by the server.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Role | What someone can do on FoxPassport (e.g., Venue Foxer) |
| Apply | The second click that actually saves a role change |
