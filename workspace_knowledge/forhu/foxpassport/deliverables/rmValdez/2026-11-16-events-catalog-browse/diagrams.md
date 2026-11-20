---
title: Events catalog reads packages Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: rmValdez
updated_by: []
---

# Events catalog reads packages Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

The Events list in the phone app was always empty. The app asked the server for a list the server doesn't have, like asking a shop for a shelf that was never built. The website asks for the event packages the team publishes, so it shows events. After this fix the phone asks for the same packages as the website, and the Events list fills up.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Open the app] --> B[Home or Search: Events]
  B --> C[See published event packages]
  C --> D[Tap a package]
  D --> E[Package page: what it includes and the price]
  C --> F[Tap the heart]
  F --> G[Saved to favourites]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  Phone[Phone app] -->|Show me the event packages| Server[FoxPassport server]
  Web[Website] -->|Show me the event packages| Server
  Server --> Shelf[(Published packages)]
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  Q[Anyone asks for packages] --> P{Is the package published?}
  P -->|Yes| Show[Listed]
  P -->|No| Hide[Not listed]
  Save[Save a favourite] --> S{Signed in?}
  S -->|Yes| OK[Saved to your account]
  S -->|No| Login[Asked to sign in]
```

## 5. Plain-Language Glossary

| Term | Meaning |
| --- | --- |
| Package (event template) | A ready-made event the team publishes, such as a party with a venue and services included. |
| Booked event | An event someone has already booked for a date. This fix doesn't list these. |
| Browse | The server's public list that anyone can see without signing in. |
| Favourite | A package you saved to find again later. |
