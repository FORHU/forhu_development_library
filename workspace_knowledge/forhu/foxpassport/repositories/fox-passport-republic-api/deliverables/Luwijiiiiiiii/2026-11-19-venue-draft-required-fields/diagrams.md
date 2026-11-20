---
title: Venue draft with only a name (api#365) — diagrams and plain-language guide
status: active
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
---

# Venue drafts — plain-language guide

## Summary

A Mayor building a venue page could press **Save Draft**, but the draft was always refused unless every box was filled, including photos. They lost what they had typed. Now a draft only needs the venue's name. The rest can be filled in over several visits. When the Mayor sends the venue for review, everything is checked: description, type, capacity, city, country, street address and at least one photo.

## What the Mayor experiences

```mermaid
flowchart TD
  A[Mayor types a venue name] --> B[Save Draft]
  B --> C[Draft saved, even if the rest is empty]
  C --> D[Comes back later, fills in more]
  D --> E{Send for review}
  E -- Something missing --> F[Told exactly what to add, e.g. a photo]
  F --> D
  E -- Complete --> G[Waiting for admin review]
```

## How the pieces connect

```mermaid
flowchart LR
  Studio[Venue Studio] --> Check[Server form check]
  Check -- draft --> Save[Saved with blanks]
  Check -- for review --> Full[Full check: details, address, photo, area]
  Full --> Queue[Admin review queue]
```

## Safety

```mermaid
flowchart TD
  V[Venue] --> Q{Is it a draft?}
  Q -- Yes --> P[Kept out of the main venue list]
  Q -- No --> R{Complete?}
  R -- No --> X[Refused, nothing goes to review]
  R -- Yes --> Y[Admin review, then public]
```

Drafts are kept out of the main venue list and can never reach the review queue half-filled. (A venue list filtered to one Mayor can still include their drafts; that was already the case and is noted for the team as a follow-up.)

## Glossary

| Term | Plain meaning |
|---|---|
| Draft | A venue page that's saved but not sent for review. |
| Publish / send for review | Asking an admin to approve the venue so it can go live. |
| Placeholder | An empty value kept until the Mayor fills it in. |
| Service area | The outline on the map showing where the venue is. Needed before review. |
