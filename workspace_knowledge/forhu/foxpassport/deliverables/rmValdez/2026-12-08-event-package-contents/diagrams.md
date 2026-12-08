---
title: Event Package Contents Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Event Package Contents Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

On an event's page, Citizens now see a clear list of what they're getting: who organises it, where it is, and each service and item (photographer, sound system, decorations), with who provides each one and which are optional extras.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Open an event] --> B[What's in this package] --> C[See who runs it, where, and every service and item]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

The server now sends each item's provider name with the package; the page turns the package into labelled lines.

## 4. Privacy & Access Control (Why Data Is Safe)

Only providers' names and usernames are shown, as on their public profiles; never contact details.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Event Foxer | The person who plans the package and runs the event |
| Provider | Someone who supplies a service or gear in the package |
| Optional add-on | Part of the package the Citizen can leave out |
