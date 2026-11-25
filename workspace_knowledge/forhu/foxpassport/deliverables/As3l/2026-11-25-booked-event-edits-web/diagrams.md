---
title: Booked-event decline, conflicts and edits on web (app#318) Diagrams & Guide
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Diagrams and plain-language guide

## In plain words

A citizen books a package event. Sometimes one of the event's Suppliers (a venue's Mayor, or a Provider such as the gear or a performer) can't make it after all. On the website they can now say "I can't do this booking". The event's host is told straight away which event is affected and who dropped out. The host can then pick a similar replacement or suggest a new date. The citizen sees the suggestion, with any change in price, and says yes or no. Nothing changes until the citizen agrees.

## What people see

```mermaid
flowchart TD
  A[Supplier opens Marketplace Requests] --> B[Clicks Decline: busy or other reason]
  B --> C[Host gets a notification and a red marker on the event]
  C --> D{Host chooses}
  D -->|Find a replacement| E[Picks a similar listing and sees the new price]
  D -->|Change date| F[Picks a new date and sees who is free]
  E --> G[Citizen is told, and a message appears in the event chat]
  F --> G
  G --> H{Citizen answers on their booking page}
  H -->|Accept| I[Change applied; pays or is refunded any difference]
  H -->|Decline| J[Host is told and can try again]
```

## How the pieces connect

```mermaid
flowchart LR
  Web[Website pages] --> Gate[Sign-in check through the web proxy]
  Gate --> API[Booking API]
  API --> DB[(Bookings, Supplier lines, proposals)]
  API --> N[Notifications and event chat]
```

## Who can do what

```mermaid
flowchart TD
  R[Request] --> Q{Who is asking?}
  Q -->|The Supplier on that line| D[May decline while unpaid]
  Q -->|The event's host| P[May propose a swap or new date, or withdraw]
  Q -->|The citizen who booked| A[May accept or decline the proposal]
  Q -->|Anyone else| X[Refused]
```

## Glossary

| Term | Meaning |
|---|---|
| Supplier | A Mayor (venue) or Provider (gear, service, talent) in a package |
| Booked event | A package a citizen has booked |
| Conflict | A Supplier declined, blocked the day, or paused their listing |
| Proposal | The host's suggested fix (new Supplier or new date) waiting for the citizen |
| Partner | A Supplier already working with the host, booked without asking again |
| Replace-by | The deadline for the host to fix it, after which the citizen can cancel for a full refund |
