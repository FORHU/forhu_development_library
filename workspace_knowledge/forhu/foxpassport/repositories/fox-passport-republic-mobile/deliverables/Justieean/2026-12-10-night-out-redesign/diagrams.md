---
title: Night out redesign (mobile) — diagrams and plain-language guide
status: active
updated: 2026-12-10
created_by: Justieean
updated_by: []
---

# Night out redesign: diagrams and plain-language guide

## In plain English

The FoxPassport phone app is getting a new look. The old look was dark with lime green; the new one, called "Night out", is light with coral red. The bottom bar becomes a floating strip of five icons. Each tab changes too:

- Home becomes a wall of short videos.
- Republic is a feed of posts, without the separate reels view.
- Bookings shows directions to the venue.
- Messages is a cleaner inbox.
- Passport looks like a social profile.

The work ships in 22 small steps. Each step is reviewed on its own before it is accepted, so nothing breaks all at once.

## Order of the steps

```mermaid
flowchart TD
  M0a[Colours and fonts] --> M0b[Shared building blocks]
  M0a --> M1[New bottom bar]
  M0b --> Home[Home: video grid, search, map]
  M1 --> Home
  Home --> Video[Video player]
  M0b --> Comments[Comments and share]
  Video --> Republic[Republic feed]
  Comments --> Republic
  M0b --> Join[Join an event]
  M0b --> Bookings[Bookings and directions]
  M0b --> Messages[Messages]
  M0b --> Passport[Passport profile]
  M1 --> Passport
  Passport --> Roles[Foxer profiles and switch space]
```

## What a user sees

```mermaid
flowchart LR
  H[Home: video grid] -->|tap a video| P[Player]
  P -->|I'm in| J[Join and pay]
  J --> T[Ticket]
  T --> B[Bookings]
  B -->|Get directions| D[Map route]
  D --> A[You're here: show pass]
```

## Glossary

| Term | Meaning |
|---|---|
| Token (design) | A named colour, size or shadow used everywhere, so the whole app changes in one place |
| Tokens (rewards) | The reward points users collect. Not the same thing as design tokens |
| Worktree | A separate working copy of the code, so two steps can be built at once without tripping over each other |
| Milestone / PR | One reviewed step of the redesign |
| Space | The mode a Foxer works in (venue, event, provider), with its own screens |
