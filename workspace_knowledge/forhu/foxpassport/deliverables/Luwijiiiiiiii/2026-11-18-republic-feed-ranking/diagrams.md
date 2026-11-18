---
title: Republic feed ranking and refresh (app#308) — Diagrams and plain-language guide
status: active
updated: 2026-11-18
created_by: Luwijiiiiiiii
updated_by: []
---

# Republic feed ranking and refresh (app#308) Visual Diagrams & Plain-Language Guide

Technical design: [architecture.md](architecture.md).

## 1. What Is This Feature in Plain English?

- **Real-world analogy:** think of a radio station. Most of the time it plays the newest hits, but every few songs it slips in an older favourite. It never plays the same playlist twice in a row. A song that hasn't been played for a while gets a little more likely to come on each day, so nothing is forgotten forever.
- **Where:** the Republic feed on the website and in the phone app.
- **The problem it solves:** today the Republic feed looks identical every time you open it. The same Featured post is always on top, followed by the same posts in the same order. Older posts eventually disappear for good.
- **What changes for the user:**
  - **For you**, the new default, shows fresh posts first, with a different mix each time you open or refresh it.
  - Every fourth post is an older one, marked **From earlier**.
  - The Featured spot rotates.
  - When someone posts while you're reading, a **New posts** button appears. Tap it to see the new posts.
  - **Recent** still shows everything newest-first.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Open the Republic feed] --> B[For you: Featured post, then a fresh mix<br/>every 4th post is From earlier]
  B --> C{What do you do?}
  C -->|Scroll| D[More posts load<br/>no repeats, nothing skipped]
  D --> C
  C -->|Refresh| E[A new mix of posts]
  E --> C
  C -->|Someone posts meanwhile| F[New posts button appears<br/>the page does not jump]
  F -->|Tap it| G[Back to the top<br/>the new posts are first]
  G --> C
  C -->|Pick Recent| H[Everything newest-first, no mixing]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  App[Website or phone app feed] -->|Give me my feed| Server[FoxPassport server]
  Server --> New[Shelf of the newest 400 posts]
  Server --> Old[Shelf of older posts]
  New -->|Fresher and more liked posts<br/>are more likely to come first| Mix[The mixer:<br/>3 new, 1 older, repeat]
  Old -->|Liked posts and long-unseen posts<br/>are more likely to be picked| Mix
  Mix -->|One page at a time| App
  Server -.->|Someone just posted| Bell[New posts button]
  Bell -.-> App
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  P[A post] --> Q{Who may see it?}
  Q -->|Public| Y[Can appear in anyone's feed]
  Q -->|Followers only| R{Does the viewer follow the author?}
  R -->|Yes| Y
  R -->|No| N[Never appears, not in the new mix,<br/>the older shelf, or the New posts count]
  Q -->|Hidden by the viewer| N
  Y --> S[The New posts alert is only sent<br/>for public posts, and says nothing about them]
```

The new mixing uses exactly the same "who may see this" rules as today. It only changes the order, never who can see what.

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **For you** | The new default feed: fresh posts first, a different mix every time. |
| **Recent** | The plain list, newest post first, with no mixing. |
| **From earlier** | A label on an older post the feed brought back, so you know why you're seeing it. |
| **Seed** | A random number picked each time you open or refresh the feed. It decides the shuffle, like shuffling a deck once and dealing from it while you scroll. |
| **Half-life** | A post loses half its pull every 24 hours, so new posts naturally rise to the top. |
| **Boost for unseen posts** | Each day an older post goes unshown, its chance grows by 25%, up to 10 times its normal chance. Once it's shown, the boost starts over. |
| **New posts button** | Appears when someone posts while you're reading. Nothing moves until you tap it. |
