---
title: Profile Republic Activity interactions Visual Diagrams & Plain-Language Guide
status: completed
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Profile Republic Activity interactions Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/diagrams.md`.
A plain-language guide to [api#427](https://github.com/FORHU/fox-passport-republic-api/issues/427).

---

## 1. What Is This Feature in Plain English?

- **Real-world analogy:** A profile used to be like a noticeboard behind glass: you could see how many people liked a post, but to join in you had to walk over to the main board (the feed). Now the glass is gone.
- **The problem it solves:** People browsing someone's profile had to leave it to react or comment.
- **What changes for the user:**
  - Under each post on a profile, the reaction button and the comment button now work.
  - Comments open right under the post, with replies, and each comment can get the same six reactions as a post (👍 ❤️ 😂 😮 😢 😠).
  - After reacting, the button simply shows your emoji, without the faded coloured box around it.
  - Posts meant only for followers, or only for the author, no longer appear to everyone on the profile.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
    Start(["👤 Opens someone's profile"]) --> Tab["📋 Republic Activity tab"]
    Tab --> React["👍 Hovers or long-presses\nthe reaction button"]
    React --> Picked["😂 Picks an emoji\n(button now shows 😂)"]
    Tab --> Open["💬 Taps the comment button"]
    Open --> Thread["Comments open under the post"]
    Thread --> Write["✍️ Writes a comment or reply"]
    Thread --> ReactC["❤️ Reacts to a comment"]
    Picked --> Same(["🎯 Same numbers show\nin the main feed"])
    Write --> Same
    ReactC --> Same

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    class Start,React,Open,Write,ReactC user;
    class Tab,Picked,Thread ui;
    class Same success;
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart TD
    subgraph Client["🖥️ Website"]
        Profile["Profile page\n(posts, reaction & comment buttons)"]
        Feed["Main feed"]
        Memory["Shared counter memory\n(keeps profile and feed in step)"]
        Profile <--> Memory
        Feed <--> Memory
    end

    subgraph Guard["🛡️ Who are you, and may you see this post?"]
        Check["Session + post visibility check"]
    end

    subgraph Engine["🧠 Server"]
        Posts["Profile posts for this viewer"]
        Reactions["Reactions on posts and comments"]
        Comments["Comments and replies"]
    end

    DB[("📚 Database")]

    Profile --> Check
    Feed --> Check
    Check --> Posts & Reactions & Comments
    Posts & Reactions & Comments --> DB
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
    Q["A post on a profile"] --> V{"Who may see it?"}
    V -->|Public| All["✅ Everyone"]
    V -->|Followers| F{"Does the viewer follow the author\n(accepted)?"}
    F -->|Yes| Show["✅ Shown"]
    F -->|No| Hide["🔒 Hidden from the profile and the count"]
    V -->|Only me| A{"Is the viewer the author?"}
    A -->|Yes| Show
    A -->|No| Hide
    Show --> Act{"Signed in?"}
    Act -->|Yes| Can["Can react and comment"]
    Act -->|No| Sign["Asked to sign in first"]

    classDef allow fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    classDef deny fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef check fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    class All,Show,Can allow;
    class Hide,Sign deny;
    class V,F,A,Act check;
```

---

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Republic Activity** | The list of someone's posts on their profile page. |
| **Reaction** | One of six emojis you can put on a post or comment; you can have one at a time and swap it. |
| **Reply** | An answer to a comment. Replies go one level deep, like Facebook. |
| **Post visibility** | The author's choice of who sees a post: everyone, followers, or only themselves. |
| **Shared counter memory** | The website remembers the latest counts so the profile and the feed never disagree while you browse. |
