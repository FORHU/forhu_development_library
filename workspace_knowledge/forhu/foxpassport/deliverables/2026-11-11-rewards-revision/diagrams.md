---
title: Rewards Revision Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-11
created_by: rmValdez
updated_by: []
---

# Rewards Revision Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/2026-11-11-rewards-revision/diagrams.md`.
A visual, plain-language guide to the new rewards for product owners and team members. The rules are in the [rewards spec](../../requirements/xp-and-coins.md); the technical design is in [architecture.md](architecture.md); the work and its progress are in [deliverables.md](deliverables.md).

---

## 1. What Is This Feature in Plain English?

- **Real-World Analogy:** Think of a coffee shop loyalty card that becomes a discount. Guests collect **Tokens** for real bookings and visits, then trade them for money off their next booking. Hosts and providers (Foxers) don't collect Tokens for their work; they collect stars from guests, shown as **Paws**, and the best-rated rise up the leaderboard.
- **The Problem It Solves:** The old design had three overlapping scores (experience points, levels and ranks) that most people couldn't reach or explain, and the rank ladder couldn't be climbed in practice. It also rewarded hosts for things that are easy to game.
- **What Changes for the User:**
  - Guests see one simple balance, **Tokens**, where 5 Tokens = ₱1 off a booking. Tokens never expire, and a discount voucher they don't use gives its Tokens back.
  - Anyone can redeem a reward they can afford; nothing is locked behind a level.
  - Guests reach **milestones** (1, 5, 10, 25 and 50 bookings, for example) and weekly **challenges**, each paying Tokens once and earning a badge.
  - Hosts and providers are judged by **Paws**: their real star rating, always shown with the number of reviews, "Foxer since", completed bookings and a Verified mark.
  - Providers pick one or more **specialties** (photography, DJ, catering…) and can be found under each one.
  - Experience points, levels and ranks disappear from every screen.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
    Start(["👤 Guest books an event"]) --> Pay["💳 Pays for the booking"]
    Pay --> Pending["⏳ Tokens show as Pending"]
    Pending --> Attend["🎟️ Attends and is checked in"]
    Attend --> Earn["🪙 Tokens become spendable\n+ milestone / challenge progress"]
    Earn --> Store["🛍️ Opens the Rewards store"]
    Store --> Redeem["🎫 Trades Tokens for a voucher\n(e.g. 100 Tokens = ₱20 off)"]
    Redeem --> Use{"Uses it within 30 days?"}
    Use -->|Yes| Save(["🎯 Saves money on the next booking"])
    Use -->|No| Back(["↩️ The Tokens come back to the wallet"])

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;

    class Start,Pay,Attend user;
    class Pending,Earn,Store,Redeem,Use ui;
    class Save,Back success;
```

**What a Foxer sees:**

```mermaid
flowchart LR
    Host(["🦊 Foxer hosts or provides a service"]) --> Review["⭐ Guests who attended leave reviews"]
    Review --> Paws["🐾 Paws: average stars\n(\"New\" until 5 reviews)"]
    Paws --> Board["🏆 Foxer leaderboard\nTop rated · Most booked · Rising"]
    Board --> Found(["🔎 Easier to find by role, city and specialty"])

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;

    class Host,Review user;
    class Paws,Board ui;
    class Found success;
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart TD
    subgraph Client["🖥️ Front Door (Website and Phone App)"]
        Wallet["Wallet & Rewards store"]
        Board["Foxer leaderboard & Foxer card"]
        Passport["Passport: badges and stamps"]
    end

    subgraph SecurityGate["🛡️ Security & Privacy Guard"]
        Guard["Sign-in and permission check\n'Who is asking, and what may they do?'"]
    end

    subgraph FeatureBrain["🧠 The Rewards Engine (server)"]
        Rules["Reward rules\n(amounts and limits set by admins)"]
        Grant["Token giver\nthe ONLY place Tokens are created"]
        Budget["Budget check\n(Tokens can't cost more than the booking fee allows)"]
        Rank["Paws ranking\n(fair average: 1 review can't beat 80)"]
    end

    subgraph Storage["📚 Records"]
        Ledger["Token ledger\n(every entry kept; nothing edited)"]
        Reviews["Reviews & bookings"]
        Old["🔒 Old XP data\n(kept, hidden, unused)"]
    end

    Client --> Guard
    Guard --> Rules
    Rules --> Grant
    Grant --> Budget
    Budget --> Ledger
    Guard --> Rank
    Rank --> Reviews
    Grant -.->|NEVER READS OR WRITES| Old

    classDef browser fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef security fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef engine fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef storage fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px;
    classDef blocked fill:#f1f5f9,stroke:#94a3b8,stroke-dasharray: 5 5;

    class Client,Wallet,Board,Passport browser;
    class SecurityGate,Guard security;
    class FeatureBrain,Rules,Grant,Budget,Rank engine;
    class Ledger,Reviews storage;
    class Old blocked;
```

---

## 4. Privacy & Access Control (Why Tokens Are Safe)

```mermaid
flowchart TD
    Request["Someone wants Tokens to change"] --> Who{"Who is asking?"}
    Who -->|The system, after a real\npaid and attended booking| Rule{"Does a reward rule allow it,\nwithin its limits and budget?"}
    Who -->|A guest, a Foxer or an admin\nasking to add Tokens directly| Reject["❌ Not possible: there is no button,\nscreen or script that adds Tokens"]
    Rule -->|Yes| Add["✅ Tokens added and recorded"]
    Rule -->|No| Zero["➖ Nothing added"]
    Request2["Booking refunded, cancelled\nor marked as fraud"] --> Reverse["↩️ The system takes back\nthe Tokens that booking gave"]
    Admin["👑 Admin"] --> AdminCan["Can change the RULES\n(amounts, limits, milestones)\nand freeze an account for review"]
    AdminCan -.->|CANNOT| Balance["Edit anyone's balance"]

    classDef check fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef allow fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    classDef deny fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef blocked fill:#f1f5f9,stroke:#94a3b8,stroke-dasharray: 5 5;

    class Who,Rule check;
    class Add,Reverse,AdminCan allow;
    class Reject,Zero deny;
    class Balance blocked;
```

---

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Tokens** | The reward points guests collect, like stamps on a loyalty card. 5 Tokens = ₱1 off a booking. They never expire and can't be turned into cash or given to someone else. |
| **Pending Tokens** | Tokens that are promised but not yet spendable, like a gift card that activates after you show up. They unlock once the booking is attended. |
| **Voucher** | A discount code bought with Tokens. If it isn't used within 30 days, the Tokens come back. |
| **Paws** | A host's or provider's star rating, drawn as paws. Always shown with how many reviews it comes from, so one perfect review doesn't look better than eighty good ones. |
| **Milestone** | A goal that grows in steps (1, 5, 10, 25, 50 bookings). Each step pays Tokens once and upgrades a badge. |
| **Challenge** | A short goal with a deadline, such as "3 bookings this week". Pays Tokens each time it's met. |
| **Badge** | A collectable on your profile for reaching an achievement or milestone. |
| **Specialty** | What a provider offers (photography, DJ, catering…). A provider can have several and appears in search under each one. |
| **Foxer leaderboard** | The ranking of hosts and providers by Paws, bookings, or new and rising. The guests' leaderboard is retired. |
| **Budget rule** | The safety limit that keeps rewards affordable: the Tokens from one booking can never be worth more than part of the fee that booking paid. |
