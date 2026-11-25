---
title: Notification Links That 404 Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-24
created_by: Luwijiiiiiiii
updated_by: []
---

# Notification Links That 404 Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/diagrams.md`.
A plain-language guide for non-technical readers.

---

## 1. What Is This in Plain English?

- **Real-world analogy:** A notification is a note that says "your parcel arrived, see the front desk". The note gave the wrong room number, so people knocked on a door that does not exist.
- **The problem it solves:** Tapping "Booking confirmed" in the bell showed a "404, this page isn't on the map" screen instead of the booking.
- **What changes for the user:** Tapping a notification opens the booking, the partnership list, or nothing, and never a dead end. Old notifications start working too.

---

## 2. What the User Sees

```mermaid
flowchart LR
    Start(["Guest confirms a booking"]) --> Note["A notification arrives\n'Booking confirmed'"]
    Note --> Click["Guest taps it"]
    Click --> Before["Before: 404 screen"]
    Click --> After(["After: the booking page opens"])

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef bad fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef good fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    class Start,Note,Click user;
    class Before bad;
    class After good;
```

---

## 3. How the Pieces Fit

```mermaid
flowchart TD
    subgraph Server["Server (writes the note)"]
        Helper["One shared list of addresses\n(booking, partnerships)"]
    end
    subgraph Store["Notifications on file"]
        New["New notes: correct address"]
        Old["Old notes: wrong address"]
    end
    subgraph Web["Web app (reads the note)"]
        Fixer["Address fixer\nturns old wrong addresses into real ones"]
    end
    Helper --> New
    New --> Fixer
    Old --> Fixer
    Fixer --> Page["The right page opens"]

    classDef a fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef b fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px;
    classDef c fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    class Helper a;
    class New,Old b;
    class Fixer,Page c;
```

---

## 4. Privacy

The fix only changes which page opens. Each page still checks who you are before showing anything, so opening someone else's booking link still shows nothing.

---

## 5. Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Notification link** | The address a notification opens when you tap it. |
| **404** | The "no such page" screen. |
| **Redirect** | A sign that says "moved, go here instead" so old addresses still work. |
| **Stored notification** | A notification already saved before the fix; the web app corrects its address when you tap it. |
