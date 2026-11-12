---
title: Provider Rollout Close-out and Outdoor Games Plan Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-12
created_by: rmValdez
updated_by: []
---

# Provider Rollout Close-out and Outdoor Games Plan Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/diagrams.md`.
For the owner and the team: what the Outdoor Games are, in plain words.

---

## 1. What Is This Feature in Plain English?

- **Real-world analogy:** a park run with a stopwatch, plus a treasure hunt, inside the FoxPassport app.
- **The problem it solves:** FoxPassport rewards booking and attending events. There's no reason yet to open the app on a walk or a run at a place like Camp John Hay.
- **What changes for the user:**
  - A citizen can run a trail and see their time on a leaderboard.
  - They can set up a run that only their friends see.
  - They can hunt foxes hidden around a place to complete a collection.
  - Each game gives badges and Passport stamps.

## 2. Visual User Journey

```mermaid
flowchart LR
  A(["Citizen at Camp John Hay"]) --> B["Opens Outdoor Games"]
  B --> C{"What to do?"}
  C -->|Trail run| D["Tap Start at the Yellow Trail start"]
  D --> E["Run; app records checkpoints"]
  E --> F(["Time, personal best, place on the board, stamp"])
  C -->|Group run| G["Create run: trail, time, Friends only"]
  G --> H["Friends join and run together"]
  H --> I(["Group results"])
  C -->|Fox Finder| J["Map shows a fox nearby"]
  J --> K["Walk to it; tap Catch or scan QR"]
  K --> L(["Collection 7 of 10; all found = badge"])
```

## 3. How The Pieces Fit Together

```mermaid
flowchart TD
  Phone["Phone app\nmap, GPS, QR"] --> Check["Server check\n'Is this person really there, at a real speed?'"]
  Check --> Games["Games\ntrail runs, group runs, Fox Finder"]
  Games --> Rewards["Badges and Passport stamps"]
  Games --> Boards["Leaderboards and personal bests"]
  Admin["Admin website\nset up trails and foxes"] --> Games
```

## 4. Privacy & Fair Play

```mermaid
flowchart TD
  R["Phone sends a location"] --> Q1{"Inside the spot's area?"}
  Q1 -->|No| X["Not counted"]
  Q1 -->|Yes| Q2{"Realistic speed and no fake-GPS flag?"}
  Q2 -->|No| X
  Q2 -->|Yes| OK["Counted"]
  OK --> S["Only the times and checkpoints are kept;\nnobody else sees your route"]
  OK --> V{"Friends-only run?"}
  V -->|Yes| G["Results stay in the group"]
  V -->|No| P["Results can go on the public board"]
```

## 5. Everyday Glossary

| Term | Meaning |
|---|---|
| Provider | The one role for former Gear, Talent and Performer Foxers |
| Trail run | Running a set trail while the app times you from start to finish |
| Checkpoint | A point on the trail you must pass, so nobody takes a shortcut |
| Group run | A run a citizen creates; they choose who can see and join it |
| Friends only | Visible only to people who follow each other |
| Fox Finder | A hunt for virtual foxes hidden at real places |
| Presence check | The server confirming you're really at a spot |
| Prototype | A test version on one phone, to try the idea before building it properly |
| Badge / stamp | Rewards in your Passport. These games don't pay Tokens unless the owner decides they should |
