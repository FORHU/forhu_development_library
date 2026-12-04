---
title: Landing Page Redesign Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Landing Page Redesign Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

The front page of FoxPassport is getting a new layout. Today it shows a spinning globe and then a set of "drawings" of an event. The new page keeps the globe but then answers, in order, the questions a first-time visitor has: *what can I book, where, how much, how does it work, can I trust it, how do I start?*

Event businesses (venues, caterers, sound crews, planners) get their own page, **For businesses**, that explains how they get booked and sends them to the right application.

The design we started from was written for the Philippines. FoxPassport is launching worldwide, so the page shows real cities, prices and events from wherever they are listed, not a fixed list of Philippine cities, pesos or local payment apps.

---

## 2. Visual User Journey

```mermaid
flowchart TD
  A[Visitor opens foxpassport.com] --> B{Signed in?}
  B -->|Yes| C[Goes straight into the app]
  B -->|No| D[Globe tour + Your whole event. One booking.]
  D --> E[Searches: what, where, when]
  D --> F[Scrolls: occasions, cities, featured packages]
  F --> G[How it works + what's in every package]
  G --> H[Why trust us + questions answered]
  H --> I[Find a package]
  E --> I
  I --> J[Package page: book, sign up only now]
  D --> K[Runs a venue, catering or sound business?]
  K --> L[For businesses page]
  L --> M[Picks a role: Event, Venue or Provider Foxer]
  M --> N[Application]
```

---

## 3. High-Level System Architecture

```mermaid
flowchart LR
  V[Visitor's browser] --> W[FoxPassport website]
  W -->|asks for live events, venues, Foxer count| API[FoxPassport server]
  API --> DB[(Listings database)]
  W --> Map[World map service]
  W --> Home[Front page sections]
  W --> Biz[For businesses page]
```

Nothing new is stored and no new server work is needed: the page reads the same live lists the front page already uses.

---

## 4. Privacy & Access Control

```mermaid
flowchart TD
  A[Someone opens the front page] --> B{Signed in?}
  B -->|Yes| C[Sent to their own dashboard; front page not shown]
  B -->|No| D[Sees only public listings: events, venues, counts]
  D --> E[Nothing personal is shown or collected]
  E --> F[Account needed only when they book]
```

---

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Landing page | The front page people see before they sign in |
| Package | A whole event you can book at once: venue, food, sound, lights, crew |
| Event Foxer | The planner who puts a package together |
| Venue Foxer / Provider Foxer | Businesses that supply the room, or the gear, food and talent |
| Five zones | The parts of every event: room, stage, bar and kitchen, sound and lights, door |
| Live data | Numbers and places taken from real listings at the moment the page loads |
| Hidden until confirmed | A part of the page we've built but won't show until the business confirms the facts in it |
