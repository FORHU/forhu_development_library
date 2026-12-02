---
title: Guest Management Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-02
created_by: rmValdez
updated_by: []
---

# Guest Management: Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

- **Real-world analogy:** a birthday party where the host pays and sends invitation cards. Each guest answers the card, shows their own ticket at the door, and leaves with their own souvenir stamp in their passport.
- **The problem it solves:** today the host can add guests to a booking, and each guest gets a ticket code, but nobody tells the guests. They can't answer, and only the host gets a passport stamp.
- **What changes for people:**
  - Guests receive an invitation and accept or decline it.
  - The host sees who's coming.
  - Every guest who is checked in at the door gets a stamp of their own.

## 2. What People See

```mermaid
flowchart LR
  A(["Host books and pays\nfor the group"]) --> B["Host adds guests\nand sends invitations"]
  B --> C["Guest gets a notification\nor an email"]
  C --> D{"Guest answers"}
  D -->|Accept| E["Guest gets their own QR ticket"]
  D -->|Decline| F["Host sees 'declined'"]
  E --> G["Door staff scan the guest's QR"]
  G --> H(["Guest gets a passport stamp"])
  classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
  classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
  classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
  class A,D user;
  class B,C,E,F,G ui;
  class H success;
```

## 3. How the Pieces Fit Together

```mermaid
flowchart TD
  subgraph Apps["Website and phone app"]
    Host["Host's guest list"]
    Invite["Guest's invitation page"]
    Door["Door check-in"]
  end
  subgraph Guard["Who is allowed?"]
    Check["Only the host sends invitations.\nOnly the invited guest answers.\nOnly event staff check people in."]
  end
  subgraph Engine["FoxPassport"]
    Send["Sends invitations"]
    Answer["Records answers"]
    Stamp["Gives stamps"]
  end
  subgraph Data["Records"]
    Guests["Guest list and tickets"]
    Passports["Passports and stamps"]
  end
  Host --> Check --> Send --> Guests
  Invite --> Check --> Answer --> Guests
  Door --> Check --> Stamp --> Passports
```

## 4. Privacy: What a Guest Can and Can't See

```mermaid
flowchart TD
  Q["A guest opens their invitation"] --> S{"Is this their own invitation?"}
  S -->|No| X["Not found: nothing is shown"]
  S -->|Yes| Y["Shows: event, date, place,\nhost's name, their own ticket"]
  Y --> Z["Never shows: other guests' contacts,\nthe price, or the host's payment"]
```

## 5. Everyday Glossary

| Term | Meaning |
| :--- | :--- |
| Host (booker) | The Citizen who booked and paid for the group |
| Guest | Someone the host added to the booking |
| Invitation | The message telling a guest they're invited, with a link to answer |
| Ticket / QR | Each guest's own code, scanned at the door |
| Check-in | Door staff confirming a person actually came |
| Passport stamp | A permanent record in a Citizen's passport that they attended an experience at a Venue or Place |
| Decline | The guest says they're not coming; the host isn't refunded for that seat |
