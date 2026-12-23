---
title: Event group chat with Foxer admins — diagrams and plain-language guide
status: active
updated: 2026-12-23
created_by: Justieean
updated_by: []
---

# Event group chat with Foxer admins — diagrams

## Plain-English summary

When you book an event, a group chat for it appears. Everyone going joins it: you, people who joined your public event, and friends who accepted your invite to a private one. The people running the event join too: the organizer, their team, the venue and the suppliers.

Guests talk with voice notes. The event people can also type and send photos, and they keep order: they can pin an announcement, take a note down, remove someone, or let only themselves talk for a while. When the event ends, the chat goes away.

## User journey

```mermaid
flowchart TD
  A[Citizen books an event] --> B{Booking confirmed?}
  B -- no --> A
  B -- yes --> C[Group chat appears: booker + Foxers]
  C --> D{Event public?}
  D -- yes --> E[Citizens who join the public list are added]
  D -- no --> F[Invited friends get an app notice and an email]
  F --> G{Accepted?}
  G -- yes --> H[Added to the chat]
  G -- no --> I[Not in the chat]
  E --> J[Guests send voice; Foxers send text, photos, voice]
  H --> J
  J --> K[Event ends or is cancelled: chat closes]
```

## System overview

```mermaid
flowchart LR
  Phone[Mobile app] -->|messages| API[FoxPassport API]
  API --> Rules[Who is in, who may type]
  Rules --> Shelf[(Bookings, guests, team, suppliers)]
  Clock[Every-minute check] --> Rules
```

## Who may do what

```mermaid
flowchart TD
  M[Someone sends a message] --> R{Their role in this chat}
  R -- Foxer: owner or admin --> OK[Text, photo or voice allowed]
  R -- Citizen --> Mute{Chat muted?}
  Mute -- yes --> No[Refused: only admins can send]
  Mute -- no --> V{Is it a voice note?}
  V -- yes --> OK2[Allowed]
  V -- no --> No2[Refused: voice only]
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Owner | The event's organizer; runs the chat. |
| Admin | Another Foxer on the event: team organizer, venue owner, supplier. |
| Member | A citizen going to the event. |
| Mute ("only admins can send") | A quiet mode where only the event people can post. |
| Removed | Taken out of the chat by an admin; still on the guest list. |
| Sweep | A check every minute that keeps each chat's members right. |
