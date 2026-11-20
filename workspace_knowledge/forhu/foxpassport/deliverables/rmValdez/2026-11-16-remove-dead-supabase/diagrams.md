---
title: Remove dead Supabase code Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: rmValdez
updated_by: []
---

# Remove dead Supabase code Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

Housekeeping. The website once planned to use an outside database service called Supabase. It switched to FoxPassport's own server long ago, but the old connection code was never deleted. This removes it. Nobody using the website will notice any difference.

## 2. Visual User Journey (What The User Sees & Experiences)

Nothing changes for users: every page, sign-in, booking and payment works as before.

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  W[Website] --> A[FoxPassport server]
  W -. old, unused .-> S[Supabase code]
  S:::gone
  classDef gone stroke-dasharray: 5 5,opacity:0.5
```

After this change only the solid line is left.

## 4. Privacy & Access Control (Why Data Is Safe)

The removed code was never called, so no data went through it. Removing it means one less unused outside service connection in the website.

## 5. Plain-Language Glossary

- **Supabase:** an outside database service the website no longer uses.
- **Dead code:** code that is still in the project but never runs.
