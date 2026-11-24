---
title: Republic post action counts, view count, single-image fill — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Republic post action counts, view count, single-image fill — diagrams

## Plain-language summary
Every button under a post will show how many people used it: likes, comments, shares, sends and reposts. Each post will also show how many people have seen it.

- **Views:** a view counts when someone who is logged in has the post on screen for about a second. Each person counts once, and authors don't count their own views.
- **Images:** tall, narrow photos no longer leave empty grey bars on the sides. A soft blurred copy of the photo fills the space.

## User journey
```mermaid
flowchart LR
  A[Scroll the feed] --> B{Post on screen for 1 s?}
  B -- yes, first time --> C[View counted]
  B -- no / already seen --> D[Nothing changes]
  A --> E[Tap Share, Send or Repost]
  E --> F[Number next to the button goes up straight away]
```

## How the parts connect
```mermaid
flowchart LR
  App[Post card in the browser] -->|"seen these posts"| Gate[Login check]
  Gate --> Engine[Feed server]
  Engine --> Views[(Who saw what: one row per person per post)]
  Engine --> Counts[(Post totals)]
  Counts --> App
```

## Privacy
```mermaid
flowchart TD
  R[Seen-posts request] --> L{Logged in?}
  L -- no --> X[Ignored]
  L -- yes --> V{Can this person see the post, and are they someone other than its author?}
  V -- no --> X
  V -- yes --> S[Counted once]
```
Only totals are shown. Nobody can see who viewed a post.

## Glossary
| Term | Plain meaning |
|---|---|
| Share | Copy link or post to Facebook |
| Send | Sent to someone in Messages |
| Repost | Shared onto your own Republic feed |
| View | A logged-in person, other than the author, had the post on screen for about a second |
| 1.2k | About 1,200 |
